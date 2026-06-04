export default async function handler(req, res) {
  res.setHeader('X-RapidAPI-Billing', 'Requests=1');

  try {
    // 免费汇率源（你0成本）
    const r = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
    const data = await r.json();

    res.status(200).json({
      base: "USD",
      rates: data.rates,
      time: data.date
    });
  } catch (e) {
    res.status(500).json({ err: "error" });
  }
}