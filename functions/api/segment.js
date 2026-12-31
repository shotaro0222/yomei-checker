// カザシテル 家族セグメントAPI（Pages Functions + KV binding: SEG）
// 複数ユーザーを1セグメントとして同じ判定・同じ所有権を共有する。
// 保存するのは表示名・所有者名・判定ラベルだけ。カメラ映像/写真は受け取らない。
const TTL = 60 * 60 * 24 * 365;
const CODE_RE = /^[A-HJ-NP-Z2-9]{6}$/;
const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}
function clean(v, max) {
  return String(v == null ? "" : v).replace(/[<>"'&\\]/g, "").trim().slice(0, max);
}
function makeCode() {
  const buf = new Uint8Array(6);
  crypto.getRandomValues(buf);
  return [...buf].map((b) => ALPHABET[b % ALPHABET.length]).join("");
}
async function load(env, code) {
  const raw = await env.SEG.get("seg:" + code);
  return raw ? JSON.parse(raw) : null;
}
async function save(env, seg) {
  seg.updated = new Date().toISOString();
  await env.SEG.put("seg:" + seg.code, JSON.stringify(seg), { expirationTtl: TTL });
}
function pub(seg) {
  return {
    code: seg.code, name: seg.name, members: seg.members,
    owners: seg.owners || {}, results: seg.results || {}, updated: seg.updated,
  };
}

export async function onRequestGet({ request, env }) {
  const code = (new URL(request.url).searchParams.get("code") || "").toUpperCase();
  if (!CODE_RE.test(code)) return json({ error: "bad_code" }, 400);
  const seg = await load(env, code);
  if (!seg) return json({ error: "not_found" }, 404);
  return json(pub(seg));
}

export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); } catch { return json({ error: "bad_json" }, 400); }
  const action = clean(body.action, 16);

  if (action === "create") {
    const name = clean(body.name, 24) || "わが家";
    const member = clean(body.member, 16) || "わたし";
    let seg = null;
    for (let i = 0; i < 8 && !seg; i++) {
      const code = makeCode();
      if (!(await load(env, code))) {
        seg = { code, name, members: [member], owners: {}, results: {}, created: new Date().toISOString() };
      }
    }
    if (!seg) return json({ error: "retry" }, 503);
    await save(env, seg);
    return json(pub(seg));
  }

  const code = clean(body.code, 8).toUpperCase();
  if (!CODE_RE.test(code)) return json({ error: "bad_code" }, 400);
  const seg = await load(env, code);
  if (!seg) return json({ error: "not_found" }, 404);
  seg.owners = seg.owners || {};
  seg.results = seg.results || {};

  if (action === "join") {
    const member = clean(body.member, 16) || "家族";
    if (!seg.members.includes(member)) {
      if (seg.members.length >= 12) return json({ error: "full" }, 409);
      seg.members.push(member);
      await save(env, seg);
    }
    return json(pub(seg));
  }

  if (action === "claim") {
    // 所有権：セグメント内で先に名乗った者が所有者。全員の画面に同じ所有者が出る。
    const obj = clean(body.obj, 40);
    const objName = clean(body.objName, 40);
    const owner = clean(body.owner, 16);
    if (!obj || !owner) return json({ error: "bad_claim" }, 400);
    const existing = seg.owners[obj];
    if (existing && existing.owner !== owner) {
      return json({ ...pub(seg), conflict: true, owner: existing }, 409);
    }
    if (!existing) {
      if (Object.keys(seg.owners).length >= 200) return json({ error: "full" }, 409);
      seg.owners[obj] = { owner, objName, at: new Date().toISOString() };
      await save(env, seg);
    }
    return json({ ...pub(seg), conflict: false, owner: seg.owners[obj] });
  }

  if (action === "result") {
    // 同じセグメントの全員が同じ判定を見るための共有結果（モード×モノ×日付）
    const key = clean(body.key, 80);
    const r = body.result || {};
    if (!key) return json({ error: "bad_key" }, 400);
    seg.results[key] = {
      mode: clean(r.mode, 16), objName: clean(r.objName, 40),
      main: clean(r.main, 80), sub: clean(r.sub, 80),
      rank: clean(r.rank, 60), title: clean(r.title, 80),
      by: clean(r.by, 16), at: new Date().toISOString(),
    };
    const keys = Object.keys(seg.results);
    if (keys.length > 120) {
      keys.sort((a, b) => String(seg.results[a].at).localeCompare(String(seg.results[b].at)));
      for (const k of keys.slice(0, keys.length - 120)) delete seg.results[k];
    }
    await save(env, seg);
    return json(pub(seg));
  }

  return json({ error: "bad_action" }, 400);
}
