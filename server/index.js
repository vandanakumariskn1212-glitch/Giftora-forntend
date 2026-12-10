import { createHmac, timingSafeEqual } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { gifts } from '../src/data/gifts.js'

const loadEnvironmentFile = () => {
  if (!existsSync('.env')) return
  const lines = readFileSync('.env', 'utf8').split(/\r?\n/)
  for (const line of lines) {
    const match = line.match(/^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*?)\s*$/)
    if (!match || Object.hasOwn(process.env, match[1])) continue
    process.env[match[1]] = match[2].replace(/^(['"])(.*)\1$/, '$2')
  }
}

loadEnvironmentFile()

const port = Number(process.env.PAYMENT_SERVER_PORT || 4242)
const host = process.env.PAYMENT_SERVER_HOST || '127.0.0.1'
const frontendOrigin = process.env.FRONTEND_ORIGIN || 'http://localhost:5173'
const razorpayKeyId = process.env.RAZORPAY_KEY_ID
const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET
const allowedProducts = new Map(gifts.map((gift) => [gift.id, gift]))
const maxBodyLength = 32 * 1024

const sendJson = (response, status, payload) => {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  })
  response.end(JSON.stringify(payload))
}

const readJsonBody = (request) => new Promise((resolve, reject) => {
  let body = ''
  request.on('data', (chunk) => {
    body += chunk
    if (Buffer.byteLength(body) > maxBodyLength) {
      reject(new Error('Request is too large.'))
      request.destroy()
    }
  })
  request.on('end', () => {
    try {
      resolve(JSON.parse(body || '{}'))
    } catch {
      reject(new Error('Request must contain valid JSON.'))
    }
  })
  request.on('error', reject)
})

const getServerTotal = (items) => {
  if (!Array.isArray(items) || items.length === 0 || items.length > 30) {
    throw new Error('Your cart is empty or contains too many different items.')
  }

  const subtotal = items.reduce((sum, item) => {
    const id = Number(item.productId ?? item.id)
    const gift = allowedProducts.get(id)
    const quantity = Number(item.quantity)
    if (!gift || !Number.isInteger(quantity) || quantity < 1 || quantity > 50) {
      throw new Error('A product or quantity in your cart is invalid.')
    }
    if (item.isPersonalized && (typeof item.customization !== 'string' || !item.customization.trim() || item.customization.length > 80)) {
      throw new Error('A personalized gift message is missing or invalid.')
    }
    return sum + (gift.price + (item.isPersonalized ? 99 : 0)) * quantity
  }, 0)

  return subtotal + (subtotal > 0 && subtotal < 999 ? 49 : 0)
}

const razorpayRequest = async (path, options = {}) => {
  const authorization = Buffer.from(`${razorpayKeyId}:${razorpayKeySecret}`).toString('base64')
  const response = await fetch(`https://api.razorpay.com/v1${path}`, {
    ...options,
    headers: {
      Authorization: `Basic ${authorization}`,
      'Content-Type': 'application/json',
      ...options.headers,
    },
    signal: AbortSignal.timeout(15000),
  })
  const result = await response.json()
  if (!response.ok) {
    console.error('Razorpay API rejected a request.', response.status, result.error?.code || 'unknown')
    throw new Error('The payment provider could not process the request. Please try again.')
  }
  return result
}

const constantTimeSignatureMatches = (expected, actual) => {
  if (typeof actual !== 'string' || !/^[a-f0-9]{64}$/i.test(actual)) return false
  const expectedBuffer = Buffer.from(expected, 'hex')
  const actualBuffer = Buffer.from(actual, 'hex')
  return expectedBuffer.length === actualBuffer.length && timingSafeEqual(expectedBuffer, actualBuffer)
}

const server = createServer(async (request, response) => {
  const origin = request.headers.origin
  if (origin && origin !== frontendOrigin) {
    sendJson(response, 403, { error: 'This website origin is not allowed.' })
    return
  }
  response.setHeader('Access-Control-Allow-Origin', frontendOrigin)
  response.setHeader('Vary', 'Origin')
  response.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (request.method === 'OPTIONS') {
    response.writeHead(204)
    response.end()
    return
  }

  const url = new URL(request.url || '/', `http://${request.headers.host || 'localhost'}`)
  if (request.method === 'GET' && url.pathname === '/api/health') {
    sendJson(response, 200, { ok: true, paymentsConfigured: Boolean(razorpayKeyId && razorpayKeySecret) })
    return
  }

  if (request.method !== 'POST' || !['/api/payments/create-order', '/api/payments/verify'].includes(url.pathname)) {
    sendJson(response, 404, { error: 'Endpoint not found.' })
    return
  }

  if (!razorpayKeyId || !razorpayKeySecret) {
    sendJson(response, 503, { error: 'Online payments are not configured yet. Add Razorpay keys to the server .env file.' })
    return
  }

  try {
    const body = await readJsonBody(request)
    if (url.pathname === '/api/payments/create-order') {
      const amount = getServerTotal(body.items) * 100
      const order = await razorpayRequest('/orders', {
        method: 'POST',
        body: JSON.stringify({
          amount,
          currency: 'INR',
          receipt: `giftora_${Date.now()}`,
          notes: { source: 'Giftora storefront' },
        }),
      })
      sendJson(response, 200, { id: order.id, amount: order.amount, currency: order.currency, keyId: razorpayKeyId })
      return
    }

    const { orderId, paymentId, signature } = body
    if (typeof orderId !== 'string' || typeof paymentId !== 'string' || typeof signature !== 'string') {
      sendJson(response, 400, { error: 'Payment verification details are incomplete.' })
      return
    }
    const expectedSignature = createHmac('sha256', razorpayKeySecret).update(`${orderId}|${paymentId}`).digest('hex')
    if (!constantTimeSignatureMatches(expectedSignature, signature)) {
      sendJson(response, 400, { error: 'Payment signature could not be verified.' })
      return
    }
    const payment = await razorpayRequest(`/payments/${encodeURIComponent(paymentId)}`)
    if (payment.order_id !== orderId || payment.status !== 'captured') {
      sendJson(response, 400, { error: 'Payment is not captured for this order.' })
      return
    }
    sendJson(response, 200, { verified: true, paymentId: payment.id })
  } catch (error) {
    console.error('Payment request failed.', error)
    const invalidRequest = /cart|product|quantity|message|valid JSON|too large/i.test(error.message)
    const status = invalidRequest ? (error.message.includes('too large') ? 413 : 400) : 502
    sendJson(response, status, { error: error.message || 'Payment service is temporarily unavailable.' })
  }
})

server.listen(port, host, () => {
  console.log(`Giftora payment server listening on http://${host}:${port}`)
  if (!razorpayKeyId || !razorpayKeySecret) {
    console.warn('Razorpay keys are not configured. Online checkout will remain unavailable.')
  }
})
