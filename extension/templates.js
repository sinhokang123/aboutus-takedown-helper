/**
 * 국문 합법 삭제요청서 · 영문 DMCA(17 U.S.C. § 512) · RFC 5545 .ics 캘린더 · SHA-256 증거 채증 생성기.
 * 100% 브라우저 로컬 실행(서버 무전송 · 개인정보 무저장).
 */

export function formatKstIso(date = new Date()) {
  const kst = new Date(date.getTime() + 9 * 60 * 60 * 1000);
  return kst.toISOString().replace("T", " ").slice(0, 19) + " KST";
}

export function buildTakedownDraft({
  platform,
  lang = "ko",
  url = "",
  title = "",
  violation = "명예훼손·사생활 침해",
  excerpt = "",
  applicant = "",
  now = new Date(),
}) {
  const dateStr = now.toISOString().slice(0, 10);
  const kstStr = formatKstIso(now);
  const cleanUrl = url.trim() || "[문제 게시물 URL을 입력하세요]";
  const cleanTitle = title.trim() || "(제목 미기재)";
  const cleanExcerpt = excerpt.trim() || "[권리를 침해하는 구체적 문구·사진·영상 구간(타임스탬프)을 입력하세요]";
  const cleanApplicant =
    applicant.trim() || (lang === "en" ? "[Your Name / Authorized Representative]" : "[신청인 성명 또는 법인명]");

  if (lang === "en") {
    return `Subject: Formal Takedown / Abuse Notice — ${platform.name} (${dateStr})

To: ${platform.recipientEn || "Trust & Safety / DMCA Designated Agent"}
Date: ${dateStr} (Captured at ${kstStr})

Dear Compliance Team,

I am writing as the affected party / authorized representative (${cleanApplicant}) to request prompt review and removal or disabling of access to unlawful content accessible via your service.

1. Target URL & Page Title
- URL: ${cleanUrl}
- Captured Title: ${cleanTitle}

2. Legal & Policy Basis
- Issue Category: ${violation}
- Reference: ${platform.legalBasis}

3. Specific Infringing Content / Excerpt
${cleanExcerpt}

4. Good-Faith Statement (17 U.S.C. § 512(c)(3) where applicable)
- I have a good-faith belief that the disputed publication or use of the material is not authorized by the affected rightsholder, its agent, or applicable law.
- The information in this notice is accurate, and under penalty of perjury where applicable, I am the affected party or authorized to act on behalf of the rightsholder.

5. Requested Action
Please remove or disable access to the identified URL and confirm the outcome by email. If your organization acts only as a registrar or CDN, please forward this notice to the underlying hosting provider.

Sincerely,
${cleanApplicant}`;
  }

  return `[${platform.name} 권리침해 게시중단·삭제 요청서]

수신: ${platform.recipientKo}
작성일: ${dateStr} (채증 시각: ${kstStr})
신청인: ${cleanApplicant}

1. 대상 게시물 정보
- URL: ${cleanUrl}
- 확인된 제목: ${cleanTitle}

2. 침해 유형 및 법적·약관 근거
- 침해 유형: ${violation}
- 근거 규정: ${platform.legalBasis}

3. 권리침해 내용 및 특정 구간
${cleanExcerpt}

4. 요청 사항
위 게시물은 신청인의 동의 없이 게시되어 명예·사생활·권리를 침해하고 있습니다. 관련 법령과 귀사 운영원칙에 따라 조속한 삭제 또는 임시조치(게시중단)를 요청드리며 처리 결과를 회신해 주시기 바랍니다.

5. 첨부 확인 체크리스트
${platform.checklist.map((c, i) => `${i + 1}) ${c}`).join("\n")}

신청인: ${cleanApplicant}
---
* 본 초안은 어바웃어스 무료 오픈소스 도구(https://www.aboutusforyou.com/무료-삭제-도구)로 로컬 브라우저에서 생성되었습니다.`;
}

function addDays(base, days) {
  const next = new Date(base.getTime());
  next.setDate(next.getDate() + days);
  return next;
}

function addBusinessDays(base, days) {
  const next = new Date(base.getTime());
  let left = days;
  while (left > 0) {
    next.setDate(next.getDate() + 1);
    const d = next.getDay();
    if (d !== 0 && d !== 6) left -= 1;
  }
  return next;
}

function fmtIcsDate(d) {
  return `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
}

export function buildCalendarIcs({ platform, url = "", now = new Date() }) {
  const stamp = now.toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
  const cleanUrl = (url || "").trim().replace(/\r?\n/g, " ");
  const kind = platform.calendarKind === "yt10" ? "yt10" : "kr30";

  const events =
    kind === "yt10"
      ? [
          {
            uid: `ext-yt-7-${stamp}@aboutusforyou.com`,
            date: addBusinessDays(now, 7),
            summary: `[어바웃어스] ${platform.name} 반론 7영업일 점검`,
            desc: `URL: ${cleanUrl}\\n반론 통지 여부 및 마감 대응 확인 (https://www.aboutusforyou.com/)`,
          },
          {
            uid: `ext-yt-10-${stamp}@aboutusforyou.com`,
            date: addBusinessDays(now, 10),
            summary: `[어바웃어스] ${platform.name} 반론 10영업일 마감 확인`,
            desc: `URL: ${cleanUrl}\\n미국 영업일 기준 10영업일 만료 및 복원 여부 점검`,
          },
        ]
      : [
          {
            uid: `ext-kr-23-${stamp}@aboutusforyou.com`,
            date: addDays(now, 23),
            summary: `[어바웃어스] ${platform.name} 임시조치 D-7(23일차) 점검`,
            desc: `URL: ${cleanUrl}\\n게시자 재게시 이의신청 여부 및 검색 캐시 잔존 확인`,
          },
          {
            uid: `ext-kr-27-${stamp}@aboutusforyou.com`,
            date: addDays(now, 27),
            summary: `[어바웃어스] ${platform.name} 임시조치 D-3(27일차) 점검`,
            desc: `URL: ${cleanUrl}\\n만료 직전 복원 여부 재확인 및 분쟁조정 준비`,
          },
          {
            uid: `ext-kr-30-${stamp}@aboutusforyou.com`,
            date: addDays(now, 30),
            summary: `[어바웃어스] ${platform.name} 임시조치 30일 만료 최종 확인`,
            desc: `URL: ${cleanUrl}\\n비공개 종결 여부 및 구글·네이버 검색결과 새로고침 확인`,
          },
        ];

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//AboutUs Korea//Chrome Takedown Helper//KO",
    "CALSCALE:GREGORIAN",
  ];
  for (const ev of events) {
    lines.push(
      "BEGIN:VEVENT",
      `UID:${ev.uid}`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${fmtIcsDate(ev.date)}`,
      `DTEND;VALUE=DATE:${fmtIcsDate(addDays(ev.date, 1))}`,
      `SUMMARY:${ev.summary}`,
      `DESCRIPTION:${ev.desc}`,
      "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}

export async function sha256Hex(bytes) {
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function parseRdapSummary(rdapJson, domain) {
  const entities = Array.isArray(rdapJson?.entities) ? rdapJson.entities : [];
  let registrar = "";
  const abuseEmails = [];

  const scanEntity = (ent) => {
    if (!ent || typeof ent !== "object") return;
    const roles = Array.isArray(ent.roles) ? ent.roles : [];
    const vcard = Array.isArray(ent.vcardArray?.[1]) ? ent.vcardArray[1] : [];
    for (const row of vcard) {
      if (!Array.isArray(row)) continue;
      if (row[0] === "fn" && typeof row[3] === "string" && roles.includes("registrar") && !registrar) {
        registrar = row[3].trim();
      }
      if (row[0] === "email" && typeof row[3] === "string") {
        const em = row[3].trim();
        if (em && !abuseEmails.includes(em)) abuseEmails.push(em);
      }
    }
    if (Array.isArray(ent.entities)) {
      for (const child of ent.entities) scanEntity(child);
    }
  };
  for (const e of entities) scanEntity(e);

  const nameservers = Array.isArray(rdapJson?.nameservers)
    ? rdapJson.nameservers.map((n) => String(n?.ldhName || "").toLowerCase()).filter(Boolean)
    : [];
  const cdnHint = nameservers.some((ns) => ns.includes("cloudflare"))
    ? "Cloudflare CDN 경유 감지 (abuse.cloudflare.com 경유 필요)"
    : nameservers.some((ns) => ns.includes("awsdns"))
      ? "Amazon Route53 / AWS 인프라 감지"
      : nameservers.some((ns) => ns.includes("googledomains") || ns.includes("ns-cloud"))
        ? "Google Cloud DNS 감지"
        : "일반 DNS / 직접 호스팅";

  return {
    domain,
    registrar: registrar || "비공개 또는 조회 불가",
    abuseEmails: abuseEmails.slice(0, 4),
    nameservers: nameservers.slice(0, 4),
    cdnHint,
    statuses: Array.isArray(rdapJson?.status) ? rdapJson.status.slice(0, 4) : [],
  };
}
