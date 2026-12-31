// カザシテル — pages.dev → kazashiteru.com 301 集約ミドルウェア（2027-01-01 ドメイン切替）
const NEW_DOMAIN = "kazashiteru.com";

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const isPagesDev = url.hostname === "yomei-checker.pages.dev";
  const isApi = url.pathname === "/api" || url.pathname.startsWith("/api/");
  if (!isPagesDev || isApi) {
    return context.next();
  }
  url.protocol = "https:";
  url.hostname = NEW_DOMAIN;
  url.port = "";
  return Response.redirect(url.toString(), 301);
}
