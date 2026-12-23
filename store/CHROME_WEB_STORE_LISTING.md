# Chrome 웹 스토어에 올릴 때 쓰는 글과 권한 설명 (판 1.0.3)

## 1. 올릴 파일과 그림
- **확장 프로그램 ZIP (Developer Dashboard에 올릴 파일):** `dist/aboutus-takedown-helper-v1.0.3.zip`
- **스토어 아이콘 (128x128):** `extension/icons/icon128.png`
- **스크린샷 (1280x800 PNG, 3장):**
  1. `store/screenshot-1-detect-1280x800.png`
  2. `store/screenshot-2-evidence-rdap-1280x800.png`
  3. `store/screenshot-3-letter-ics-1280x800.png`
- **Small Promo Tile (440x280 PNG):** `store/promo-small-440x280.png`
- 그림의 오른쪽 창은 1.0.3 확장 창을 실제로 열어 찍은 화면입니다. 주소와 조회 결과는 예시 값입니다. 다시 만들 때는 [확장 저장소](https://github.com/sinhokang123/aboutus-takedown-helper)의 `scripts/store-images.mjs`를 씁니다.
- **카테고리:** `Productivity` (생산성) 또는 `Privacy & Security` (개인정보 보호 및 보안)
- **공식 웹사이트 (Search Console 도메인 인증 연결 권장):** `https://www.aboutusforyou.com/`
- **확장 프로그램 안내 페이지:** `https://sinhokang123.github.io/aboutus-takedown-helper/`
- **개인정보 처리방침 URL:** `https://sinhokang123.github.io/aboutus-takedown-helper/privacy.html` (홈페이지의 개인정보 처리방침에는 이 확장 이야기가 없으니 이 주소를 넣습니다)

---

## 2. 스토어에 넣을 글 (한국어, Primary Locale `ko`)

### 이름 (45자 이하)
`어바웃어스 — 원클릭 삭제요청·증거채증 도우미`

### 요약 (132자 이하)
`현재 페이지의 화면과 SHA-256 해시를 저장하고, 신고 창구를 찾아 삭제요청서 초안과 일정 파일을 만듭니다. 필요할 때만 도메인 등록 정보를 조회합니다.`

### 상세 설명
```text
온라인에 명예훼손, 사생활 침해, 개인정보 노출, 무단 복제 게시물이 올라왔을 때 쓰는 무료 오픈소스 도구입니다. 공식 신고 창구를 찾고, 보이는 화면을 남기고, 요청서 초안을 만듭니다.

■ 채증·요청서는 내 PC에서 처리하고, 도메인 조회는 선택할 수 있습니다
로그인 없이 화면 캡처, 채증 영수증, 삭제요청서 초안과 일정 파일을 기기에 저장합니다. RDAP 조회 버튼을 누르면 현재 탭 또는 직접 입력한 URL에서 도메인 이름을 추출해 rdap.org로 보냅니다. URL의 경로·검색어, 페이지 제목, 캡처 이미지, 요청서 내용은 조회 요청에 포함되지 않습니다.

■ 할 수 있는 일
1. 공식 신고 창구 찾기
   - 현재 탭의 주소를 분석해 해당 사이트의 공식 신고 창구를 안내합니다. 서비스 27곳을 알아봅니다.
   - 누가 신고할 수 있는지, 무엇을 준비할지 함께 보여 줍니다.

2. 화면과 기록 저장
   - 지금 보이는 화면을 PNG로 저장합니다. 주소, 페이지 제목, UTC와 한국 시각, SHA-256 값을 적은 JSON 파일도 내려받습니다.

3. 도메인 등록 정보 조회(선택)
   - 운영자 연락처가 없는 사이트의 도메인 등록기관, 네임서버, 공개된 신고 메일을 봅니다.

4. 삭제요청서와 영문 신고문 초안
   - 지금 보는 주소와 제목, 시각을 넣은 초안을 복사하거나 .txt로 저장합니다.
   - 미국 저작권법(DMCA) 문구는 해외 서비스에 저작권 침해를 신고할 때만 넣습니다.

5. 다시 확인할 날 저장(.ics)
   - 임시조치 30일, 유튜브 저작권 반론 10영업일, 또는 7일과 30일 뒤에 다시 볼 날을 캘린더 파일로 내려받습니다.
   - 30일이 지난 뒤 어떻게 되는지는 서비스마다 다릅니다.

■ 알아 둘 점
글이 지워지는지와 걸리는 기간은 각 서비스와 기관이 정합니다. 이 확장은 결과를 약속하지 않으며 법률 자문이 아닙니다.

■ 만든 곳: 디지털장의사 어바웃어스
어바웃어스는 게시물 삭제 요청을 돕는 유료 업체입니다. 이 확장은 무료입니다.
- 공식 웹사이트: https://www.aboutusforyou.com/
- 무료 웹 도구 7종: https://www.aboutusforyou.com/무료-삭제-도구
- 삭제·신고 공식 창구 44곳 찾기: https://www.aboutusforyou.com/삭제-창구-디렉터리
- 게시물 삭제·신고 창구 44곳 데이터: https://www.aboutusforyou.com/press-data-2026
- 공개 API 설명(인증 없이 조회): https://www.aboutusforyou.com/openapi.json
- 사업자 정보: 어바웃어스 (대표 강신영 · 사업자등록번호 311-11-53892 · intake@aboutusagency.com)
```

---

## 3. Chrome Web Store Privacy Practices (심사용 영문 설명)

### Single Purpose Description
`Helps users document the currently viewed webpage locally (timestamped screenshot and SHA-256 receipt), identify the matching official content-removal/abuse reporting portal, optionally look up public RDAP registrar and nameserver details, generate a Korean or English takedown request draft, and export follow-up reminders (.ics).`

### Permission Justifications
- **`activeTab`**: `Used strictly when the user clicks the extension icon to read the active tab's URL/title and, only upon explicit button click, capture the visible tab screenshot locally for evidence documentation.`
- **`downloads`**: `Used strictly upon explicit user button click to save locally generated evidence files (PNG screenshot, JSON SHA-256 receipt), takedown draft (.txt), or calendar reminder (.ics) directly to the user's computer.`
- **`https://rdap.org/*` (Host permission)**: `When the user clicks RDAP Lookup, the extension sends the domain extracted from the active tab URL or a URL entered by the user to rdap.org to retrieve public registration and nameserver information. The request excludes URL paths, query strings, page titles, screenshots and drafts.`
- **Remote Code**: `No — this extension does not execute any remote code. All JavaScript is bundled locally under strict MV3 CSP (script-src 'self').`
- **Data usage**: Disclose the user-requested domain lookup. The RDAP service and any registry it redirects to receive the queried domain and can see the connection IP address. Evidence files and drafts are processed locally. The extension includes no analytics or advertising trackers.
- **Data categories**: Personally identifiable information (optional applicant name), Web history (current URL, domain, title and time), Website content (visible screenshot and selected excerpt), and Location (connection IP for optional RDAP queries, no GPS or location tracking). The name, excerpt and screenshots stay on the device.
