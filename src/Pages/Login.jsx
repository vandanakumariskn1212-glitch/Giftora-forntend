import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaLock, FaRegUser } from 'react-icons/fa'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { useAuth } from '../context/useAuth'
import './CSS/StorePages.css'

const Login = () => {
  const [isRegistering, setIsRegistering] = useState(true)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { user, register, login, logout } = useAuth()
  const navigate = useNavigate()

  const submitAccount = async (event) => {
    event.preventDefault()
    if (isSubmitting) return
    const formData = new FormData(event.currentTarget)
    setIsSubmitting(true)
    setError('')

    try {
      if (!window.crypto?.subtle) {
        throw new Error('Secure account setup requires a secure connection. Run the site on localhost or HTTPS.')
      }
      const account = {
        name: formData.get('name') || '',
        email: formData.get('email'),
        password: formData.get('password'),
      }
      if (isRegistering) await register(account)
      else await login(account)
      navigate('/orders')
    } catch (submitError) {
      console.error('Account action failed.', submitError)
      setError(submitError.message || 'We could not complete that request. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const switchMode = () => {
    setIsRegistering((isRegistering)=>!isRegistering)
    setError('')
  }

  return (
    <>
      <Header />
      <form action="/register" message="post">
      <main className="store-page login-page">
        <div className="login-card">
          {user ? (
            <div className="login-success">
              <span className="login-icon"><FaRegUser /></span>
              <p className="store-eyebrow">YOUR GIFTORA ACCOUNT</p>
              <h1>Welcome, {user.name}</h1>
              <p className="login-description">{user.email}</p>
              <Link className="store-primary-button" to="/orders">View your orders</Link>
              <button className="login-mode-button" onClick={logout}>Sign out</button>
            </div>
          ) : (
            <>
              <div className="login-icon"><FaLock /></div>
              <p className="store-eyebrow">{isRegistering ? 'JOIN GIFTORA' : 'WELCOME BACK'}</p>
              <h1>{isRegistering ? 'Create your account' : 'Sign in to Giftora'}</h1>
              <p className="login-description">
                {isRegistering ? 'Save your favourites and keep your gift orders together.' : 'Sign in to keep your thoughtful gifts close.'}
              </p>
              <form className="customize-form login-form" onSubmit={submitAccount}>
                {isRegistering && (
                  <label>
                    Your name
                    <input name="name" autoComplete="name" minLength="2" maxLength="80" required />
                  </label>
                )}
                <label>
                  Email address
                  <input name="email" type="email" autoComplete="email" required />
                </label>
                <label>
                  Password
                  <input name="password" type="password" autoComplete={isRegistering ? 'new-password' : 'current-password'} minLength="8" required />
                  {isRegistering && <small>Use at least 8 characters.</small>}
                </label>
                {error && <p className="checkout-error" role="alert">{error}</p>}
                <button className="store-primary-button" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Please wait…' : isRegistering ? 'Create account' : 'Sign in'}
                </button>
              </form>
              <p className="login-mode-copy">
                {isRegistering ? 'Already have an account?' : 'New to Giftora?'}
                <button className="login-mode-button" onClick={switchMode}>{isRegistering ? 'Sign in' : 'Create an account'}</button>
              </p>
              <p className="login-demo-note">Demo account details are stored only in this browser. This is not a production customer-authentication service.</p>
            </>
          )}
        </div>
      </main>
      </form>
      <Footer />
    </>
  )
}

export default Login
