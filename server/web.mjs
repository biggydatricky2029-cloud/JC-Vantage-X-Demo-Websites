// The small thing every address under /api needs
export const reply = (res, status, body, cache = 'no-store') => { res.statusCode = status; res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.setHeader('Cache-Control', cache); res.setHeader('X-Robots-Tag', 'noindex'); res.end(JSON.stringify(body)); };
