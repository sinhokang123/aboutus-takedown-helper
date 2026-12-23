#!/usr/bin/env node
// 크롬 웹 스토어에 올릴 그림 넉 장을 만든다. 오른쪽 창은 그린 그림이 아니라 extension/popup.html 을 실제로 열어 찍은 화면이다.
//   npm i --no-save playwright-core && CHROME=/경로/chrome node scripts/store-images.mjs
// 크롬 확장 기능(chrome.*)과 rdap.org 응답은 예시 값으로 흉내 낸다. 바깥으로 나가는 요청은 모두 막는다.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const EXT = path.join(ROOT, "extension");
const OUT = path.join(ROOT, "store");
const { chromium } = createRequire(process.env.PLAYWRIGHT_FROM ?? import.meta.url)("playwright-core");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".png": "image/png" };
const RDAP = {
  entities: [{ roles: ["registrar"], vcardArray: ["vcard", [["fn", {}, "text", "Example Registrar LLC"]]], entities: [{ roles: ["abuse"], vcardArray: ["vcard", [["email", {}, "text", "abuse@registrar.example"]]] }] }],
  nameservers: [{ ldhName: "A.NS.CLOUDFLARE.COM" }, { ldhName: "B.NS.CLOUDFLARE.COM" }],
  status: ["active"],
};

const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});

async function popup({ url, title, act }) {
  const ctx = await browser.newContext({ viewport: { width: 416, height: 640 }, locale: "ko-KR", timezoneId: "Asia/Seoul", deviceScaleFactor: 2 });
  await ctx.route("**/*", (route) => {
    const u = new URL(route.request().url());
    if (u.origin === "https://ext.test") {
      const file = path.join(EXT, decodeURIComponent(u.pathname));
      return route.fulfill({ status: 200, body: fs.readFileSync(file), headers: { "content-type": TYPES[path.extname(file)] ?? "application/octet-stream" } });
    }
    if (u.origin === "https://rdap.org") return route.fulfill({ status: 200, headers: { "access-control-allow-origin": "*", "content-type": "application/rdap+json" }, body: JSON.stringify(RDAP) });
    return route.abort("blockedbyclient");
  });
  const page = await ctx.newPage();
  await page.addInitScript(({ url, title }) => {
    Object.defineProperty(window, "chrome", { configurable: true, value: { tabs: { query: async () => [{ url, title }], create() {}, captureVisibleTab: async () => "" }, downloads: { download() {} } } });
  }, { url, title });
  await page.goto("https://ext.test/popup.html");
  await page.waitForFunction(() => document.getElementById("platform-name").textContent !== "-");
  await act?.(page);
  await page.evaluate(() => document.activeElement?.blur());
  const png = await page.screenshot({ fullPage: true });
  await ctx.close();
  return png.toString("base64");
}

const icon = fs.readFileSync(path.join(EXT, "icons/icon128.png")).toString("base64");
const FONT = `-apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Pretendard", "Noto Sans KR", "Malgun Gothic", sans-serif`;

async function draw(name, width, height, html) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.setContent(`<!doctype html><meta charset="utf-8"><style>*{box-sizing:border-box;margin:0}body{width:${width}px;height:${height}px;overflow:hidden;font-family:${FONT};word-break:keep-all;-webkit-font-smoothing:antialiased}</style>${html}`, { waitUntil: "load" });
  await page.screenshot({ path: path.join(OUT, name) });
  await page.close();
  console.log(name);
}

const shot = (tag, title, sub, list, img) => `
<style>
  body{display:grid;grid-template-columns:640px 1fr;background:#eef2f8}
  .l{padding:56px 52px;background:#0f172a;border-top:8px solid #2563eb;color:#fff;display:flex;flex-direction:column}
  .b{display:flex;align-items:center;gap:14px;font-size:17px;font-weight:700;color:#93c5fd}.b img{width:44px}
  .t{align-self:flex-start;margin-top:52px;padding:8px 16px;border-radius:999px;background:#1d4ed8;font-size:16px;font-weight:700}
  h1{margin-top:22px;font-size:43px;line-height:1.28;letter-spacing:-.02em;text-wrap:balance}
  .s{margin-top:18px;font-size:20px;line-height:1.6;color:#cbd5e1}
  ul{list-style:none;padding:0;margin-top:28px;display:grid;gap:12px}
  li{display:flex;gap:14px;align-items:center;padding:15px 18px;border:1px solid #334155;border-radius:12px;background:#1e293b;font-size:18px;font-weight:600;line-height:1.4}
  li::before{content:"";flex:none;width:10px;height:10px;border-radius:50%;background:#3b82f6}
  .f{margin-top:auto;font-size:15px;color:#94a3b8}
  .r{display:grid;place-items:center}
  .r img{max-height:716px;max-width:520px;border-radius:16px;border:1px solid #cbd5e1;box-shadow:0 24px 60px rgb(15 23 42 / .22)}
</style>
<div class="l"><div class="b"><img src="data:image/png;base64,${icon}" alt="">어바웃어스 삭제·채증 도우미</div><div class="t">${tag}</div><h1>${title}</h1><p class="s">${sub}</p><ul>${list.map((x) => `<li>${x}</li>`).join("")}</ul><p class="f">로그인 없음 · 결과와 기간은 각 서비스가 정합니다 · 화면은 예시 주소입니다</p></div>
<div class="r"><img src="data:image/png;base64,${img}" alt=""></div>`;

fs.mkdirSync(OUT, { recursive: true });

await draw("screenshot-1-detect-1280x800.png", 1280, 800, shot("신고 창구와 화면 저장", "지금 보는 글을<br>어디에 신고하는지", "탭 주소를 보고 서비스 27곳의 공식 접수처와 조건, 준비할 것을 알려 줍니다.", ["공식 신고 화면 바로 열기", "보이는 화면을 PNG와 SHA-256 기록으로 저장", "다시 확인할 날을 캘린더 파일로 저장"],
  await popup({ url: "https://gall.dcinside.com/board/view/?id=example&no=1", title: "예시 게시글 제목" })));

await draw("screenshot-2-evidence-rdap-1280x800.png", 1280, 800, shot("도메인 조회(선택)", "운영자 연락처가 없는<br>사이트라면", "도메인을 등록한 회사와 공개된 신고 메일을 찾습니다. 단추를 눌렀을 때만 조회합니다.", ["도메인 등록기관과 네임서버", "공개된 신고·연락 이메일", "도메인 이름만 rdap.org로 보냄"],
  await popup({ url: "https://mirror.example.org/post/1", title: "예시 게시글 제목", act: async (p) => { await p.getByText("2. 도메인 조회", { exact: true }).click(); await p.getByText("도메인 RDAP 실시간 조회", { exact: true }).click(); await p.getByText("abuse@registrar.example").first().waitFor(); } })));

await draw("screenshot-3-letter-ics-1280x800.png", 1280, 800, shot("요청서 초안", "주소와 시각이 채워진<br>삭제요청서 초안", "침해 유형을 고르고 문제가 되는 부분을 적으면 국문 요청서나 영문 신고문 초안이 나옵니다.", ["복사하거나 텍스트 파일로 저장", "DMCA 문구는 해외 저작권 신고에만", "적은 내용은 내 PC 밖으로 나가지 않음"],
  await popup({ url: "https://blog.naver.com/example/1", title: "예시 게시글 제목", act: async (p) => { await p.getByText("3. 요청서 초안", { exact: true }).click(); const boxes = p.locator("input[type=text]:visible"); const n = await boxes.count(); await boxes.nth(n - 2).fill("둘째 문단 세 문장"); await boxes.nth(n - 1).fill("홍길동"); } })));

await draw("promo-small-440x280.png", 440, 280, `
<style>
  body{padding:26px 26px 22px;background:#0f172a;border-top:7px solid #2563eb;color:#fff;display:flex;flex-direction:column}
  .h{display:flex;align-items:center;gap:14px}.h img{width:52px}h1{font-size:27px;letter-spacing:-.02em}
  p{margin-top:18px;font-size:18px;line-height:1.55;color:#cbd5e1}b{color:#93c5fd}
  .c{margin-top:auto;display:flex;gap:8px}.c span{padding:7px 12px;border:1px solid #475569;border-radius:10px;font-size:14px;font-weight:600}
</style>
<div class="h"><img src="data:image/png;base64,${icon}" alt=""><h1>삭제·채증 도우미</h1></div>
<p><b>신고 창구</b>를 찾고, <b>화면</b>을 저장하고,<br><b>삭제요청서 초안</b>을 만듭니다.</p>
<div class="c"><span>로그인 없음</span><span>무료 · MIT 오픈소스</span><span>어바웃어스</span></div>`);

await browser.close();
