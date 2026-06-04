export default async function handler(req, res) {
  // 计费头：调用1次 = 扣1次额度
  res.setHeader('X-RapidAPI-Billing', 'Requests=1');

  try {
    // 获取用户真实IP
    const clientIP = req.headers['x-forwarded-for'] || req.connection.remoteAddress;

    // 调用免费IP数据源（你不用花钱）
    const response = await fetch(`http://ip-api.com/json/${clientIP}`);
    const data = await response.json();

    res.status(200).json({
      code: 200,
      ip: clientIP,
      country: data.country,
      city: data.city,
      region: data.regionName,
      isp: data.isp,
      timezone: data.timezone
    });
  } catch (e) {
    res.status(500).json({ code: 500, msg: "error" });
  }
}