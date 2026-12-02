import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

type State = 'idle' | 'pending' | 'success' | 'error'

/** "Ask about this bag" — submissions are collected by Netlify Forms. */
export function InquiryForm({ bagName }: { bagName: string }) {
  const [state, setState] = useState<State>('idle')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (state === 'pending') return
    const body = new URLSearchParams()
    new FormData(event.currentTarget).forEach((value, key) => body.append(key, String(value)))
    setState('pending')
    try {
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
        signal: AbortSignal.timeout(15000),
      })
      if (!response.ok) throw new Error('Submission failed')
      if (/\bdata-netlify\s*=/i.test(await response.text())) throw new Error('Form handling unavailable')
      setState('success')
    } catch {
      setState('error')
    }
  }

  if (state === 'success') {
    return (
      <div role="status" className="rounded-sm border border-border bg-card p-6">
        <p className="font-display text-2xl">Thank you!</p>
        <p className="mt-2 text-muted-foreground">
          Your message about the {bagName} has been received. I’ll reply by email as soon as I can.
        </p>
      </div>
    )
  }

  return (
    <form
      name="bag-inquiry"
      method="POST"
      action="/__forms.html"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={submit}
      onChange={() => {
        if (state === 'error') setState('idle')
      }}
      className="rounded-sm border border-border bg-card p-6"
    >
      <input type="hidden" name="form-name" value="bag-inquiry" />
      <input type="hidden" name="bag" value={bagName} />
      <p hidden>
        <label>
          Leave empty
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <fieldset disabled={state === 'pending'} className="grid gap-4">
        <legend className="mb-4 font-display text-2xl">Ask about this bag</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor="inq-name">Name</Label>
            <Input id="inq-name" name="name" autoComplete="name" required maxLength={100} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="inq-email">Email</Label>
            <Input id="inq-email" name="email" type="email" autoComplete="email" required maxLength={254} />
          </div>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="inq-message">Message</Label>
          <Textarea
            id="inq-message"
            name="message"
            required
            maxLength={2000}
            rows={4}
            placeholder="Questions about size, extra photos, viewing in person…"
          />
        </div>
        <Button type="submit" size="lg" className="justify-self-start">
          {state === 'pending' ? 'Sending…' : 'Send message'}
        </Button>
        {state === 'error' && (
          <p role="alert" className="text-sm text-destructive">
            Your message couldn’t be sent. Your details are still here — please try again in a moment.
          </p>
        )}
      </fieldset>
    </form>
  )
}
