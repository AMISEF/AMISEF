// Generates the data-driven assets: terminal.svg, stack.svg, the contact
// buttons, divider.svg and footer.svg. Run from the repo root:
//   node tools/gen-chips.mjs
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const FONTS = `
    .sans{font-family:'Segoe UI',-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif}
    .mono{font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace}`;
const write = (name, svg) => writeFileSync(join(out, name), svg.trim() + '\n');

/* ---------- terminal.svg: an animated shell session ---------- */
{
  const W = 1200, CH = 9.4; // approx. advance of a 17px monospace glyph
  const DUR = 18;           // seconds per loop
  // [type, text, color, start, end] — start/end are fractions of DUR
  const lines = [
    ['cmd', 'whoami', null, 0.03, 0.08],
    ['out', 'amisef · telecom security engineer · computer engineering student', '#e6edf7', 0.10],
    ['cmd', 'cat focus.txt', null, 0.16, 0.23],
    ['out', '5g-core(rust)  post-quantum-5g  secure-infra  ai-agents', '#67e8f9', 0.25],
    ['cmd', 'agents status --core', null, 0.31, 0.40],
    ['ok',  'observer   online   telemetry + anomaly detection', null, 0.43],
    ['ok',  'defender   online   1 spoofed packet blocked at the PQC edge', null, 0.47],
    ['ok',  'orchestr.  online   slices balanced · pqc handshakes verified', null, 0.51],
  ];
  let y = 82, body = '', clips = '';
  lines.forEach(([kind, text, color, t0, t1], i) => {
    const vis = (a) => `<animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;${a};${(a + 0.005).toFixed(3)};0.95;1" dur="${DUR}s" repeatCount="indefinite"/>`;
    if (kind === 'cmd') {
      const w = Math.ceil((text.length + 2) * CH + 4);
      clips += `<clipPath id="c${i}"><rect x="40" y="${y - 18}" height="26" width="0"><animate attributeName="width" values="0;0;${w};${w};0" keyTimes="0;${t0};${t1};0.95;1" dur="${DUR}s" repeatCount="indefinite"/></rect></clipPath>`;
      body += `<g clip-path="url(#c${i})"><text class="mono" x="40" y="${y}" font-size="17"><tspan fill="#34d399">❯</tspan><tspan fill="#e6edf7" dx="10">${esc(text)}</tspan></text></g>`;
      y += 30;
    } else if (kind === 'out') {
      body += `<text class="mono" x="40" y="${y}" font-size="16" fill="${color}" opacity="0">${esc(text)}${vis(t0)}</text>`;
      y += 40;
    } else {
      const [name, state, ...rest] = text.split(/\s{2,}/);
      body += `<g class="mono" font-size="16" opacity="0">${vis(t0)}` +
        `<text x="40" y="${y}" fill="#34d399">[ ok ]</text>` +
        `<text x="118" y="${y}" fill="#c4b5fd">${esc(name)}</text>` +
        `<text x="238" y="${y}" fill="#6ee7b7">${esc(state)}</text>` +
        `<text x="330" y="${y}" fill="#9fb3d1">${esc(rest.join('  '))}</text></g>`;
      y += 28;
    }
  });
  y += 12;
  const cursorAt = 0.55;
  body += `<g opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;${cursorAt};${cursorAt + 0.005};0.95;1" dur="${DUR}s" repeatCount="indefinite"/>` +
    `<text class="mono" x="40" y="${y}" font-size="17" fill="#34d399">❯</text>` +
    `<rect class="caret" x="60" y="${y - 15}" width="10" height="19" fill="#e6edf7"/></g>`;
  const H = y + 30;
  write('terminal.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="t d">
  <title id="t">Terminal session</title>
  <desc id="d">whoami: amisef, telecom security engineer and computer engineering student. Focus: 5G core in Rust, post-quantum 5G, secure infrastructure, AI agents. Agent status: observer, defender and orchestrator online; one spoofed packet blocked at the post-quantum edge.</desc>
  <defs>
    <linearGradient id="bar" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#22d3ee"/><stop offset=".5" stop-color="#34d399"/><stop offset="1" stop-color="#a78bfa"/></linearGradient>
    ${clips}
    <style>${FONTS}
    .caret{animation:caret 1.05s steps(1) infinite}
    @keyframes caret{50%{opacity:0}}
    @media (prefers-reduced-motion:reduce){.caret{animation:none}}
    </style>
  </defs>
  <rect width="${W}" height="${H}" rx="18" fill="#070c17"/>
  <rect x=".75" y=".75" width="${W - 1.5}" height="${H - 1.5}" rx="17.5" fill="none" stroke="#1d2a44" stroke-width="1.5"/>
  <path d="M0 18a18 18 0 0 1 18-18h${W - 36}a18 18 0 0 1 18 18v26H0z" fill="#0c1424"/>
  <rect y="43" width="${W}" height="1" fill="#1d2a44"/>
  <circle cx="30" cy="22" r="6.5" fill="#fb7185"/><circle cx="52" cy="22" r="6.5" fill="#fbbf24"/><circle cx="74" cy="22" r="6.5" fill="#34d399"/>
  <text class="mono" x="${W / 2}" y="27" font-size="13" fill="#8aa0c0" text-anchor="middle">amisef@5g-core: ~</text>
  <rect x="${W - 150}" y="13" width="128" height="18" rx="9" fill="#34d399" fill-opacity=".12" stroke="#34d399" stroke-opacity=".5"/>
  <text class="mono" x="${W - 86}" y="26" font-size="11" fill="#6ee7b7" text-anchor="middle" letter-spacing="1">PQC · SECURE</text>
  ${body}
  <rect x="18" y="${H - 3}" width="${W - 36}" height="3" rx="1.5" fill="url(#bar)" opacity=".8"/>
</svg>`);
}

/* ---------- stack.svg: three columns of chips ---------- */
{
  const groups = [
    { title: 'LANGUAGES', color: '#22d3ee', items: ['Rust', 'Python', 'TypeScript', 'JavaScript', 'C / C++', 'Java', 'Shell'] },
    { title: 'TELECOM + SECURITY', color: '#34d399', items: ['5G Core', '3GPP Rel-17', 'Open5GS', 'NAS · NGAP', 'PFCP · GTP-U', '5G AKA · Milenage', 'Post-quantum crypto', 'mTLS · TLS 1.3'] },
    { title: 'AI + PLATFORMS', color: '#a78bfa', items: ['AI agents', 'LLM workflows', 'React', 'Node.js', 'FastAPI', 'Caddy', 'Docker', 'Linux'] },
  ];
  const W = 1200, colW = 376, gapC = 12, chipH = 34, charW = 8.2, pad = 22;
  let cols = '', maxY = 0;
  groups.forEach((g, ci) => {
    const x0 = 12 + ci * (colW + gapC);
    let x = x0 + pad, y = 70, chips = '';
    for (const it of g.items) {
      const w = Math.round(it.length * charW + 36);
      if (x + w > x0 + colW - pad) { x = x0 + pad; y += chipH + 10; }
      chips += `<rect x="${x}" y="${y}" width="${w}" height="${chipH}" rx="17" fill="#0d1628" stroke="${g.color}" stroke-opacity=".45"/>` +
        `<circle cx="${x + 16}" cy="${y + chipH / 2}" r="3.5" fill="${g.color}"/>` +
        `<text class="sans" x="${x + 27}" y="${y + 22}" font-size="14" font-weight="600" fill="#e6edf7">${esc(it)}</text>`;
      x += w + 8;
    }
    maxY = Math.max(maxY, y + chipH);
    cols += `<g><rect x="${x0}" y="12" width="${colW}" height="COLH" rx="16" fill="#09111f" stroke="#1d2a44"/>` +
      `<rect x="${x0 + 16}" y="12" width="${colW - 32}" height="3" rx="1.5" fill="${g.color}" opacity=".8"/>` +
      `<text class="mono" x="${x0 + pad}" y="48" font-size="12.5" letter-spacing="2" fill="${g.color}">${g.title}</text>${chips}</g>`;
  });
  const colH = maxY - 12 + 22, H = colH + 24;
  write('stack.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Tech stack. Languages: ${groups[0].items.join(', ')}. Telecom and security: ${groups[1].items.join(', ')}. AI and platforms: ${groups[2].items.join(', ')}.">
  <style>${FONTS}</style>
  ${cols.replaceAll('COLH', String(colH))}
</svg>`);
}

/* ---------- contact buttons ---------- */
const buttons = [
  { file: 'btn-telegram.svg', label: 'Telegram', sub: '@AMISEF_STUDIO', c1: '#22d3ee', c2: '#0ea5e9', icon: '<path d="M4 12.5 20 5l-3 14-5-4-3 3v-5l8-6-10 5z" fill="none" stroke="#fff" stroke-width="1.7" stroke-linejoin="round"/>' },
  { file: 'btn-linkedin.svg', label: 'LinkedIn', sub: 'in/amisef', c1: '#38bdf8', c2: '#6366f1', icon: '<rect x="4" y="4" width="16" height="16" rx="3" fill="none" stroke="#fff" stroke-width="1.7"/><path d="M8 11v5M8 8v.01M12 16v-5m0 2c0-1.5 1-2 2-2s2 .7 2 2v3" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/>' },
  { file: 'btn-email.svg', label: 'Email', sub: 'amisef.studio@gmail.com', c1: '#34d399', c2: '#14b8a6', icon: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.5" fill="none" stroke="#fff" stroke-width="1.7"/><path d="m4 7 8 6 8-6" fill="none" stroke="#fff" stroke-width="1.7" stroke-linejoin="round"/>' },
];
for (const b of buttons) {
  const W = Math.max(250, Math.round(78 + b.sub.length * 7.4 + 22));
  write(b.file, `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 64" width="${W}" height="64" role="img" aria-label="${b.label}: ${esc(b.sub)}">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${b.c1}"/><stop offset="1" stop-color="${b.c2}"/></linearGradient>
  <style>${FONTS}</style></defs>
  <rect x="1" y="1" width="${W - 2}" height="62" rx="16" fill="#0a1222" stroke="url(#g)" stroke-width="1.5"/>
  <rect x="14" y="14" width="36" height="36" rx="11" fill="url(#g)"/>
  <g transform="translate(20 20)">${b.icon}</g>
  <text class="sans" x="64" y="29" font-size="16.5" font-weight="700" fill="#eef3fb">${b.label}</text>
  <text class="mono" x="64" y="48" font-size="12.5" fill="#8aa0c0">${esc(b.sub)}</text>
</svg>`);
}

/* ---------- divider.svg ---------- */
write('divider.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 28" width="1200" height="28" aria-hidden="true">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#22d3ee" stop-opacity="0"/><stop offset=".25" stop-color="#22d3ee"/>
      <stop offset=".6" stop-color="#34d399"/><stop offset=".85" stop-color="#a78bfa"/><stop offset="1" stop-color="#a78bfa" stop-opacity="0"/>
    </linearGradient>
    <style>
      .pkt{animation:run 4.5s cubic-bezier(.45,0,.55,1) infinite alternate}
      @keyframes run{from{transform:translateX(-470px)}to{transform:translateX(470px)}}
      @media (prefers-reduced-motion:reduce){.pkt{animation:none}}
    </style>
  </defs>
  <rect x="60" y="13" width="1080" height="2" rx="1" fill="url(#g)" opacity=".7"/>
  <path d="M612 14L606 24.4H594L588 14L594 3.6H606Z" fill="#060b16" stroke="#34d399" stroke-width="1.6"/>
  <circle cx="600" cy="14" r="2.6" fill="#34d399"/>
  <g class="pkt"><circle cx="600" cy="14" r="4" fill="#67e8f9"/></g>
</svg>`);

/* ---------- footer.svg: signal waveform ---------- */
{
  const wave = (amp, period, phase, yc) => {
    let d = '';
    for (let x = -100; x <= 1300; x += 10) {
      const y = yc + amp * Math.sin((x / period) * 2 * Math.PI + phase);
      d += (d ? 'L' : 'M') + x + ' ' + y.toFixed(1);
    }
    return d;
  };
  write('footer.svg', `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 150" width="1200" height="150" role="img" aria-label="Secure by design">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#22d3ee"/><stop offset=".55" stop-color="#34d399"/><stop offset="1" stop-color="#a78bfa"/></linearGradient>
    <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".15" stop-color="#fff"/><stop offset=".85" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <mask id="m"><rect width="1200" height="150" fill="url(#fade)"/></mask>
    <style>${FONTS}
      .w1{animation:s 6s linear infinite}.w2{animation:s 9s linear infinite reverse}.w3{animation:s 13s linear infinite}
      @keyframes s{to{transform:translateX(-200px)}}
      @media (prefers-reduced-motion:reduce){.w1,.w2,.w3{animation:none}}
    </style>
  </defs>
  <rect width="1200" height="150" rx="18" fill="#060b16"/>
  <g mask="url(#m)" fill="none" stroke="url(#g)" stroke-linecap="round">
    <path class="w3" d="${wave(10, 200, 1.2, 62)}" stroke-width="1" opacity=".3"/>
    <path class="w2" d="${wave(16, 200, 0.6, 62)}" stroke-width="1.4" opacity=".5"/>
    <path class="w1" d="${wave(22, 200, 0, 62)}" stroke-width="2.2"/>
  </g>
  <text class="mono" x="600" y="126" font-size="13" fill="#8aa0c0" letter-spacing="4" text-anchor="middle">SECURE BY DESIGN · AMISEF</text>
</svg>`);
}
console.log('generated: terminal, stack, buttons, divider, footer');
