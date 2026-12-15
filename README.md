# 어바웃어스 — 원클릭 삭제요청·증거채증 도우미 (Chrome Extension MV3)

> **100% 무료 · MIT 오픈소스 · 로그인 없음 · 로컬 채증 · 선택적 RDAP 조회**
> 공식 제작·공개: [디지털장의사 어바웃어스 (aboutusforyou.com)](https://www.aboutusforyou.com/)

디시인사이드·네이버·카카오/다음·유튜브·X(트위터)·인스타그램·틱톡·나무위키·잡플래닛·배달앱·해외 웹사이트를 보고 있는 **현재 탭에서 클릭 한 번으로** 공식 권리침해 신고 창구 확인, SHA-256 로컬 증거 채증, ICANN RDAP 해외 호스팅 조회, 국문 삭제요청서·영문 DMCA 초안 복사, 임시조치 30일(`.ics`) 캘린더 저장까지 실행하는 Chrome 확장프로그램입니다.

---

## 주요 기능 (5대 원클릭 유틸리티)
1. **현재 탭 플랫폼 자동 판독 & 공식 신고 창구 직결**
   - 디시·네이버·카카오·유튜브·X·인스타·틱톡·나무위키·잡플래닛·블라인드·국내 커뮤니티·배달앱·웨이백머신·해외 사이트 자동 분류
   - 접수 자격(비회원/고정닉/본인인증) 및 반려 방지 필수 체크리스트 즉시 안내
2. **1클릭 로컬 증거 채증 (PNG 캡처 + KST 시각 + SHA-256 해시 영수증 JSON)**
   - Web Crypto API(`crypto.subtle.digest("SHA-256")`)로 현재 화면 PNG와 채증 JSON의 무결성 해시를 생성해 **사용자 PC에만 로컬 저장**(어바웃어스 서버로 일체 전송하지 않음)
3. **1클릭 공개 ICANN RDAP 실시간 조회**
   - 운영자 연락처가 없는 해외 사이트·미러 사이트의 도메인 등록기관(Registrar), 네임서버, CDN(Cloudflare/AWS 등), Abuse 이메일을 `rdap.org` 공개 표준으로 즉시 조회
4. **국문 합법 삭제요청서 · 영문 DMCA(17 U.S.C. § 512) 초안 즉시 복사**
   - 현재 탭의 URL·페이지 제목·채증 시각이 자동 채워진 정보통신망법 제44조의2 국문 소명서 또는 미국 DMCA 영문 통지서 즉시 생성·복사·`.txt` 저장
5. **임시조치 30일 / 유튜브 10영업일 캘린더(`.ics`) 다운로드**
   - 국내 임시조치 D-7(23일차)·D-3(27일차)·만료일(30일차) 또는 유튜브 반론 7/10영업일 알림을 애플·구글·아웃룩 캘린더에 바로 등록

---

## 설치 방법
### 1) Chrome Web Store (심사 제출 패키지 포함)
- Chrome Web Store 심사 등록용 배포 아카이브: `dist/aboutus-takedown-helper-v1.0.1.zip`
- 스토어 등록 문안 및 권한 소명서: [`store/CHROME_WEB_STORE_LISTING.md`](./store/CHROME_WEB_STORE_LISTING.md)

### 2) 개발자 모드 로컬 즉시 설치 (30초)
1. 이 저장소를 내려받거나 [확장 프로그램 ZIP](./dist/aboutus-takedown-helper-v1.0.1.zip)을 받아 압축을 풉니다.
2. Chrome 주소창에 `chrome://extensions` 입력 → 우측 상단 **개발자 모드** 활성화.
3. **압축해제된 확장 프로그램을 로드합니다** 클릭 → 저장소의 `extension/` 폴더 또는 확장 프로그램 ZIP을 푼 폴더 선택.

---

## 보안·개인정보 보호 원칙
- **채증 파일과 요청서는 기기에서 처리합니다.** RDAP 조회 버튼을 누르면 현재 탭 또는 직접 입력한 URL에서 도메인 이름을 추출해 rdap.org로 보냅니다. URL 경로, 검색어, 화면 캡처, 요청서 내용은 전송하지 않습니다. ([`PRIVACY.md`](./PRIVACY.md))
- **최소 권한(MV3):** `activeTab`, `downloads`, `https://rdap.org/*`만 사용하며 백그라운드 추적이나 외부 원격 스크립트가 전혀 없습니다.
- **정직한 안내 원칙:** 실제 삭제·비노출 여부와 기간은 각 플랫폼과 법령의 심사에 따라 달라지며, 본 도구는 합법적인 직접 신청과 채증을 돕는 유틸리티로 결과를 미리 보장하지 않습니다.

---

## 함께 쓰는 어바웃어스 무료 웹 도구
- [무료 삭제 도구 8종 허브](https://www.aboutusforyou.com/%EB%AC%B4%EB%A3%8C-%EC%82%AD%EC%A0%9C-%EB%8F%84%EA%B5%AC)
- [국내·해외 44개 공식 삭제 창구 디렉터리](https://www.aboutusforyou.com/%EC%82%AD%EC%A0%9C-%EC%B0%BD%EA%B5%AC-%EB%94%94%EB%A0%89%ED%84%B0%EB%A6%AC)
- [실시간 URL·해외 호스팅 5건 동시 진단기](https://www.aboutusforyou.com/url-%EC%82%AD%EC%A0%9C-%EC%A7%84%EB%8B%A8%EA%B8%B0)
- [임시조치 30일 계산기 (.ics)](https://www.aboutusforyou.com/%EC%9E%84%EC%8B%9C%EC%A1%B0%EC%B9%98-30%EC%9D%BC-%EA%B3%84%EC%82%B0%EA%B8%B0)
- [디지털장의사 사기업체 12항목 감별기](https://www.aboutusforyou.com/%EB%94%94%EC%A7%80%ED%84%B8%EC%9E%A5%EC%9D%98%EC%82%AC-%EC%82%AC%EA%B8%B0-%EA%B0%90%EB%B3%84%EA%B8%B0)

**공식 사업자 정보:** 어바웃어스 (대표 강신영 · 사업자등록번호 311-11-53892 · 경기도 남양주시 다산동 6250 현대테라타워 DIMC B동 06-0036 · support@aboutusforyou.com)
