// Informes de error a tool-sc-api (POST /report), con su contrato tal cual. El contrato vive en GSWB.tools-sc-api:
// internal/application/dtos/reports.go (los campos y su orden), internal/domain/entities/reports/report.go (lo que acepta) y
// internal/adapter/handler/docs/openapi.yaml (#/components/schemas/Report). Un informe que no lo cumple no se envía: la API lo
// rechazaría entero (400), y tampoco admite campos de más.
//
// Solo lo envía el puente (content/sctoolsBridge.js), que corre dentro de SC Tools: su fetch sale con el origen de la página, que
// la API ya admite por CORS, así que la extensión no pide ningún permiso más. Cada web informa a la misma tool-sc-api que lee
// (la tabla de src/tools/catalog/apiUrl.ts en GSWF.ScTools); en local no se envía nada.
//
// Lleva qué falló (kind), el mensaje del error tal como lo da el código o RSI, la versión de la extensión y la ruta de SC Tools.
// Nada de la cuenta: ni sesión, ni tokens, ni pledges. La API no guarda la IP ni el navegador.

export const REPORT_TOOL = 'hangar-extension'

// La producción aún sirve la API de Node, que no tiene /report: hasta que SC Tools 2 llegue ahí, esos informes no llegan (y hoy la
// SC Tools de producción no habla con la extensión). La beta lee la tool-sc-api de producción (GMVP-618).
const REPORT_URLS = {
  'sctools.guildswarm.org': 'https://sctools.api.guildswarm.org/report',
  'beta.sctools.guildswarm.org': 'https://beta.sctools.api.guildswarm.org/report',
  'sctools.dev.guildswarm.org': 'https://sctools.api.dev.guildswarm.org/report'
}

// Los límites del contrato (reports.Report.Validate)
const MAX_MESSAGE = 500
const SLUG = /^[a-z0-9][a-z0-9._-]{0,39}$/
const VERSION = /^[0-9A-Za-z.+-]{0,32}$/
const ROUTE = /^(\/[A-Za-z0-9._-]*){0,8}$/
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/

export const reportUrlFor = (hostname) => (Object.hasOwn(REPORT_URLS, hostname) ? REPORT_URLS[hostname] : null)

// Como reports.CleanMessage: los caracteres de control y de formato pasan a espacios, y todo queda en una línea. Se corta por
// caracteres (la API cuenta runas, no unidades UTF-16).
const cleanMessage = (text) => {
  const line = String(text ?? '').replace(/[\p{Cc}\p{Cf}]/gu, ' ').split(/\s+/).filter(Boolean).join(' ')
  const chars = Array.from(line)
  return chars.length > MAX_MESSAGE ? `${chars.slice(0, MAX_MESSAGE - 1).join('')}…` : line
}

// El informe en el orden del contrato, o null si no lo cumple. Una ruta que no encaja se manda vacía en vez de perder el informe.
export const toReport = ({ errorId, kind, message, version, route }) => {
  const report = {
    errorId: String(errorId ?? '').toLowerCase(),
    tool: REPORT_TOOL,
    kind: String(kind ?? ''),
    message: cleanMessage(message),
    version: String(version ?? ''),
    route: ROUTE.test(route ?? '') ? route : ''
  }
  if (!UUID.test(report.errorId) || !SLUG.test(report.kind) || !report.message || !VERSION.test(report.version)) return null
  return report
}

// keepalive: el informe sale aunque la página se cierre justo después. Si no llega, no hay a quién decírselo.
export const sendReport = (url, report) => fetch(url, {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify(report),
  credentials: 'omit',
  keepalive: true
}).then((response) => response.ok, () => false)
