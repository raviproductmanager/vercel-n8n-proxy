export default async function handler(req, res) {
  const N8N_URL = "https://ravikrishnaproduct.app.n8n.cloud/webhook/942f518a-e53b-44d0-af5e-3da719f00ea1";
  const response = await fetch(N8N_URL, {
    method: req.method,
    headers: req.headers,
    body: req.method !== "GET" ? req.body : undefined
  });
  const contentType = response.headers.get("content-type") || "text/plain";
  const data = await response.text();
  res.status(response.status).setHeader("Content-Type", contentType).send(data);
}
