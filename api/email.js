export default async function handler(req, res) {
  res.setHeader('X-RapidAPI-Billing', 'Requests=1');

  const { email } = req.query;
  if (!email) {
    return res.status(400).json({ valid: false, msg: "缺少email" });
  }

  // 基础格式验证 + 域名MX记录验证
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const validFormat = emailRegex.test(email);
  const domain = email.split('@')[1];

  let hasMx = false;
  try {
    const resMx = await fetch(`https://dns.google/resolve?name=${domain}&type=MX`);
    const data = await resMx.json();
    hasMx = data.Answer && data.Answer.length > 0;
  } catch {}

  res.status(200).json({
    email,
    valid_format: validFormat,
    valid_domain: hasMx,
    valid: validFormat && hasMx
  });
}