/**
 * Minimal ZuList invite bridge (no ASSETS dependency).
 * Opens zulist://invite?id=… then shows store fallbacks.
 */
import {
  INVITE_APP_STORE_URL,
  INVITE_COPY,
  INVITE_GOOGLE_PLAY_URL,
  isRtlLocale,
  pickInviteLocale,
} from './inviteCopy.js';
import { BRIDGE_SECURITY_HEADERS } from './securityHeaders.js';

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function inviteHtml(invitationId, listName = '', locale = 'en') {
  const copy = INVITE_COPY[locale] ?? INVITE_COPY.en;
  const id = String(invitationId ?? '').slice(0, 200);
  const appUrl = `zulist://invite?id=${encodeURIComponent(id)}`;
  const appUrlAttr = escapeHtml(appUrl);
  const safeList = escapeHtml(String(listName || '').slice(0, 120));
  const listLine = safeList
    ? `<p style="color:#4b5563;margin:0 0 1.5rem">${escapeHtml(copy.list)}: <strong>${safeList}</strong></p>`
    : '';

  return `<!DOCTYPE html>
<html lang="${locale}" dir="${isRtlLocale(locale) ? 'rtl' : 'ltr'}">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1"/>
  <meta name="robots" content="noindex, follow"/>
  <title>ZuList — ${escapeHtml(copy.title)}</title>
  <style>
    body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;
      font-family:system-ui,-apple-system,sans-serif;background:linear-gradient(135deg,#eff6ff,#faf5ff);color:#111}
    .card{background:#eff6ff;border-radius:1rem;padding:2rem;max-width:28rem;width:90%;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.08)}
    .icon{width:5rem;height:5rem;margin:0 auto 1.25rem;background:#2563eb;border-radius:1rem;display:flex;align-items:center;justify-content:center;color:#fff;font-size:2rem}
    a.btn{display:inline-block;background:#2563eb;color:#fff;text-decoration:none;padding:.75rem 1.5rem;border-radius:.75rem;font-weight:600}
    a.store{color:#1d4ed8;display:inline-block;padding:.4rem 0}
  </style>
  <script>
    (function () {
      var appUrl = ${JSON.stringify(appUrl)};
      try { window.location.href = appUrl; } catch (e) {}
      setTimeout(function () {
        var el = document.getElementById('fallback');
        if (el) el.style.display = 'block';
      }, 2500);
    })();
  </script>
</head>
<body>
  <div class="card">
    <div class="icon" aria-hidden="true">🛒</div>
    <h1>${escapeHtml(copy.title)}</h1>
    <p>${escapeHtml(copy.body)}</p>
    ${listLine}
    <p id="fallback" style="display:none;margin:1.5rem 0">
      <a class="btn" href="${appUrlAttr}">${escapeHtml(copy.open)}</a>
    </p>
    <p style="margin-top:1.5rem;font-size:.9rem;color:#4b5563">${escapeHtml(copy.noApp)}</p>
    <p>
      <a class="store" href="${INVITE_APP_STORE_URL}" target="_blank" rel="noopener noreferrer">${escapeHtml(copy.appStore)}</a><br/>
      <a class="store" href="${INVITE_GOOGLE_PLAY_URL}" target="_blank" rel="noopener noreferrer">${escapeHtml(copy.googlePlay)}</a>
    </p>
  </div>
</body>
</html>`;
}

export function inviteResponse(context) {
  const url = new URL(context.request.url);
  const parts = url.pathname.split('/').filter(Boolean);
  // /zulist/invite/:id  or  /:locale/zulist/invite/:id
  const id = parts[parts.length - 1] || '';
  const listName = url.searchParams.get('listName') || '';
  const locale = pickInviteLocale(
    parts[0] === 'zulist' ? '' : parts[0],
    context.request.headers.get('accept-language')
  );
  return new Response(inviteHtml(id, listName, locale), {
    status: 200,
    headers: {
      ...BRIDGE_SECURITY_HEADERS,
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=0, must-revalidate',
      'x-robots-tag': 'noindex, follow',
      vary: 'Accept-Language',
    },
  });
}
