import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { validateProfile, validatePassword } from '../validation.js'
import PasswordStrength, { scorePassword } from '../components/PasswordStrength.jsx'
import FieldError from '../components/FieldError.jsx'
import Avatar from '../components/Avatar.jsx'

const MAX_PHOTO = 2 * 1024 * 1024
const PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp']

// Static website: the forms check every field, but nothing is sent or saved.
export default function Profile() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const fileInput = useRef(null)

  const [photoUrl, setPhotoUrl] = useState(null)
  const [photoNote, setPhotoNote] = useState('')
  const [form, setForm] = useState({ firstName: '', lastName: '', phone: '' })
  const [errors, setErrors] = useState({})
  const [note, setNote] = useState('')
  const [pw, setPw] = useState({ currentPassword: '', newPassword: '' })
  const [pwErrors, setPwErrors] = useState({})
  const [pwNote, setPwNote] = useState('')
  const [emailVerified, setEmailVerified] = useState(false)
  const [code, setCode] = useState('')
  const [verifyNote, setVerifyNote] = useState('')
  const [confirmText, setConfirmText] = useState('')
  const [privacyNote, setPrivacyNote] = useState('')

  // Free the photo preview's memory when it changes or the page closes
  useEffect(() => () => { if (photoUrl) URL.revokeObjectURL(photoUrl) }, [photoUrl])

  // ---- photo: checked and previewed in the browser only ----
  const onPhoto = (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    if (!PHOTO_TYPES.includes(file.type)) return setPhotoNote('Choose a JPEG, PNG or WebP image')
    if (file.size > MAX_PHOTO) return setPhotoNote('The image must be 2 MB or smaller')
    // TODO (next update): upload the photo with the API
    setPhotoUrl(URL.createObjectURL(file))
    setPhotoNote('Photo updated')
  }
  const removePhoto = () => {
    // TODO (next update): delete the photo with the API
    setPhotoUrl(null)
    setPhotoNote('Photo removed')
  }

  // ---- email verification ----
  const sendCode = () => {
    // TODO (next update): ask the API to send a new code
    setVerifyNote('A new code has been sent to your email')
  }
  const confirm = (e) => {
    e.preventDefault()
    if (!/^\d{6}$/.test(code)) return setVerifyNote('Enter the 6-digit code')
    // TODO (next update): check the code with the API
    setEmailVerified(true)
    setVerifyNote('')
  }

  // ---- details ----
  const save = (e) => {
    e.preventDefault()
    const errs = validateProfile(form)
    setErrors(errs); setNote('')
    if (Object.keys(errs).length) return
    // TODO (next update): save the details with the API
    setNote('Saved')
  }

  // ---- password ----
  const changePassword = (e) => {
    e.preventDefault()
    const errs = {}
    if (!pw.currentPassword) errs.currentPassword = 'Enter your current password'
    const v = validatePassword(pw.newPassword)
    if (v) errs.newPassword = v
    else if (scorePassword(pw.newPassword) < 3) errs.newPassword = 'Too weak - add upper case, a number or a symbol'
    else if (pw.newPassword === pw.currentPassword) errs.newPassword = 'The new password must be different'
    setPwErrors(errs); setPwNote('')
    if (Object.keys(errs).length) return
    // TODO (next update): change the password with the API
    setPw({ currentPassword: '', newPassword: '' })
    setPwNote('Password changed')
  }

  // ---- privacy ----
  const downloadData = () => {
    // TODO (next update): download the JSON file from the API
    setPrivacyNote('Your data download will be available when the website is connected to the server.')
  }
  const deleteAccount = () => {
    // TODO (next update): delete the account with the API, then log out
    navigate('/login')
  }

  const name = `${form.firstName} ${form.lastName}`.trim() || 'My profile'

  return (
    <div className="stack">
      {params.get('welcome') && <p className="banner ok-banner">Welcome to ShopEasy! Your account is ready.</p>}

      <section className="card">
        <div className="profile-head">
          <Avatar user={form} photoUrl={photoUrl} size={72} />
          <div>
            <h1>{name}</h1>
            <p className="muted">
              {emailVerified
                ? <span className="pill ok">Email verified</span>
                : <span className="pill bad">Email not verified</span>}
            </p>
          </div>
        </div>
        <div className="row wrap" style={{ marginTop: 12 }}>
          <input ref={fileInput} type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={onPhoto} />
          <button type="button" className="secondary" onClick={() => fileInput.current?.click()}>{photoUrl ? 'Change photo' : 'Add photo'}</button>
          {photoUrl && <button type="button" className="secondary" onClick={removePhoto}>Remove photo</button>}
          <small className="muted">JPEG, PNG or WebP, up to 2 MB</small>
        </div>
        {photoNote && <p className="muted">{photoNote}</p>}
      </section>

      {!emailVerified && (
        <section className="card warn">
          <h2>Verify your email</h2>
          <p className="muted">We sent a 6-digit code to your email when you registered. It is valid for 30 minutes.</p>
          <form onSubmit={confirm} className="row wrap">
            <input value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))} placeholder="6-digit code"
                   inputMode="numeric" maxLength={6} autoComplete="one-time-code" style={{ maxWidth: 180 }} />
            <button>Verify</button>
            <button type="button" className="secondary" onClick={sendCode}>Send a new code</button>
          </form>
          {verifyNote && <p className="muted">{verifyNote}</p>}
        </section>
      )}

      <section className="card">
        <h2>Edit details</h2>
        <form onSubmit={save} noValidate>
          <div className="grid2">
            <label>First name<input value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} /><FieldError errors={errors} name="firstName" /></label>
            <label>Last name<input value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} /><FieldError errors={errors} name="lastName" /></label>
          </div>
          <label>Mobile<input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} inputMode="numeric" maxLength={10} /><FieldError errors={errors} name="phone" /></label>
          {note && <p className="ok">{note}</p>}
          <button>Save changes</button>
        </form>
      </section>

      <section className="card">
        <h2>Change password</h2>
        <form onSubmit={changePassword} noValidate>
          <label>Current password<input type="password" value={pw.currentPassword} onChange={(e) => setPw({ ...pw, currentPassword: e.target.value })} autoComplete="current-password" /><FieldError errors={pwErrors} name="currentPassword" /></label>
          <label>New password<input type="password" value={pw.newPassword} onChange={(e) => setPw({ ...pw, newPassword: e.target.value })} autoComplete="new-password" />
            <PasswordStrength password={pw.newPassword} /><FieldError errors={pwErrors} name="newPassword" />
          </label>
          {pwNote && <p className="ok">{pwNote}</p>}
          <button>Change password</button>
        </form>
      </section>

      <section className="card">
        <h2>Your data &amp; privacy</h2>
        <p className="muted">See what we store and why in the <Link to="/privacy">Privacy Policy</Link>. You can download a copy of your data at any time.</p>
        <button type="button" className="secondary" onClick={downloadData}>Download my data (JSON)</button>
        {privacyNote && <p className="muted">{privacyNote}</p>}
      </section>

      <section className="card danger">
        <h2>Delete account</h2>
        <p className="muted">This removes your name, email, mobile, addresses, size &amp; beauty profile, preferences and photo. It can't be undone. Type <b>DELETE</b> to confirm.</p>
        <div className="row wrap">
          <input value={confirmText} onChange={(e) => setConfirmText(e.target.value)} placeholder="DELETE" style={{ maxWidth: 180 }} />
          <button className="danger-btn" disabled={confirmText !== 'DELETE'} onClick={deleteAccount}>Delete my account</button>
        </div>
      </section>
    </div>
  )
}
