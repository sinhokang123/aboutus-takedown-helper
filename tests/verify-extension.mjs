#!/usr/bin/env node
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  PLATFORMS,
  extractHostname,
  extractRegistrableDomain,
  matchPlatformByUrl,
} from "../extension/platforms.js";
import {
  buildCalendarIcs,
  buildTakedownDraft,
  parseRdapSummary,
  sha256Hex,
} from "../extension/templates.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const EXT_DIR = path.join(ROOT, "extension");

let passed = 0;
async function test(name, fn) {
  await fn();
  passed += 1;
  console.log(`PASS ${name}`);
}

await test("manifest.json complies with Chrome Web Store MV3 minimum-permission policy", () => {
  const m = JSON.parse(fs.readFileSync(path.join(EXT_DIR, "manifest.json"), "utf8"));
  assert.equal(m.manifest_version, 3);
  assert.equal(m.homepage_url, "https://www.aboutusforyou.com/");
  assert.deepEqual(m.permissions, ["activeTab", "downloads"]);
  assert.deepEqual(m.host_permissions, ["https://rdap.org/*"]);
  assert.equal(m.content_security_policy.extension_pages, "script-src 'self'; object-src 'self'");
  for (const sz of ["16", "32", "48", "128"]) {
    assert.ok(fs.existsSync(path.join(EXT_DIR, m.icons[sz])), `Missing icon ${sz}`);
  }
});

await test("Zero remote scripts, zero eval, zero banned hype claims in extension bundle", () => {
  const files = ["popup.html", "popup.js", "platforms.js", "templates.js", "popup.css"];
  for (const f of files) {
    const content = fs.readFileSync(path.join(EXT_DIR, f), "utf8");
    assert.doesNotMatch(content, /<script[^>]+src="https?:\/\//i, `${f}: no remote script`);
    assert.doesNotMatch(content, /\beval\(|new Function\(/, `${f}: no eval`);
    for (const banned of ["100% 보장", "무조건 삭제", "99.5%", "NO.1", "72시간 보장"]) {
      assert.ok(!content.includes(banned), `${f} contains banned claim: ${banned}`);
    }
  }
});

await test("Platform matcher resolves Korean, Global, and Overseas URLs accurately", () => {
  assert.equal(matchPlatformByUrl("https://gall.dcinside.com/board/view/?id=test&no=1").id, "dcinside");
  assert.equal(matchPlatformByUrl("https://cafe.naver.com/test/123").id, "naver");
  assert.equal(matchPlatformByUrl("https://www.youtube.com/shorts/abc123").id, "youtube");
  assert.equal(matchPlatformByUrl("https://x.com/user/status/999").id, "twitter-x");
  assert.equal(matchPlatformByUrl("https://www.instagram.com/reel/xyz").id, "instagram");
  assert.equal(matchPlatformByUrl("https://www.tiktok.com/@a/video/1").id, "tiktok");
  assert.equal(matchPlatformByUrl("https://namu.wiki/w/test").id, "namuwiki");
  assert.equal(matchPlatformByUrl("https://www.jobplanet.co.kr/companies/1").id, "jobplanet");
  assert.equal(matchPlatformByUrl("https://unknown-overseas-mirror.org/p/1").id, "overseas-generic");
  assert.equal(extractHostname("https://www.sub.example.co.kr/a"), "sub.example.co.kr");
  assert.equal(extractRegistrableDomain("sub.example.co.kr"), "example.co.kr");
  assert.equal(extractRegistrableDomain("gall.dcinside.com"), "dcinside.com");
  assert.ok(PLATFORMS.length >= 12);
});

await test("Korean takedown draft & English DMCA 17 U.S.C. § 512(c)(3) draft generate cleanly", () => {
  const dc = matchPlatformByUrl("https://gall.dcinside.com/board/view/?id=hit&no=1");
  const ko = buildTakedownDraft({
    platform: dc,
    lang: "ko",
    url: "https://gall.dcinside.com/board/view/?id=hit&no=1",
    title: "테스트 글",
    violation: "명예훼손",
  });
  assert.match(ko, /정보통신망법 제44조의2/);
  assert.match(ko, /https:\/\/gall\.dcinside\.com/);
  assert.match(ko, /aboutusforyou\.com/);

  const ov = matchPlatformByUrl("https://foreign-host.example/post/9");
  const en = buildTakedownDraft({
    platform: ov,
    lang: "en",
    url: "https://foreign-host.example/post/9",
    title: "Infringing post",
    violation: "Copyright Infringement",
  });
  assert.match(en, /17 U\.S\.C\. § 512\(c\)\(3\)/);
  assert.match(en, /penalty of perjury/i);
});

await test("RFC 5545 .ics calendar generator builds 30-day KR and 10-business-day YT schedules", () => {
  const dc = matchPlatformByUrl("https://gall.dcinside.com/board/view/?id=a&no=1");
  const icsKr = buildCalendarIcs({ platform: dc, url: "https://gall.dcinside.com/1", now: new Date("2026-12-14T00:00:00Z") });
  assert.match(icsKr, /^BEGIN:VCALENDAR/);
  assert.match(icsKr, /END:VCALENDAR$/);
  assert.equal((icsKr.match(/BEGIN:VEVENT/g) || []).length, 3);
  assert.match(icsKr, /DTSTART;VALUE=DATE:20270113/);

  const yt = matchPlatformByUrl("https://www.youtube.com/watch?v=123");
  const icsYt = buildCalendarIcs({ platform: yt, violation: "저작물(사진·영상·글) 무단 복제·저작권 침해", url: "https://www.youtube.com/watch?v=123", now: new Date("2026-12-14T00:00:00Z") });
  assert.equal((icsYt.match(/BEGIN:VEVENT/g) || []).length, 2);
  assert.match(icsYt, /영업일/);
  assert.match(icsYt, /DTSTART;VALUE=DATE:20261228/); // 12월 14일(월)부터 10영업일
});

await test("SHA-256 helper and RDAP parser work accurately", async () => {
  const h = await sha256Hex(new TextEncoder().encode("aboutusforyou.com"));
  assert.equal(h.length, 64);
  const sum = parseRdapSummary(
    {
      entities: [
        {
          roles: ["registrar"],
          vcardArray: ["vcard", [["fn", {}, "text", "Example Registrar LLC"], ["email", {}, "text", "abuse@example-reg.com"]]],
        },
      ],
      nameservers: [{ ldhName: "ns1.cloudflare.com" }],
      status: ["client transfer prohibited"],
    },
    "example.org",
  );
  assert.equal(sum.registrar, "Example Registrar LLC");
  assert.deepEqual(sum.abuseEmails, ["abuse@example-reg.com"]);
  assert.match(sum.cdnHint, /Cloudflare/);
});

console.log(`\nExtension verification complete: ${passed}/${passed} tests passed.`);
