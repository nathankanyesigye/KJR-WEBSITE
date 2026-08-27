const recipient = 'kanyesigyenathan8@gmail.com'

type QuoteRequest = {
  name?: unknown
  company?: unknown
  phone?: unknown
  email?: unknown
  service?: unknown
  mode?: unknown
  description?: unknown
  origin?: unknown
  destination?: unknown
  details?: unknown
}

function text(value: unknown, maxLength = 2000) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : ''
}

function required(value: string, label: string) {
  if (!value) throw new Error(`${label} is required`)
  return value
}

export async function POST(request: Request) {
  let body: QuoteRequest

  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Invalid request body' }, { status: 400 })
  }

  const quote = {
    name: text(body.name, 120),
    company: text(body.company, 160),
    phone: text(body.phone, 60),
    email: text(body.email, 254),
    service: text(body.service, 80),
    mode: text(body.mode, 80),
    description: text(body.description),
    origin: text(body.origin, 160),
    destination: text(body.destination, 160),
    details: text(body.details),
  }

  try {
    required(quote.name, 'Full name')
    required(quote.phone, 'Phone number')
    required(quote.email, 'Email')
    required(quote.service, 'Service')
    required(quote.mode, 'Transport mode')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(quote.email)) throw new Error('A valid email is required')
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : 'Invalid quote request' }, { status: 400 })
  }

  const supabaseUrl = process.env.SUPABASE_URL
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!supabaseUrl || !supabaseKey) {
    console.error('Quote storage is not configured')
    return Response.json({ error: 'Quote service is not configured' }, { status: 503 })
  }

  const saveResponse = await fetch(`${supabaseUrl}/rest/v1/quote_requests`, {
    method: 'POST',
    headers: {
      apikey: supabaseKey,
      Authorization: `Bearer ${supabaseKey}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify(quote),
    cache: 'no-store',
  })

  if (!saveResponse.ok) {
    console.error('Could not save quote request', await saveResponse.text())
    return Response.json({ error: 'Could not save quote request' }, { status: 502 })
  }

  const resendKey = process.env.RESEND_API_KEY
  const from = process.env.RESEND_FROM
  let emailSent = false

  if (resendKey && from) {
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [recipient],
        reply_to: quote.email,
        subject: `New quote request from ${quote.name}`,
        text: [
          `Name: ${quote.name}`,
          `Company: ${quote.company || 'Not provided'}`,
          `Phone: ${quote.phone}`,
          `Email: ${quote.email}`,
          `Service: ${quote.service}`,
          `Transport mode: ${quote.mode}`,
          `Origin: ${quote.origin || 'Not provided'}`,
          `Destination: ${quote.destination || 'Not provided'}`,
          '',
          `Cargo / goods description:\n${quote.description || 'Not provided'}`,
          '',
          `Additional details:\n${quote.details || 'Not provided'}`,
        ].join('\n'),
      }),
    })
    emailSent = emailResponse.ok
    if (!emailSent) console.error('Quote notification failed', await emailResponse.text())
  } else {
    console.error('Quote email notification is not configured')
  }

  return Response.json({ ok: true, emailSent }, { status: 201 })
}
