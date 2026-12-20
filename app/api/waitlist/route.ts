// Pro waitlist signups. No storage is connected yet, so nothing is saved.
// Connect a database or mailing-list service here before announcing the waitlist.
export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const email = typeof body?.email === 'string' ? body.email.trim() : ''
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return Response.json({ error: { code: 'INVALID_EMAIL', message: 'Enter a valid email address.' } }, { status: 400 })
  }
  return Response.json({ error: { code: 'NOT_CONNECTED', message: 'The waitlist is not connected yet. Your email was not saved.' } }, { status: 503 })
}
