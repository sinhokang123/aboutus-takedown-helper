#!/usr/bin/env node
// 확장 프로그램의 접수처가 창구 44곳 표와 같은지, 우리 주소를 공식 창구로 적지 않는지, 저작권이 아닌 신고에 미국 DMCA 를 적지 않는지,
// 판 번호가 파일마다 같은지 본다.
// 실행: 자료 저장소에서는 node chrome-extension/tests/verify-contacts.mjs, 확장 전용 저장소에서는 node tests/verify-contacts.mjs
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(process.argv[2] ?? path.join(path.dirname(fileURLToPath(import.meta.url)), ".."));
const REPO = path.resolve(process.argv[3] ?? path.join(ROOT, ".."));
const load = (p) => import(pathToFileURL(path.join(ROOT, "extension", p)).href);
const { PLATFORMS, FALLBACK_OVERSEAS_PLATFORM, matchPlatformByUrl } = await load("platforms.js");
const { buildCalendarIcs, buildTakedownDraft, calendarKindFor } = await load("templates.js");
const ALL = [...PLATFORMS, FALLBACK_OVERSEAS_PLATFORM];

// 창구 44곳 표는 자료 저장소의 맨 위 폴더에 있다. 확장 전용 저장소에는 그 사본을 tests 폴더에 둔다.
const CSV_NAME = "kr-44-platform-portals-2026.csv";
const CSV = [path.join(REPO, CSV_NAME), path.join(ROOT, "tests", CSV_NAME)].find((p) => fs.existsSync(p));
const COPYRIGHT = "저작물(사진·영상·글) 무단 복제·저작권 침해";
const VIOLATIONS = ["명예훼손·허위사실 유포", "사생활 침해·개인정보(실명·연락처·사진) 무단 노출", COPYRIGHT, "계정 사칭·도용", "매장·기업 허위 리뷰 및 영업방해"];
const read = (p) => fs.readFileSync(p, "utf8");

// 판 번호와 서비스 수를 적는 글. 없는 파일은 건너뛴다(안내 페이지는 확장 전용 저장소에만 있다).
const PUBLIC_FILES = [
  ...["README.md", "PRIVACY.md", "store/CHROME_WEB_STORE_LISTING.md", "docs/index.html", "docs/privacy.html"].map((f) => path.join(ROOT, f)),
  ...(CSV === path.join(REPO, CSV_NAME) ? ["README.md", "index.html"].map((f) => path.join(REPO, f)) : []),
].filter((p) => fs.existsSync(p));

let pass = 0;
const fails = [];
function test(name, fn) {
  try {
    fn();
    pass += 1;
    console.log(`PASS ${name}`);
  } catch (e) {
    fails.push(name);
    console.log(`FAIL ${name}\n     ${String(e.message).split("\n")[0].slice(0, 300)}`);
  }
}

function readCsv(file) {
  const text = fs.readFileSync(file, "utf8").replace(/^\ufeff/, "");
  const rows = [];
  let row = [], cell = "", quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i += 1; } else if (c === '"') quoted = false; else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n") { row.push(cell.replace(/\r$/, "")); rows.push(row); row = []; cell = ""; }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const [head, ...body] = rows;
  return body.filter((r) => r.length === head.length).map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}

test("공식 창구 칸에 우리 사이트 주소가 없다", () => {
  const own = ALL.filter((p) => p.portalUrl && new URL(p.portalUrl).hostname.endsWith("aboutusforyou.com")).map((p) => p.id);
  assert.deepEqual(own, []);
});

test("누를 공식 주소가 없으면 접수처를 글로 적는다", () => {
  assert.deepEqual(ALL.filter((p) => !p.contact).map((p) => p.id), []);
});

test("표에서 온 접수처, 주소, 조건은 CSV 와 같다", () => {
  assert.ok(CSV, `${CSV_NAME} 파일이 없음`);
  const rows = readCsv(CSV);
  assert.equal(rows.length, 44, `표의 줄 수 ${rows.length}`);
  const table = new Map(rows.map((r) => [r["플랫폼"], r]));
  const linked = PLATFORMS.filter((p) => p.tableName);
  assert.ok(linked.length >= 15, `표와 이어진 항목 ${linked.length}`);
  for (const p of linked) {
    const r = table.get(p.tableName);
    assert.ok(r, `표에 없음: ${p.tableName}`);
    assert.equal(p.contact, r["공식 신고·요청 창구"], `${p.id} 접수처`);
    assert.equal(p.portalUrl ?? "", r["공식 주소"], `${p.id} 주소`);
    assert.equal(p.loginRule, r["접수 요건·특징"], `${p.id} 조건`);
  }
});

test("영문 초안에 한글이 섞이지 않는다", () => {
  const bad = [];
  for (const platform of ALL) for (const violation of VIOLATIONS) {
    const en = buildTakedownDraft({ platform, lang: "en", url: "https://foreign-host.example/post/9", title: "Post", violation });
    for (const line of en.split("\n")) if (/[가-힣]/.test(line)) bad.push(`${platform.id}: ${line}`);
  }
  assert.equal(bad.length, 0, `${bad.length}줄, 예: ${bad[0]}`);
});

test("작성일은 한국 날짜다(밤 12시~아침 9시)", () => {
  const now = new Date("2026-12-23T15:57:00Z"); // 한국 시각 12월 24일 0시 57분
  for (const lang of ["ko", "en"]) {
    const d = buildTakedownDraft({ platform: PLATFORMS[0], lang, url: "https://gall.dcinside.com/1", title: "t", violation: "계정 사칭·도용", now });
    assert.ok(d.includes("2026-12-24") && !d.includes("2026-12-23"), `${lang} 초안에 하루 전 날짜`);
  }
});

test("미국 DMCA 문구는 해외 서비스에 내는 저작권 신고에만 넣는다", () => {
  const wrong = [];
  for (const platform of ALL) for (const violation of VIOLATIONS) for (const lang of ["ko", "en"]) {
    const draft = buildTakedownDraft({ platform, lang, url: "https://foreign-host.example/post/9", title: "Post", violation });
    const has = /DMCA|U\.S\.C\.|penalty of perjury/i.test(draft);
    const expected = lang === "en" && violation === COPYRIGHT && platform.supportsEn === true;
    if (has !== expected) wrong.push(`${platform.id}/${lang}/${violation}`);
  }
  assert.deepEqual(wrong, []);
  const basis = ALL.filter((p) => /DMCA|U\.S\.C/i.test(`${p.legalBasis} ${p.legalBasisEn}`)).map((p) => p.id);
  assert.deepEqual(basis, [], "근거 칸에 DMCA");
});

test("저작권 요청서는 저작권법 제103조를, 다른 요청서는 정보통신망법이나 서비스 정책을 근거로 적는다", () => {
  for (const platform of ALL) for (const violation of VIOLATIONS) {
    const draft = buildTakedownDraft({ platform, lang: "ko", url: "https://a.example/1", title: "t", violation });
    assert.equal(/저작권법 제103조/.test(draft), violation === COPYRIGHT, `${platform.id}/${violation}`);
    if (violation === COPYRIGHT) assert.ok(!/정보통신망법/.test(draft), `${platform.id} 저작권 요청서에 정보통신망법`);
  }
});

test("10영업일 일정은 유튜브 저작권 신고에만, 30일 일정은 저작권이 아닌 신고에만 만든다", () => {
  const wrong = [];
  for (const platform of ALL) for (const violation of VIOLATIONS) {
    const kind = calendarKindFor(platform, violation);
    if ((kind === "yt10") !== (platform.id === "youtube" && violation === COPYRIGHT)) wrong.push(`${platform.id}/${violation}/${kind}`);
    if (kind === "kr30" && violation === COPYRIGHT) wrong.push(`${platform.id}/${violation}/${kind}`);
  }
  assert.deepEqual(wrong, []);
});

test("임시조치 30일 일정은 국내 서비스와 나무위키에만 만든다", () => {
  const wrong = [];
  for (const u of ["https://foreign-host.example/a", "https://web.archive.org/web/1/https://a.example/", "https://www.google.com/search?q=x", "https://www.instagram.com/p/1", "https://x.com/a/status/1", "https://www.tiktok.com/@a/video/1"]) {
    const platform = matchPlatformByUrl(u);
    const ics = buildCalendarIcs({ platform, url: u, now: new Date("2026-12-24T00:00:00Z") });
    if (/임시조치|영업일/.test(ics)) wrong.push(platform.id);
  }
  assert.deepEqual(wrong, []);
});

test("창구가 따로 있는 커뮤니티를 뭉뚱그리지 않는다", () => {
  const got = ["https://everytime.kr/1", "https://pann.nate.com/talk/1", "https://www.fmkorea.com/1", "https://theqoo.net/1", "https://www.clien.net/1", "https://www.bobaedream.co.kr/1", "https://www.ppomppu.co.kr/1", "https://bbs.ruliweb.com/1", "https://www.teamblind.com/kr/1", "https://www.jobplanet.co.kr/1", "https://partners.coupangeats.com/", "https://ceo.baemin.com/", "https://partner.yogiyo.co.kr/"].map((u) => matchPlatformByUrl(u).id);
  assert.equal(new Set(got).size, got.length, got.join(", "));
});

test("설명에 적은 수가 실제와 같다", () => {
  const m = JSON.parse(read(path.join(ROOT, "extension/manifest.json")));
  assert.ok(!/44개/.test(m.description), "manifest 설명에 44개");
  assert.ok(m.description.length <= 132, `설명 ${m.description.length}자`);
  const own = read(path.join(ROOT, "README.md"));
  assert.match(own, /공식 접수처 안내\(서비스 \d+곳\)/, "확장 README 에 서비스 수가 없음");
  for (const file of PUBLIC_FILES) {
    for (const [, n] of read(file).matchAll(/서비스 (\d+)곳/g)) assert.equal(Number(n), PLATFORMS.length, path.basename(file));
  }
});

test("판 번호가 모든 파일에서 같다", () => {
  const { version } = JSON.parse(read(path.join(ROOT, "extension/manifest.json")));
  assert.ok(read(path.join(ROOT, "extension/popup.js")).includes(`도우미 v${version} (`), "popup.js 의 판 번호");
  for (const file of PUBLIC_FILES) {
    const text = read(file);
    const found = [...text.matchAll(/takedown-helper-v(\d+\.\d+\.\d+)\.zip|"softwareVersion":\s*"(\d+\.\d+\.\d+)"|(?:^|[^\w.])v(1\.\d+\.\d+)(?![\w.])|적용 판[^\d]{0,12}(\d+\.\d+\.\d+)/gm)].map((m) => m[1] ?? m[2] ?? m[3] ?? m[4]);
    assert.deepEqual([...new Set(found)].filter((v) => v !== version), [], path.relative(REPO, file));
  }
  for (const name of ["README.md", "PRIVACY.md", "store/CHROME_WEB_STORE_LISTING.md"]) {
    assert.ok(read(path.join(ROOT, name)).includes(version), `${name} 에 ${version} 이 없음`);
  }
});

test("묶음(zip)에 든 파일이 extension 폴더와 같다", () => {
  const { version } = JSON.parse(read(path.join(ROOT, "extension/manifest.json")));
  const zip = path.join(ROOT, "dist", `aboutus-takedown-helper-v${version}.zip`);
  assert.ok(fs.existsSync(zip), `${path.basename(zip)} 이 없음`);
  const dir = path.join(ROOT, "extension");
  const files = fs.readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((d) => d.isFile() && d.name !== ".DS_Store")
    .map((d) => path.relative(dir, path.join(d.parentPath ?? d.path, d.name)).split(path.sep).join("/"))
    .sort();
  const inZip = execFileSync("unzip", ["-Z1", zip], { encoding: "utf8" }).split("\n").filter((n) => n && !n.endsWith("/")).sort();
  assert.deepEqual(inZip, files);
  for (const f of files) assert.ok(execFileSync("unzip", ["-p", zip, f]).equals(fs.readFileSync(path.join(dir, f))), `${f} 내용이 다름`);
});

console.log(`\n${pass}개 통과, ${fails.length}개 실패`);
process.exit(fails.length ? 1 : 0);
