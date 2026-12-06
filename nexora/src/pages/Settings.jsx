import { useState } from 'react'
import GlassCard, { CardHeader } from '../components/ui/GlassCard'
import PageHeader from '../components/ui/PageHeader'
import Avatar from '../components/ui/Avatar'
import Segmented from '../components/ui/Segmented'
import Toggle from '../components/ui/Toggle'
import { useApp } from '../context/AppContext'

const timezones = ['America/Los_Angeles', 'America/New_York', 'Europe/London', 'Europe/Berlin', 'Asia/Kolkata', 'Asia/Singapore', 'Australia/Sydney']

const themeOptions = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
]

const preferenceOptions = [
  { key: 'emailAlerts', title: 'Failed payment alerts', detail: "Email me when a customer's payment is declined." },
  { key: 'weeklyDigest', title: 'Weekly digest', detail: 'A Monday summary of revenue, signups and orders.' },
  { key: 'compactTables', title: 'Compact tables', detail: 'Fit more rows on screen in transaction tables.' },
]

const BIO_LIMIT = 160

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Enter your full name.'
  if (!/^\S+@\S+\.\S+$/.test(values.email)) errors.email = 'Enter a valid email address, like name@company.com.'
  return errors
}

function Field({ label, error, children }) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <div className="mt-1.5">{children}</div>
      {error && <p className="mt-1.5 text-xs font-normal text-rose">{error}</p>}
    </label>
  )
}

export default function Settings() {
  const { profile, saveProfile, theme, setTheme, showToast } = useApp()
  const [draft, setDraft] = useState(profile)
  const [errors, setErrors] = useState({})

  const isDirty = JSON.stringify(draft) !== JSON.stringify(profile)
  const update = (key, value) => setDraft((current) => ({ ...current, [key]: value }))

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate(draft)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    saveProfile({ ...draft, name: draft.name.trim(), email: draft.email.trim() })
    showToast('Profile saved')
  }

  const handleDiscard = () => {
    setDraft(profile)
    setErrors({})
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Manage your profile, notifications and how Nexora looks." showFilters={false} />

      <form onSubmit={handleSubmit} noValidate className="grid gap-4 xl:grid-cols-3">
        <div className="space-y-4">
          <GlassCard className="flex flex-col items-center p-8 text-center">
            <Avatar name={draft.name || 'N'} size={88} />
            <h2 className="mt-5 text-xl font-semibold">{draft.name || 'Your name'}</h2>
            <p className="text-sm text-mute">
              {draft.role}
              {draft.company && ` at ${draft.company}`}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-mute">{draft.bio}</p>
          </GlassCard>

          <GlassCard className="p-6">
            <CardHeader title="Appearance" description="Applies right away" />
            <div className="mt-5">
              <Segmented label="Theme" options={themeOptions} value={theme} onChange={setTheme} />
            </div>
          </GlassCard>
        </div>

        <div className="space-y-4 xl:col-span-2">
          <GlassCard className="p-6">
            <CardHeader title="Profile" description="This is how you appear to teammates" />

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field label="Full name" error={errors.name}>
                <input className="field" value={draft.name} onChange={(event) => update('name', event.target.value)} />
              </Field>
              <Field label="Work email" error={errors.email}>
                <input className="field" type="email" value={draft.email} onChange={(event) => update('email', event.target.value)} />
              </Field>
              <Field label="Role">
                <input className="field" value={draft.role} onChange={(event) => update('role', event.target.value)} />
              </Field>
              <Field label="Company">
                <input className="field" value={draft.company} onChange={(event) => update('company', event.target.value)} />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Time zone">
                  <select className="field" value={draft.timezone} onChange={(event) => update('timezone', event.target.value)}>
                    {timezones.map((zone) => (
                      <option key={zone} value={zone} className="bg-canvas text-ink">
                        {zone.replace('_', ' ')}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field label="Short bio">
                  <textarea
                    className="field min-h-[96px] resize-none"
                    maxLength={BIO_LIMIT}
                    value={draft.bio}
                    onChange={(event) => update('bio', event.target.value)}
                  />
                </Field>
                <p className="numeric mt-1.5 text-right text-xs text-mute">
                  {draft.bio.length} / {BIO_LIMIT}
                </p>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <CardHeader title="Preferences" description="Choose what Nexora sends you and how tables look" />
            <ul className="mt-4 divide-y divide-line/[0.08]">
              {preferenceOptions.map((option) => (
                <li key={option.key} className="flex items-center justify-between gap-6 py-4">
                  <div>
                    <p className="text-sm font-medium">{option.title}</p>
                    <p className="text-sm text-mute">{option.detail}</p>
                  </div>
                  <Toggle checked={draft[option.key]} onChange={(value) => update(option.key, value)} label={option.title} />
                </li>
              ))}
            </ul>
          </GlassCard>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={handleDiscard}
              disabled={!isDirty}
              className="rounded-xl px-5 py-2.5 text-sm font-medium text-mute transition hover:bg-ink/[0.06] hover:text-ink disabled:opacity-40"
            >
              Discard changes
            </button>
            <button
              type="submit"
              disabled={!isDirty}
              className="rounded-xl bg-iris px-5 py-2.5 text-sm font-semibold text-canvas transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Save changes
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
