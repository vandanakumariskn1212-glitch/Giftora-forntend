import { useEffect, useMemo, useState } from 'react'
import { AuthContext } from './authState'

const readCurrentUser = () => {
  try {
    return JSON.parse(localStorage.getItem('giftora-user') || 'null')
  } catch (error) {
    console.error('Unable to read the saved account.', error)
    return null
  }
}

const readAccounts = () => {
  try {
    const accounts = JSON.parse(localStorage.getItem('giftora-accounts') || '[]')
    if (!Array.isArray(accounts)) throw new Error('Saved account list has an invalid format.')
    return accounts
  } catch (error) {
    console.error('Unable to read registered accounts.', error)
    throw new Error('Saved account data could not be read. Clear this site’s local storage and try again.', { cause: error })
  }
}

const hashPassword = async (password, salt) => {
  const encodedPassword = new TextEncoder().encode(password)
  const key = await window.crypto.subtle.importKey('raw', encodedPassword, 'PBKDF2', false, ['deriveBits'])
  const bits = await window.crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations: 120000, hash: 'SHA-256' },
    key,
    256,
  )
  return Array.from(new Uint8Array(bits), (byte) => byte.toString(16).padStart(2, '0')).join('')
}

const bytesToHex = (bytes) => Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')
const hexToBytes = (hex) => new Uint8Array(hex.match(/.{2}/g).map((byte) => Number.parseInt(byte, 16)))

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(readCurrentUser)

  useEffect(() => {
    try {
      if (user) localStorage.setItem('giftora-user', JSON.stringify(user))
      else localStorage.removeItem('giftora-user')
    } catch (error) {
      console.error('Unable to save the account session.', error)
    }
  }, [user])

  const register = async ({ name, email, password }) => {
    const normalizedEmail = email.trim().toLowerCase()
    const accounts = readAccounts()
    if (accounts.some((account) => account.email === normalizedEmail)) {
      throw new Error('An account with this email already exists. Please sign in instead.')
    }
    const salt = window.crypto.getRandomValues(new Uint8Array(16))
    const account = {
      name: name.trim(),
      email: normalizedEmail,
      salt: bytesToHex(salt),
      passwordHash: await hashPassword(password, salt),
    }
    localStorage.setItem('giftora-accounts', JSON.stringify([...accounts, account]))
    const nextUser = { name: account.name, email: account.email }
    setUser(nextUser)
    return nextUser
  }

  const login = async ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase()
    const account = readAccounts().find((savedAccount) => savedAccount.email === normalizedEmail)
    if (!account) throw new Error('No account found for this email. Create an account to continue.')
    const passwordHash = await hashPassword(password, hexToBytes(account.salt))
    if (passwordHash !== account.passwordHash) throw new Error('That password does not match this account.')
    const nextUser = { name: account.name, email: account.email }
    setUser(nextUser)
    return nextUser
  }

  const logout = () => setUser(null)

  const value = useMemo(() => ({ user, register, login, logout }), [user])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
