/**
 * 요청서 초안(국문·영문), 일정 파일(.ics), SHA-256 값, RDAP 응답 요약을 만든다.
 * 이 파일은 밖으로 아무것도 보내지 않는다. 밖으로 나가는 요청은 popup.js 의 RDAP 조회(rdap.org) 하나뿐이다.
 */

export function formatKstIso(date = new Date()) {
  const kst = new Date(date.getTime() + 9 * 60 * 60 * 1000);
  return kst.toISOString().replace("T", " ").slice(0, 19) + " KST";
}

const VIOLATION_EN = {
  "명예훼손·허위사실 유포": "Defamation or false statements",
  "사생활 침해·개인정보(실명·연락처·사진) 무단 노출": "Privacy violation, personal data (name, contact details, photos) published without consent",
  "저작물(사진·영상·글) 무단 복제·저작권 침해": "Copyright infringement (photos, video or text copied without permission)",
  "계정 사칭·도용": "Impersonation or account misuse",
  "매장·기업 허위 리뷰 및 영업방해": "False business reviews or interference with business",
};

export function isCopyrightIssue(violation = "") {
  return /저작권|copyright/i.test(violation);
}

function hostOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

// 영문 4번 칸. 미국 DMCA 의 위증 문구는 해외 서비스에 내는 저작권 신고에만 넣는다.
function statementEn({ copyright, dmca }) {
  if (dmca) {
    return `- I have a good-faith belief that use of the material in the manner complained of is not authorized by the copyright owner, its agent, or the law.
- The information in this notice is accurate, and under penalty of perjury, I am the owner, or authorized to act on behalf of the owner, of an exclusive right that is allegedly infringed (17 U.S.C. § 512(c)(3)).`;
  }
  if (copyright) {
    return `- I have a good-faith belief that the material was copied or posted without permission from the copyright owner.
- The information in this notice is accurate, and I am the copyright owner or authorized to act on the owner's behalf.`;
  }
  return `- I have a good-faith belief that the content described above is unlawful or violates your published policies.
- The information in this notice is accurate, and I am the affected party or authorized to act on the affected party's behalf.`;
}

function requestKo(platform, copyright) {
  if (copyright) {
    return "저작권법 제103조 제1항에 따라 위 저작물의 복제·전송을 중단해 주시고, 처리 결과를 회신해 주시기 바랍니다.";
  }
  if (platform.id === "google") {
    return "위 주소가 검색결과에 남아 신청인의 명예나 사생활 같은 권리를 침해하고 있습니다. 검색결과에서 빼거나 바뀐 내용으로 새로 고쳐 주시고, 처리 결과를 회신해 주시기 바랍니다.";
  }
  return "위 게시물은 3번에 적은 내용으로 신청인의 권리를 침해하고 있습니다. 관련 법령과 귀사 운영정책에 따라 삭제나 임시조치(게시중단) 등 필요한 조치를 요청드리며, 처리 결과를 회신해 주시기 바랍니다.";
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
  const kstStr = formatKstIso(now);
  const dateStr = kstStr.slice(0, 10);
  const copyright = isCopyrightIssue(violation);

  if (lang === "en") {
    const dmca = copyright && platform.supportsEn === true;
    const applicantEn = applicant.trim() || "[Your Name / Authorized Representative]";
    const nameEn = platform.nameEn || hostOf(url.trim()) || "your service";
    const urlEn = url.trim() || "[Paste the exact URL of the content]";
    const titleEn = title.trim() || "(no page title)";
    const violationEn = VIOLATION_EN[violation] || violation;
    const excerptEn =
      excerpt.trim() || "[Describe the exact text, photo or video segment (timestamps) that infringes your rights]";
    const basisEn = dmca
      ? "17 U.S.C. § 512(c)(3) (DMCA notice)"
      : copyright
        ? "Copyright Act (Republic of Korea), Article 103"
        : platform.legalBasisEn || "Your published content policies";
    return `Subject: Formal Takedown / Abuse Notice — ${nameEn} (${dateStr})

To: ${platform.recipientEn || "Trust & Safety / Abuse Team"}${dmca ? " / DMCA Designated Agent" : ""}
Date: ${dateStr} (Page checked at ${kstStr})

Dear Compliance Team,

I am writing as the ${copyright ? "copyright owner" : "affected party"} / authorized representative (${applicantEn}) to request prompt review and removal or disabling of access to the content identified below.

1. Target URL & Page Title
- URL: ${urlEn}
- Page Title: ${titleEn}

2. Legal & Policy Basis
- Issue Category: ${violationEn}
- Reference: ${basisEn}

3. Specific Infringing Content / Excerpt
${excerptEn}${copyright ? "\nOriginal work: [Describe your original work and its URL, if any]" : ""}

4. Good-Faith Statement
${statementEn({ copyright, dmca })}

5. Requested Action
Please remove or disable access to the identified URL and confirm the outcome by email. If your organization acts only as a registrar or CDN, please forward this notice to the underlying hosting provider.

Sincerely,
${applicantEn}
Email: [Your Email Address]${dmca ? "\nAddress: [Your Postal Address]\nTelephone: [Your Telephone Number]" : ""}
Signature: [Your Physical or Electronic Signature]`;
  }

  const applicantKo = applicant.trim() || "[신청인 성명 또는 법인명]";
  return `[${platform.name} ${copyright ? "저작물 복제·전송 중단 요청서" : "권리침해 게시중단·삭제 요청서"}]

수신: ${platform.recipientKo}
작성일: ${dateStr} (게시물 확인 시각: ${kstStr})
신청인: ${applicantKo}

1. 대상 게시물 정보
- URL: ${url.trim() || "[문제 게시물 URL을 입력하세요]"}
- 확인된 제목: ${title.trim() || "(제목 미기재)"}

2. 침해 유형 및 법적·약관 근거
- 침해 유형: ${violation}
- 근거 규정: ${copyright ? "저작권법 제103조(복제·전송의 중단)" : platform.legalBasis}

3. 권리침해 내용 및 특정 구간
${excerpt.trim() || "[권리를 침해하는 구체적 문구·사진·영상 구간(타임스탬프)을 입력하세요]"}${copyright ? "\n- 원본 저작물: [원본의 주소나 만든 날짜, 내가 권리자임을 보여 주는 자료를 적으세요]" : ""}

4. 요청 사항
${requestKo(platform, copyright)}

5. 함께 내는 자료
[함께 내는 화면 캡처와 증빙 자료의 이름을 적으세요]

신청인: ${applicantKo}
---
* 어바웃어스 무료 도구(https://www.aboutusforyou.com/무료-삭제-도구)로 내 브라우저에서 만든 초안입니다. 보내기 전에 이 줄은 지워도 됩니다.`;
}

// 날짜는 한국 시각으로 센다. 컴퓨터의 시간대가 달라도 같은 날짜가 나온다.
function kstDay(date) {
  return new Date(`${formatKstIso(date).slice(0, 10)}T00:00:00Z`);
}

function addDays(day, days) {
  const next = new Date(day.getTime());
  next.setUTCDate(next.getUTCDate() + days);
  return next;
}

// 토요일과 일요일만 뺀다. 미국 공휴일은 빼지 않는다(일정 설명에 그렇게 적는다).
function addBusinessDays(day, days) {
  const next = new Date(day.getTime());
  let left = days;
  while (left > 0) {
    next.setUTCDate(next.getUTCDate() + 1);
    const d = next.getUTCDay();
    if (d !== 0 && d !== 6) left -= 1;
  }
  return next;
}

function fmtIcsDate(d) {
  return d.toISOString().slice(0, 10).replace(/-/g, "");
}

// 일정 파일 규격(RFC 5545)에서 글자 값의 역슬래시, 쉼표, 쌍반점은 앞에 역슬래시를 붙이고 줄바꿈은 \n 으로 적는다.
function icsText(value) {
  return value.replace(/[\\,;]/g, "\\$&").replace(/\r?\n/g, "\\n");
}

/**
 * 어떤 일정을 만들지 고른다.
 * 임시조치 30일은 명예훼손, 사생활 침해 같은 권리침해 글에만 해당한다. 저작권 신고는 재게시 일정이 따로 있다.
 * 유튜브의 10영업일은 저작권 신고에 반론 통지가 왔을 때만 센다.
 */
export function calendarKindFor(platform, violation = "") {
  if (isCopyrightIssue(violation)) return platform.calendarKind === "yt10" ? "yt10" : "recheck";
  return platform.calendarKind === "kr30" ? "kr30" : "recheck";
}

export function buildCalendarIcs({ platform, violation = "", url = "", now = new Date() }) {
  const stamp = now.toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
  const target = `대상 주소: ${(url || "").trim().replace(/\r?\n/g, " ") || "(적지 않음)"}`;
  const start = kstDay(now);
  const today = start.toISOString().slice(0, 10);
  const kind = calendarKindFor(platform, violation);

  const EVENTS = {
    kr30: {
      note: `${today}부터 센 날짜입니다. 글이 가려진 날이 다르면 그날부터 다시 세세요.`,
      list: [
        [addDays(start, 23), "임시조치 23일째(D-7) 확인", "글쓴이가 다시 올려 달라고 요청했는지 확인하세요."],
        [addDays(start, 27), "임시조치 27일째(D-3) 확인", "글이 아직 가려져 있는지, 검색 결과에 옛 제목이 남았는지 확인하세요."],
        [addDays(start, 30), "임시조치 30일째 확인", "30일 뒤 처리는 서비스마다 다릅니다. 글이 다시 보이는지 확인하세요. https://www.aboutusforyou.com/archive/임시조치-제도와-30일"],
      ],
    },
    yt10: {
      note: `${today}부터 센 날짜입니다. 반론 통지를 받은 날이 다르면 그날부터 다시 세세요. 미국 공휴일은 빼지 않았습니다.`,
      list: [
        [addBusinessDays(start, 7), "저작권 반론 7영업일째 확인", "법적 조치를 했다는 증빙을 유튜브에 낼지 정하세요."],
        [addBusinessDays(start, 10), "저작권 반론 10영업일째 확인", "이때까지 법적 조치 증빙을 내지 않으면 지워진 영상이 복원될 수 있습니다."],
      ],
    },
    recheck: {
      note: `${today}부터 센 날짜입니다. 처리 기한은 곳마다 다릅니다.`,
      list: [
        [addDays(start, 7), "신고 답변 확인(7일째)", "메일과 신고 내역에 답이 왔는지 확인하세요."],
        [addDays(start, 30), "원문과 검색 결과 다시 확인(30일째)", "글이 남아 있는지, 검색 결과에 옛 제목이나 미리보기가 남았는지 확인하세요."],
      ],
    },
  };

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//AboutUs Korea//Takedown Helper//KO",
    "CALSCALE:GREGORIAN",
  ];
  EVENTS[kind].list.forEach(([date, summary, todo], i) => {
    lines.push(
      "BEGIN:VEVENT",
      `UID:ext-${kind}-${i + 1}-${stamp}@aboutusforyou.com`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${fmtIcsDate(date)}`,
      `DTEND;VALUE=DATE:${fmtIcsDate(addDays(date, 1))}`,
      `SUMMARY:${icsText(`[어바웃어스] ${platform.name} ${summary}`)}`,
      `DESCRIPTION:${icsText(`${target}\n${todo}\n${EVENTS[kind].note}`)}`,
      "END:VEVENT",
    );
  });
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
  // 네임서버로는 어느 회사의 이름 서버를 쓰는지만 알 수 있다. 서버가 어디 있는지는 단정하지 않는다.
  const cdnHint = nameservers.some((ns) => ns.includes("cloudflare"))
    ? "Cloudflare 네임서버를 씁니다. 신고는 abuse.cloudflare.com 양식으로 받고, 글이 올라간 서버 업체는 따로 있을 수 있습니다."
    : nameservers.some((ns) => ns.includes("awsdns"))
      ? "Amazon Route 53 네임서버를 씁니다. 글이 올라간 서버도 AWS인지는 이것만으로 알 수 없습니다."
      : nameservers.some((ns) => ns.includes("googledomains") || ns.includes("ns-cloud"))
        ? "Google 네임서버를 씁니다. 글이 올라간 서버도 Google인지는 이것만으로 알 수 없습니다."
        : "네임서버만으로는 CDN이나 호스팅 업체를 알 수 없습니다.";

  return {
    domain,
    registrar: registrar || "비공개 또는 조회 불가",
    abuseEmails: abuseEmails.slice(0, 4),
    nameservers: nameservers.slice(0, 4),
    cdnHint,
    statuses: Array.isArray(rdapJson?.status) ? rdapJson.status.slice(0, 4) : [],
  };
}
