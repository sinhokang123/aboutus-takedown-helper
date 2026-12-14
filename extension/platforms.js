/**
 * 대한민국·해외 주요 플랫폼 공식 권리침해·삭제 신고 창구 매처.
 * 정본 출처: 어바웃어스(https://www.aboutusforyou.com/삭제-창구-디렉터리) 44개 플랫폼 공식 데이터셋.
 */

export const PLATFORMS = [
  {
    id: "dcinside",
    name: "디시인사이드",
    category: "국내 커뮤니티",
    hosts: ["dcinside.com"],
    portalLabel: "디시인사이드 공식 신고게시판",
    portalUrl: "https://gall.dcinside.com/singo/?id=singo",
    guideUrl: "https://www.aboutusforyou.com/%EB%94%94%EC%8B%9C%EC%9D%B8%EC%82%AC%EC%9D%B4%EB%93%9C-%EA%B2%8C%EC%8B%9C%EA%B8%80-%EC%82%AD%EC%A0%9C",
    recipientKo: "주식회사 디시인사이드 게시물 신고 담당자 귀하",
    legalBasis: "정보통신망법 제44조의2(임시조치) · 제44조의12 및 디시인사이드 게시물 신고 안내",
    calendarKind: "kr30",
    loginRule: "개인정보침해·자기게시물 접근배제는 비회원 가능 / 불법·허위조작정보·욕설은 고정닉 필요",
    checklist: [
      "게시물 공유 메뉴에서 복사한 정확한 URL (1신고 = 1URL)",
      "신분증 사본 제출 시 주민등록번호 뒷자리·주소 마스킹 필수",
      "첨부 파일 최대 500KB · 5개 제한 준수",
    ],
  },
  {
    id: "naver",
    name: "네이버 (카페·블로그·지식iN·플레이스)",
    category: "국내 포털",
    hosts: ["naver.com", "naver.me"],
    portalLabel: "네이버 권리보호센터 게시중단 요청",
    portalUrl: "https://help.naver.com/service/30041/contents/22778?lang=ko",
    guideUrl: "https://www.aboutusforyou.com/archive/%EB%84%A4%EC%9D%B4%EB%B2%84-%EA%B2%8C%EC%8B%9C%EC%A4%91%EB%8B%A8-%EC%9A%94%EC%B2%AD",
    recipientKo: "네이버 주식회사 권리보호센터 담당자 귀하",
    legalBasis: "정보통신망법 제44조의2(임시조치 30일) 및 네이버 게시중단 요청 서비스 운영원칙",
    calendarKind: "kr30",
    loginRule: "네이버 로그인 + 본인인증(개인) 또는 사업자등록증·위임장(법인)",
    checklist: [
      "침해 게시물 정확한 URL 및 권리침해 문구 특정",
      "본인 확인(휴대폰/아이핀) 또는 마스킹된 신분증",
      "임시조치 30일 만료일·게시자 재게시 이의신청 여부 점검",
    ],
  },
  {
    id: "kakao-daum",
    name: "카카오·다음·티스토리",
    category: "국내 포털",
    hosts: ["daum.net", "kakao.com", "tistory.com", "brunch.co.kr"],
    portalLabel: "카카오 권리침해 신고센터",
    portalUrl: "https://cs.kakao.com/helps?service=55&locale=ko",
    guideUrl: "https://www.aboutusforyou.com/archive/%EC%B9%B4%EC%B9%B4%EC%98%A4-%EB%8B%A4%EC%9D%8C-%EA%B6%8C%EB%A6%AC%EC%B9%A8%ED%95%B4-%EC%8B%A0%EA%B3%A0",
    recipientKo: "주식회사 카카오 권리침해 신고 담당자 귀하",
    legalBasis: "정보통신망법 제44조의2 및 카카오 권리침해 신고 운영정책",
    calendarKind: "kr30",
    loginRule: "카카오 고객센터 권리침해 온라인 접수 · 본인확인 서류 필요",
    checklist: [
      "다음 카페·티스토리·브런치 개별 게시물 URL",
      "명예훼손·사생활·초상권 소명서 및 본인 확인 서류(마스킹)",
      "탈퇴 후 남은 내 글은 자기게시물 접근배제 절차 사용",
    ],
  },
  {
    id: "youtube",
    name: "유튜브 (YouTube)",
    category: "글로벌 영상",
    hosts: ["youtube.com", "youtu.be"],
    portalLabel: "YouTube 개인정보 침해 신고 양식",
    portalUrl: "https://support.google.com/youtube/answer/7671399?hl=ko",
    guideUrl: "https://www.aboutusforyou.com/%EC%9C%A0%ED%8A%9C%EB%B8%8C-%EC%98%81%EC%83%81-%EC%82%AD%EC%A0%9C",
    recipientKo: "YouTube 개인정보·법무 검토팀 귀하",
    recipientEn: "YouTube Legal / Privacy & Copyright Team",
    legalBasis: "YouTube 개인정보·명예훼손 가이드라인 및 17 U.S.C. § 512 (DMCA)",
    calendarKind: "yt10",
    supportsEn: true,
    loginRule: "Google 계정 로그인 · 개인정보 침해는 당사자 본인 원칙",
    checklist: [
      "정확한 영상·쇼츠 URL 및 침해 구간 타임스탬프(동영상 전체 지정 금지)",
      "고유 식별 요소 설명(얼굴·목소리·상호 등)",
      "저작권 신고 시 업로더 반론(미국 10영업일) 일정 관리",
    ],
  },
  {
    id: "instagram",
    name: "인스타그램 (Instagram)",
    category: "글로벌 SNS",
    hosts: ["instagram.com"],
    portalLabel: "Instagram 저작권·개인정보 공식 신고 양식",
    portalUrl: "https://help.instagram.com/contact/552695131608132",
    guideUrl: "https://www.aboutusforyou.com/archive/%EC%9D%B8%EC%8A%A4%ED%83%80%EA%B7%B8%EB%9E%A8-%EC%A0%80%EC%9E%91%EA%B6%8C-%EA%B0%9C%EC%9D%B8%EC%A0%95%EB%B3%B4-%EC%B9%A8%ED%95%B4-%EC%8B%A0%EA%B3%A0",
    recipientKo: "Meta Platforms, Inc. Instagram 권리침해 대응팀 귀하",
    recipientEn: "Meta Platforms, Inc. Instagram IP & Privacy Operations",
    legalBasis: "Meta 지식재산권·개인정보·사칭 정책 및 정보통신망법",
    calendarKind: "kr30",
    supportsEn: true,
    loginRule: "공식 웹 양식은 인스타 계정 없이도 접수 가능 (저작권 신고 시 신고자 정보 전달 주의)",
    checklist: [
      "게시물·릴스 고유 URL 및 문제 계정 @핸들",
      "원본 저작물 보유 증빙 또는 신원 확인 자료",
      "인앱 신고 반려 시 전용 웹 양식으로 재접수",
    ],
  },
  {
    id: "twitter-x",
    name: "트위터 (X)",
    category: "글로벌 SNS",
    hosts: ["x.com", "twitter.com"],
    portalLabel: "X 고객센터 비공개 정보·안전 신고",
    portalUrl: "https://help.x.com/ko/forms/safety-and-sensitive-content/private-information",
    guideUrl: "https://www.aboutusforyou.com/archive/%ED%8A%B8%EC%9C%84%ED%84%B0-X-%EA%B2%8C%EC%8B%9C%EB%AC%BC-%EC%8B%A0%EA%B3%A0-%EC%A0%88%EC%B0%A8",
    recipientKo: "X Corp. 안전·권리침해 검토팀 귀하",
    recipientEn: "X Corp. Trust & Safety / Privacy Compliance Team",
    legalBasis: "X 비공개 정보·사칭 보호 정책 및 17 U.S.C. § 512 (DMCA)",
    calendarKind: "kr30",
    supportsEn: true,
    loginRule: "일반 신고는 익명 유지 / 박제·신상은 전용 웹 양식 사용",
    checklist: [
      "트윗 고유 URL (x.com/user/status/ID)",
      "신상 노출·동의 없는 사진 화면 캡처 및 발견 시각",
      "미처리 시 방미통심위·경찰 ECRM·구글 검색 제외 병행",
    ],
  },
  {
    id: "tiktok",
    name: "틱톡 (TikTok)",
    category: "글로벌 영상",
    hosts: ["tiktok.com"],
    portalLabel: "TikTok 저작권 신고 공식 웹 양식",
    portalUrl: "https://www.tiktok.com/legal/report/Copyright",
    guideUrl: "https://www.aboutusforyou.com/archive/%ED%8B%B1%ED%86%A1-%EC%A0%80%EC%9E%91%EA%B6%8C-%EC%8B%A0%EA%B3%A0",
    recipientKo: "TikTok 지식재산권·안전 검토팀 귀하",
    recipientEn: "TikTok Intellectual Property / DMCA Designated Agent",
    legalBasis: "TikTok 지식재산권·사칭·개인정보 정책 및 DMCA",
    calendarKind: "yt10",
    supportsEn: true,
    loginRule: "웹 양식 이메일 인증 후 상세 입력 가능 (권리자·승인 대리인)",
    checklist: [
      "침해 틱톡 영상 고유 URL 및 원본 저작물 URL",
      "인증 가능한 이메일 주소(이의제기 시 전달될 수 있음)",
      "사칭·개인정보는 전용 웹 양식(미국/기타 지역 구분) 사용",
    ],
  },
  {
    id: "namuwiki",
    name: "나무위키",
    category: "위키·백과",
    hosts: ["namu.wiki"],
    portalLabel: "나무위키 권리침해 임시조치 안내",
    portalUrl: "https://namu.wiki/w/%EB%82%98%EB%AC%B4%EC%9C%84%ED%82%A4:%EA%B6%8C%EB%A6%AC%EC%B9%A8%ED%95%B4%20%EB%8F%84%EC%9B%80%EB%A7%90",
    guideUrl: "https://www.aboutusforyou.com/archive/%EB%82%98%EB%AC%B4%EC%9C%84%ED%82%A4-%EB%AC%B8%EC%84%9C-%EC%82%AD%EC%A0%9C-%EC%9A%94%EC%B2%AD",
    recipientKo: "umanle S.R.L. 나무위키 권리침해 임시조치 담당자 귀하",
    legalBasis: "나무위키 권리침해 임시조치 규정 및 정보통신망법 제44조의2 준용",
    calendarKind: "kr30",
    loginRule: "본인 또는 공식 대리인 제출 · 투명성 보고서 공개 주의",
    checklist: [
      "대상 문서 URL 및 침해 문단·리비전(역사) 특정",
      "본인 확인 서류(주민번호 뒷자리 마스킹) / 법인 위임장",
      "임시조치 시 투명성 보고서 등재 역효과 사전 점검",
    ],
  },
  {
    id: "google",
    name: "구글 검색 · 구글 지도",
    category: "검색엔진·리뷰",
    hosts: ["google.com", "google.co.kr"],
    portalLabel: "Google 오래된 콘텐츠 새로고침 도구",
    portalUrl: "https://search.google.com/search-console/remove-outdated-content",
    guideUrl: "https://www.aboutusforyou.com/archive/%EA%B5%AC%EA%B8%80-%EC%98%A4%EB%9E%98%EB%90%9C-%EC%BD%98%ED%85%90%EC%B8%A0-%EC%82%AD%EC%A0%9C-%EB%8F%84%EA%B5%AC",
    recipientKo: "Google LLC 검색결과 삭제 검토팀 귀하",
    recipientEn: "Google LLC Search Legal & Privacy Removal Team",
    legalBasis: "Google 오래된 콘텐츠 새로고침 · 개인정보(PII) · 법적 사유 삭제 정책",
    calendarKind: "kr30",
    supportsEn: true,
    loginRule: "Google 계정 로그인 필수 (원문 404/변경 시 오래된 콘텐츠 도구, 원문 생존 시 개인정보·법적 양식)",
    checklist: [
      "검색결과에 노출되는 정확한 페이지 URL 및 스니펫 캡처",
      "원본 페이지 실제 삭제(404) 또는 문구 수정 여부 선확인",
      "구글 지도 악성 리뷰는 비즈니스 프로필 리뷰 관리 도구 사용",
    ],
  },
  {
    id: "jobplanet-blind",
    name: "잡플래닛 · 블라인드 · 기업리뷰",
    category: "채용·기업리뷰",
    hosts: ["jobplanet.co.kr", "teamblind.com", "saramin.co.kr", "jobkorea.co.kr", "catch.co.kr"],
    portalLabel: "기업리뷰 권리침해 신고 가이드",
    portalUrl: "https://www.aboutusforyou.com/archive/%EC%9E%A1%ED%94%8C%EB%9E%98%EB%8B%9B-%EB%A6%AC%EB%B7%B0-%EC%82%AD%EC%A0%9C-%EC%9A%94%EC%B2%AD",
    guideUrl: "https://www.aboutusforyou.com/%EB%A6%AC%EB%B7%B0-%EC%A0%95%EC%A0%95",
    recipientKo: "플랫폼 권리침해·명예훼손 게시중단 담당자 귀하",
    legalBasis: "정보통신망법 제44조의2(허위사실 명예훼손·영업방해) 및 플랫폼 리뷰 운영원칙",
    calendarKind: "kr30",
    loginRule: "법인(사업자등록증·위임장) 또는 당사자 본인 소명 접수",
    checklist: [
      "사업자등록증 사본 및 담당자 재직·위임 증빙",
      "단순 불만이 아닌 객관적 허위 문장별 반박 자료",
      "임시조치 30일 경과 및 게시자 이의제기 여부 추적",
    ],
  },
  {
    id: "community-kr",
    name: "국내 커뮤니티 (에브리타임·에펨·더쿠·네이트판·클리앙)",
    category: "국내 커뮤니티",
    hosts: ["everytime.kr", "fmkorea.com", "theqoo.net", "pann.nate.com", "clien.net", "bobaedream.co.kr", "ruliweb.com", "ppomppu.co.kr"],
    portalLabel: "44개 국내외 공식 삭제 창구 디렉터리 열기",
    portalUrl: "https://www.aboutusforyou.com/%EC%82%AD%EC%A0%9C-%EC%B0%BD%EA%B5%AC-%EB%94%94%EB%A0%89%ED%84%B0%EB%A6%AC",
    guideUrl: "https://www.aboutusforyou.com/%EB%AA%85%EC%98%88%ED%9B%BC%EC%86%90-%EA%B2%8C%EC%8B%9C%EB%AC%BC-%EC%82%AD%EC%A0%9C",
    recipientKo: "커뮤니티 권리침해 신고센터 담당자 귀하",
    legalBasis: "정보통신망법 제44조의2(임시조치 30일) 및 커뮤니티 게시물 관리 정책",
    calendarKind: "kr30",
    loginRule: "커뮤니티별 권리침해 이메일 또는 전용 신고센터 접수",
    checklist: [
      "게시글 고유 URL · 작성일시 · 작성자 표시 캡처",
      "본인 확인 서류(주민번호 뒷자리·주소 가림)",
      "권리침해 문구 특정 소명서 첨부",
    ],
  },
  {
    id: "delivery-kr",
    name: "배달앱 (쿠팡이츠·배민·요기요)",
    category: "매장·배달 리뷰",
    hosts: ["baemin.com", "coupangeats.com", "yogiyo.co.kr"],
    portalLabel: "배달앱 리뷰 게시중단 비교 가이드",
    portalUrl: "https://www.aboutusforyou.com/archive/%EB%B0%B0%EB%8B%AC%EC%95%B1-%EB%A6%AC%EB%B7%B0-%EA%B2%8C%EC%8B%9C%EC%A4%91%EB%8B%A8-%EC%9A%94%EC%B2%AD",
    guideUrl: "https://www.aboutusforyou.com/archive/%EB%B0%B0%EB%8B%AC%EC%95%B1-%EB%A6%AC%EB%B7%B0-%EA%B2%8C%EC%8B%9C%EC%A4%91%EB%8B%A8-%EC%9A%94%EC%B2%AD",
    recipientKo: "배달 플랫폼 리뷰 권리침해·게시중단 담당자 귀하",
    legalBasis: "정보통신망법 제44조의2(임시조치 30일) 및 배달앱 리뷰 운영정책",
    calendarKind: "kr30",
    loginRule: "입점 사업자(사장님 포털) 로그인 접수",
    checklist: [
      "사업자등록증 · 주문번호 · 리뷰 전체 화면 캡처",
      "객관적 허위 사실·욕설·인신공격 문장 특정(별점 불만 제외)",
      "임시 게시중단 30일 만료 알림(.ics) 저장",
    ],
  },
  {
    id: "wayback",
    name: "웨이백머신 (Internet Archive)",
    category: "아카이브",
    hosts: ["archive.org"],
    portalLabel: "웨이백머신 삭제 요청 가이드",
    portalUrl: "https://www.aboutusforyou.com/archive/%EC%9B%A8%EC%9D%B4%EB%B0%B1%EB%A8%B8%EC%8B%A0-%EC%9D%B8%ED%84%B0%EB%84%B7-%EC%95%84%EC%B9%B4%EC%9D%B4%EB%B8%8C-%EC%82%AD%EC%A0%9C-%EC%9A%94%EC%B2%AD",
    guideUrl: "https://www.aboutusforyou.com/archive/%EC%9B%A8%EC%9D%B4%EB%B0%B1%EB%A8%B8%EC%8B%A0-%EC%9D%B8%ED%84%B0%EB%84%B7-%EC%95%84%EC%B9%B4%EC%9D%B4%EB%B8%8C-%EC%82%AD%EC%A0%9C-%EC%9A%94%EC%B2%AD",
    recipientKo: "Internet Archive (Wayback Machine) 삭제 담당자 귀하",
    recipientEn: "Internet Archive Wayback Machine Removal Team (info@archive.org)",
    legalBasis: "Internet Archive Exclusion Policy & 17 U.S.C. § 512 (DMCA)",
    calendarKind: "kr30",
    supportsEn: true,
    loginRule: "영문 이메일 공식 요청(info@archive.org) — 스냅샷 타임스탬프 URL 기재",
    checklist: [
      "정확한 web.archive.org 스냅샷 URL 및 원본 도메인",
      "개인정보·저작권·사이트 소유권 증빙",
      "삭제 후 구글 검색 캐시 새로고침 병행",
    ],
  },
];

export const FALLBACK_OVERSEAS_PLATFORM = {
  id: "overseas-generic",
  name: "해외 웹사이트 · 일반 웹사이트",
  category: "해외·기타 웹",
  hosts: [],
  portalLabel: "어바웃어스 44개 공식 창구 디렉터리 열기",
  portalUrl: "https://www.aboutusforyou.com/%EC%82%AD%EC%A0%9C-%EC%B0%BD%EA%B5%AC-%EB%94%94%EB%A0%89%ED%84%B0%EB%A6%AC",
  guideUrl: "https://www.aboutusforyou.com/archive/%ED%95%B4%EC%99%B8-%EC%82%AC%EC%9D%B4%ED%8A%B8-%EA%B2%8C%EC%8B%9C%EB%AC%BC-%EC%82%AD%EC%A0%9C-%EC%9A%94%EC%B2%AD",
  recipientKo: "웹사이트 운영자 · 도메인 등록기관 · 호스팅 Abuse 담당자 귀하",
  recipientEn: "Site Operator / Domain Registrar / Hosting Abuse & DMCA Agent",
  legalBasis: "17 U.S.C. § 512(c)(3) (DMCA) · Hosting Provider Acceptable Use Policy · 정보통신망법",
  calendarKind: "kr30",
  supportsEn: true,
  loginRule: "RDAP 조회로 등록기관·호스팅·CDN(Cloudflare 등) Abuse 메일 확인 후 영문 발송",
  checklist: [
    "아래 'RDAP 조회'로 도메인 등록기관·네임서버·Abuse 이메일 확보",
    "침해 URL·발견 시각·SHA-256 증거 채증 파일 보관",
    "원본 무응답 시 Google 개인정보·법적 검색결과 삭제 병행 검토",
  ],
};

export function extractHostname(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    if (!/^https?:$/.test(parsed.protocol)) return "";
    return parsed.hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    return "";
  }
}

export function extractRegistrableDomain(hostname) {
  if (!hostname) return "";
  const parts = hostname.split(".").filter(Boolean);
  if (parts.length <= 2) return hostname;
  const twoPartTlds = new Set(["co.kr", "or.kr", "go.kr", "ac.kr", "ne.kr", "re.kr", "co.uk", "co.jp", "com.au"]);
  const lastTwo = parts.slice(-2).join(".");
  if (twoPartTlds.has(lastTwo) && parts.length >= 3) {
    return parts.slice(-3).join(".");
  }
  return lastTwo;
}

export function matchPlatformByUrl(rawUrl) {
  const host = extractHostname(rawUrl);
  if (!host) return FALLBACK_OVERSEAS_PLATFORM;
  for (const p of PLATFORMS) {
    if (p.hosts.some((h) => host === h || host.endsWith(`.${h}`))) {
      return p;
    }
  }
  return FALLBACK_OVERSEAS_PLATFORM;
}
