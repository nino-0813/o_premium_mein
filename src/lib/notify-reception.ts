type ReceptionKind = 'sample' | 'contact' | 'purchase';

// The sheet append has already succeeded. A mail failure must not prompt a duplicate submission.
export async function notifyReception(kind: ReceptionKind): Promise<void> {
  const url = process.env.RECEPTION_NOTIFICATION_URL;
  const secret = process.env.RECEPTION_NOTIFICATION_SECRET;
  if (!url || !secret) {
    console.error('Reception notification is not configured', kind);
    return;
  }

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kind, secret }),
      signal: AbortSignal.timeout(12000),
    });
    if (!response.ok || (await response.text()).trim() !== 'sent') {
      console.error('Reception notification was not acknowledged', kind, response.status);
    }
  } catch {
    console.error('Reception notification failed', kind);
  }
}
