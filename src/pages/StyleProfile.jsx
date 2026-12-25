import { useMemo, useState } from 'react'
import { STYLE_OPTIONS } from '../data/styleOptions.js'
import { label, GENDERS } from '../labels.js'
import FieldError from '../components/FieldError.jsx'

// Size & beauty profile. The form changes with the gender.
// The choices per gender come from data/styleOptions.js (the same lists as the backend).
const EMPTY = {
  gender: '', heightCm: '', topSize: '', dressSize: '', bottomWaist: '', shoeSizeUk: '',
  chestCm: '', bustCm: '', waistCm: '', hipCm: '', fitPreference: '',
  hairType: '', hairLength: '', hairConcerns: [], beardStyle: '', beardConcerns: [],
  skinType: '', skinTone: '', skinConcerns: [],
}
const MEASUREMENT_LABEL = { chestCm: 'Chest (cm)', bustCm: 'Bust (cm)', waistCm: 'Waist (cm)', hipCm: 'Hip (cm)' }
const NUMBER_FIELDS = ['heightCm', 'bottomWaist', 'shoeSizeUk', 'chestCm', 'bustCm', 'waistCm', 'hipCm']
const range = (r) => (r ? Array.from({ length: r.max - r.min + 1 }, (_, i) => r.min + i) : [])

function Select({ name, text, value, options, onChange, errors, render = label }) {
  return (
    <label>{text}
      <select value={value ?? ''} onChange={(e) => onChange(name, e.target.value)}>
        <option value="">Not set</option>
        {options.map((o) => <option key={o} value={o}>{render(o)}</option>)}
      </select>
      <FieldError errors={errors} name={name} />
    </label>
  )
}

function Chips({ name, text, values, options, onToggle, errors }) {
  return (
    <fieldset className="chips">
      <legend>{text}</legend>
      {options.map((o) => (
        <label key={o} className={`chip ${values.includes(o) ? 'on' : ''}`}>
          <input type="checkbox" checked={values.includes(o)} onChange={() => onToggle(name, o)} /> {label(o)}
        </label>
      ))}
      <FieldError errors={errors} name={name} />
    </fieldset>
  )
}

export default function StyleProfile() {
  const catalog = STYLE_OPTIONS
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [note, setNote] = useState('')
  // TODO (next update): load the saved profile from the API when the page opens

  const o = useMemo(() => (catalog && form.gender ? catalog[form.gender] : null), [catalog, form.gender])

  // Changing gender clears any value the new gender doesn't offer (e.g. beard for FEMALE)
  const chooseGender = (g) => {
    const opts = catalog[g]
    const keep = (v, list) => (list.includes(v) ? v : '')
    const inRange = (v, r) => (v !== '' && Number(v) >= r.min && Number(v) <= r.max ? v : '')
    setForm((f) => ({
      ...f, gender: g,
      topSize: keep(f.topSize, opts.topSizes), dressSize: keep(f.dressSize, opts.dressSizes),
      bottomWaist: inRange(f.bottomWaist, opts.bottomWaist), shoeSizeUk: inRange(f.shoeSizeUk, opts.shoeSizeUk),
      chestCm: opts.measurements.includes('chestCm') ? f.chestCm : '', bustCm: opts.measurements.includes('bustCm') ? f.bustCm : '',
      waistCm: opts.measurements.includes('waistCm') ? f.waistCm : '', hipCm: opts.measurements.includes('hipCm') ? f.hipCm : '',
      fitPreference: keep(f.fitPreference, opts.fitPreferences),
      hairConcerns: f.hairConcerns.filter((c) => opts.hairConcerns.includes(c)),
      beardStyle: keep(f.beardStyle, opts.beardStyles), beardConcerns: f.beardConcerns.filter((c) => opts.beardConcerns.includes(c)),
    }))
    setErrors({}); setNote('')
  }

  const setField = (name, value) => setForm((f) => ({ ...f, [name]: value }))
  const toggle = (name, value) => setForm((f) => ({
    ...f, [name]: f[name].includes(value) ? f[name].filter((v) => v !== value) : [...f[name], value],
  }))

  // Number fields: height 100-250 cm, body measurements 50-170 cm
  const validate = () => {
    const errs = {}
    if (!form.gender) errs.gender = 'Choose who you shop for'
    if (form.heightCm !== '' && (Number(form.heightCm) < 100 || Number(form.heightCm) > 250)) errs.heightCm = 'Must be between 100 and 250'
    ;['chestCm', 'bustCm', 'waistCm', 'hipCm'].forEach((m) => {
      if (form[m] !== '' && (Number(form[m]) < 50 || Number(form[m]) > 170)) errs[m] = 'Must be between 50 and 170'
    })
    return errs
  }

  const save = (e) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs); setNote('')
    if (Object.keys(errs).length) return
    // Numbers as numbers and empty fields as null: the shape the API will expect
    const body = { ...form }
    Object.keys(body).forEach((k) => {
      if (body[k] === '') body[k] = null
      else if (NUMBER_FIELDS.includes(k)) body[k] = Number(body[k])
    })
    // TODO (next update): send `body` to the save style-profile API
    setNote('Saved')
  }

  const clearAll = () => {
    if (!window.confirm('Remove your whole size & beauty profile?')) return
    // TODO (next update): call the delete style-profile API
    setForm(EMPTY); setErrors({}); setNote('Profile removed')
  }

  return (
    <form className="stack" onSubmit={save} noValidate>
      <section className="card">
        <h1>Size &amp; beauty profile</h1>
        <p className="muted">Optional. We use it only to suggest the right sizes and products for you. You can change or remove it at any time.</p>
        <fieldset className="chips">
          <legend>I shop for</legend>
          {GENDERS.map((g) => (
            <label key={g} className={`chip ${form.gender === g ? 'on' : ''}`}>
              <input type="radio" name="gender" checked={form.gender === g} onChange={() => chooseGender(g)} /> {label(g)}
            </label>
          ))}
          <FieldError errors={errors} name="gender" />
        </fieldset>
      </section>

      {o && (
        <>
          <section className="card">
            <h2>Sizes</h2>
            <div className="grid3">
              <label>Height (cm)<input type="number" min="100" max="250" value={form.heightCm} onChange={(e) => setField('heightCm', e.target.value)} /><FieldError errors={errors} name="heightCm" /></label>
              <Select name="topSize" text={form.gender === 'MALE' ? 'Shirt / T-shirt size' : 'Top size'} value={form.topSize} options={o.topSizes} onChange={setField} errors={errors} />
              {o.dressSizes.length > 0 && <Select name="dressSize" text="Dress size" value={form.dressSize} options={o.dressSizes} onChange={setField} errors={errors} />}
              <Select name="bottomWaist" text={form.gender === 'MALE' ? 'Trouser waist (inches)' : 'Bottom / jeans waist (inches)'} value={form.bottomWaist}
                      options={range(o.bottomWaist).map(String)} onChange={setField} errors={errors} render={(v) => v} />
              <Select name="shoeSizeUk" text="Shoe size (UK)" value={form.shoeSizeUk} options={range(o.shoeSizeUk).map(String)}
                      onChange={setField} errors={errors} render={(v) => `UK ${v}`} />
              <Select name="fitPreference" text="Fit preference" value={form.fitPreference} options={o.fitPreferences} onChange={setField} errors={errors} />
              {o.measurements.map((m) => (
                <label key={m}>{MEASUREMENT_LABEL[m]}<input type="number" min="50" max="170" value={form[m]} onChange={(e) => setField(m, e.target.value)} /><FieldError errors={errors} name={m} /></label>
              ))}
            </div>
          </section>

          <section className="card">
            <h2>Hair</h2>
            <div className="grid3">
              <Select name="hairType" text="Hair type" value={form.hairType} options={o.hairTypes} onChange={setField} errors={errors} />
              <Select name="hairLength" text="Hair length" value={form.hairLength} options={o.hairLengths} onChange={setField} errors={errors} />
            </div>
            <Chips name="hairConcerns" text="Hair concerns (pick any)" values={form.hairConcerns} options={o.hairConcerns} onToggle={toggle} errors={errors} />
          </section>

          {o.beardStyles.length > 0 && (
            <section className="card">
              <h2>Beard</h2>
              <div className="grid3">
                <Select name="beardStyle" text="Beard style" value={form.beardStyle} options={o.beardStyles} onChange={setField} errors={errors} />
              </div>
              <Chips name="beardConcerns" text="Beard concerns (pick any)" values={form.beardConcerns} options={o.beardConcerns} onToggle={toggle} errors={errors} />
            </section>
          )}

          <section className="card">
            <h2>Skin</h2>
            <div className="grid3">
              <Select name="skinType" text="Skin type" value={form.skinType} options={o.skinTypes} onChange={setField} errors={errors} />
              <Select name="skinTone" text="Skin tone" value={form.skinTone} options={o.skinTones} onChange={setField} errors={errors} />
            </div>
            <Chips name="skinConcerns" text="Skin concerns (pick any)" values={form.skinConcerns} options={o.skinConcerns} onToggle={toggle} errors={errors} />
          </section>
        </>
      )}

      <section className="card">
        {note && <p className={note === 'Saved' || note === 'Profile removed' ? 'ok' : 'error'}>{note}</p>}
        <div className="row wrap">
          <button disabled={!form.gender}>Save profile</button>
          <button type="button" className="secondary" onClick={clearAll}>Remove my profile</button>
        </div>
      </section>
    </form>
  )
}
