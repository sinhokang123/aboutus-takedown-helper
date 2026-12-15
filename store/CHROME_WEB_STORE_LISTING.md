# Chrome Web Store 등록 가이드 & 심사 제출 문안 (1-Click Copy & Paste)

## 1. 업로드 패키지 & 이미지 자산
- **확장프로그램 ZIP (Developer Dashboard → New Item 업로드):** `dist/aboutus-takedown-helper-v1.0.1.zip`
- **스토어 아이콘 (128x128):** `extension/icons/icon128.png`
- **스크린샷 (1280x800 PNG, 3장):**
  1. `store/screenshot-1-detect-1280x800.png`
  2. `store/screenshot-2-evidence-rdap-1280x800.png`
  3. `store/screenshot-3-letter-ics-1280x800.png`
- **Small Promo Tile (440x280 PNG):** `store/promo-small-440x280.png`
- **카테고리:** `Productivity` (생산성) 또는 `Privacy & Security` (개인정보 보호 및 보안)
- **공식 웹사이트 (Search Console 도메인 인증 연결 권장):** `https://www.aboutusforyou.com/`
- **확장프로그램 전용 안내 페이지:** `https://sinhokang123.github.io/aboutus-takedown-helper/`
- **개인정보 처리방침 URL:** `https://sinhokang123.github.io/aboutus-takedown-helper/privacy.html` (또는 `https://www.aboutusforyou.com/privacy`)

---

## 2. 스토어 등록 텍스트 (한국어 — Primary Locale `ko`)

### 이름 (45자 이하)
`어바웃어스 — 원클릭 삭제요청·증거채증 도우미`

### 요약 (132자 이하)
`디시·네이버·유튜브·X·인스타·해외 사이트에서 1클릭 SHA-256 증거 채증, RDAP 호스팅 조회, 합법 삭제요청서·DMCA 복사, 임시조치 30일(.ics) 저장을 돕는 무료 오픈소스 도구`

### 상세 설명
```text
온라인에 명예훼손·사생활 침해·개인정보 노출·무단 복제 게시물이 올라왔을 때, 복잡한 신고 창구를 찾아 헤매거나 증거를 놓치지 않도록 돕는 무료 오픈소스 유틸리티입니다.

■ 채증·요청서는 내 PC에서 처리하고, 도메인 조회는 선택할 수 있습니다
로그인 없이 화면 캡처, 채증 영수증, 삭제요청서 초안과 일정 파일을 기기에 저장합니다. RDAP 조회 버튼을 누르면 현재 탭 또는 직접 입력한 URL에서 도메인 이름을 추출해 rdap.org로 보냅니다. URL의 경로·검색어, 페이지 제목, 캡처 이미지, 요청서 내용은 조회 요청에 포함되지 않습니다.

■ 5가지 원클릭 핵심 기능
1. 현재 탭 플랫폼 자동 판독 & 공식 신고 창구 바로 열기
   - 디시인사이드, 네이버(카페·블로그·지식iN·플레이스), 카카오·다음·티스토리, 유튜브, 인스타그램, X(트위터), 틱톡, 나무위키, 잡플래닛·블라인드, 국내 커뮤니티, 배달앱, 웨이백머신, 해외 웹사이트 자동 매칭
   - 비회원/고정닉 접수 자격 및 반려 방지 체크리스트 안내

2. 1클릭 로컬 증거 채증 (PNG 캡처 + KST 시각 + SHA-256 해시 영수증)
   - 현재 보이는 화면을 PNG로 저장하고, Web Crypto API(SHA-256) 해시·URL·페이지 제목·UTC/KST 시각이 담긴 JSON 채증 영수증을 로컬로 즉시 내려받습니다.

3. 해외 사이트 도메인 등록기관·CDN 실시간 RDAP 조회
   - 운영자 연락처가 없는 해외 사이트도 공개 ICANN RDAP(rdap.org) 표준으로 등록기관(Registrar), 네임서버, Cloudflare 등 CDN 여부, Abuse 이메일을 바로 확인합니다.

4. 국문 합법 삭제요청서 · 영문 DMCA(17 U.S.C. § 512) 초안 자동 생성
   - 현재 탭 URL과 채증 시각이 자동 채워진 정보통신망법 제44조의2 국문 소명서 또는 미국 DMCA 영문 통지서를 1클릭 복사하거나 .txt로 저장합니다.

5. 임시조치 30일 · 유튜브 10영업일 캘린더(.ics) 저장
   - D-7(23일차)·D-3(27일차)·만료일(30일차) 점검 일정을 애플·구글·아웃룩 캘린더에 바로 등록할 수 있는 .ics 파일로 내려받습니다.

■ 정직한 이용 안내
실제 게시물 삭제·임시조치 가능 여부와 처리 기간은 각 플랫폼의 운영정책과 관련 법령 심사에 따라 달라지며, 본 확장프로그램은 결과를 미리 보장하지 않습니다.

■ 공식 제작·공개: 디지털장의사 어바웃어스
- 공식 웹사이트: https://www.aboutusforyou.com/
- 무료 삭제 도구 8종 (비용·견적 진단기 · SHA-256 증거 채증 패키저 포함): https://www.aboutusforyou.com/무료-삭제-도구
- 44개 공식 신고 창구 디렉터리: https://www.aboutusforyou.com/삭제-창구-디렉터리
- 2026 44개 플랫폼 삭제 데이터 보도팩 & 공개 OpenAPI 3.1: https://www.aboutusforyou.com/press-data-2026 · https://www.aboutusforyou.com/openapi.json
- 사업자 정보: 어바웃어스 (대표 강신영 · 사업자등록번호 311-11-53892 · support@aboutusforyou.com)
```

---

## 3. Chrome Web Store Privacy Practices (심사관 제출용 영문 소명)

### Single Purpose Description
`Helps users document the currently viewed webpage locally (timestamped screenshot and SHA-256 receipt), identify the matching official content-removal/abuse reporting portal, optionally look up public ICANN RDAP hosting/registrar details, generate a Korean or English DMCA takedown draft, and export a 30-day statutory reminder (.ics).`

### Permission Justifications
- **`activeTab`**: `Used strictly when the user clicks the extension icon to read the active tab's URL/title and, only upon explicit button click, capture the visible tab screenshot locally for evidence documentation.`
- **`downloads`**: `Used strictly upon explicit user button click to save locally generated evidence files (PNG screenshot, JSON SHA-256 receipt), takedown draft (.txt), or calendar reminder (.ics) directly to the user's computer.`
- **`https://rdap.org/*` (Host permission)**: `When the user clicks RDAP Lookup, the extension sends the domain extracted from the active tab URL or a URL entered by the user to rdap.org to retrieve public registration and nameserver information. The request excludes URL paths, query strings, page titles, screenshots and drafts.`
- **Remote Code**: `No — this extension does not execute any remote code. All JavaScript is bundled locally under strict MV3 CSP (script-src 'self').`
- **Data usage**: Disclose the user-requested domain lookup. The RDAP service and any registry it redirects to receive the queried domain and can see the connection IP address. Evidence files and drafts are processed locally. The extension includes no analytics or advertising trackers.
- **Data categories**: Personally identifiable information (optional applicant name), Web history (current URL, domain, title and time), Website content (visible screenshot and selected excerpt), and Location (connection IP for optional RDAP queries, no GPS or location tracking). The name, excerpt and screenshots stay on the device.
