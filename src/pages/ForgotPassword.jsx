import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { validateEmail, validatePassword } from '../validation.js'
import PasswordStrength, { scorePassword } from '../components/PasswordStrength.jsx'
import FieldError from '../components/FieldError.jsx'

// Step 1: ask for a code by email. Step 2: enter the code and a new password.
export default function ForgotPassword() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})

  const sendCode = (e) => {
    e.preventDefault()
    const emailError = validateEmail(email)
    setErrors(emailError ? { email: emailError } : {})
    if (emailError) return
    // TODO (next update): call the forgot-password API
    setStep(2)
  }

  const reset = (e) => {
    e.preventDefault()
    const errs = {}
    if (!/^\d{6}$/.test(code)) errs.code = 'Enter the 6-digit code'
    const pw = validatePassword(password)
    if (pw) errs.newPassword = pw
    else if (scorePassword(password) < 3) errs.newPassword = 'Too weak - add upper case, a number or a symbol'
    setErrors(errs)
    if (Object.keys(errs).length) return
    // TODO (next update): call the reset-password API
    navigate('/login?reset=1')
  }

  return (
    <section className="card narrow">
      <h1>Reset password</h1>
      {step === 1 ? (
        <form onSubmit={sendCode} noValidate>
          <p className="muted">Enter your email. If it is registered, we send a 6-digit code (valid 15 minutes).</p>
          <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /><FieldError errors={errors} name="email" /></label>
          <button>Send code</button>
        </form>
      ) : (
        <form onSubmit={reset} noValidate>
          <p className="ok">If this email is registered, a reset code has been sent.</p>
          <label>6-digit code<input value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))} inputMode="numeric" maxLength={6} autoComplete="one-time-code" /><FieldError errors={errors} name="code" /></label>
          <label>New password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" />
            <PasswordStrength password={password} /><FieldError errors={errors} name="newPassword" />
          </label>
          <button>Set new password</button>
          <button type="button" className="secondary" onClick={() => { setStep(1); setCode(''); setErrors({}) }}>Use a different email</button>
        </form>
      )}
      <p className="muted"><Link to="/login">Back to log in</Link></p>
    </section>
  )
}
