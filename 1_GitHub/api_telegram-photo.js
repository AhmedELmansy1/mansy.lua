export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }
  try {
    const { bot_token, chat_id, caption, photo_base64 } = req.body || {};
    if (!bot_token || !chat_id || !photo_base64) {
      return res.status(400).json({ ok: false, error: 'Missing required fields' });
    }
    const buffer = Buffer.from(photo_base64, 'base64');
    const form = new FormData();
    form.append('chat_id', String(chat_id));
    if (caption) form.append('caption', String(caption));
    form.append('photo', new Blob([buffer], { type: 'image/png' }), 'screenshot.png');

    const tgRes = await fetch(`https://api.telegram.org/bot${bot_token}/sendPhoto`, {
      method: 'POST',
      body: form,
    });
    const data = await tgRes.json();
    return res.status(tgRes.status).json(data);
  } catch (err) {
    return res.status(500).json({ ok: false, error: String(err) });
  }
}
