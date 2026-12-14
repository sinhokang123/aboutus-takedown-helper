#!/usr/bin/env python3
"""
Generate Chrome Web Store production assets for AboutUs Takedown & Evidence Helper:
- extension/icons/icon16.png, icon32.png, icon48.png, icon128.png
- store/promo-small-440x280.png
- store/screenshot-1-detect-1280x800.png
- store/screenshot-2-evidence-rdap-1280x800.png
- store/screenshot-3-letter-ics-1280x800.png
Uses crisp high-DPI supersampled Pillow rendering with system Korean fonts (AppleSDGothicNeo / AppleGothic).
"""
import os
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path("/Users/kagnsinho/.gemini/antigravity/scratch/aboutus-takedown-helper")
ICON_DIR = ROOT / "extension" / "icons"
STORE_DIR = ROOT / "store"
ICON_DIR.mkdir(parents=True, exist_ok=True)
STORE_DIR.mkdir(parents=True, exist_ok=True)

FONT_CANDIDATES_BOLD = [
    "/System/Library/Fonts/AppleSDGothicNeo.ttc",
    "/System/Library/Fonts/Supplemental/AppleGothic.ttf",
    "/Library/Fonts/NanumGothicBold.ttf",
]
FONT_CANDIDATES_REG = [
    "/System/Library/Fonts/AppleSDGothicNeo.ttc",
    "/System/Library/Fonts/Supplemental/AppleGothic.ttf",
]

def load_font(size: int, bold: bool = False):
    cands = FONT_CANDIDATES_BOLD if bold else FONT_CANDIDATES_REG
    for path in cands:
        if os.path.exists(path):
            try:
                # AppleSDGothicNeo.ttc index 6 or 7 is Bold/ExtraBold, index 0 is Regular
                idx = 6 if (bold and path.endswith(".ttc")) else 0
                return ImageFont.truetype(path, size=size, index=idx)
            except Exception:
                try:
                    return ImageFont.truetype(path, size=size)
                except Exception:
                    continue
    return ImageFont.load_default()


def draw_icon(size: int) -> Image.Image:
    # Supersample 4x for razor-sharp antialiasing
    S = max(size * 4, 256)
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    pad = int(S * 0.06)
    radius = int(S * 0.22)
    # Deep ink rounded square background
    d.rounded_rectangle([pad, pad, S - pad, S - pad], radius=radius, fill=(15, 23, 42, 255))
    # Subtle cobalt rim
    rim = max(2, int(S * 0.025))
    d.rounded_rectangle(
        [pad, pad, S - pad, S - pad],
        radius=radius,
        outline=(59, 130, 246, 255),
        width=rim,
    )

    # Shield silhouette in cobalt blue
    cx = S // 2
    top = int(S * 0.19)
    mid_y = int(S * 0.54)
    bot = int(S * 0.83)
    w = int(S * 0.30)
    shield = [
        (cx, top),
        (cx + w, top + int(S * 0.08)),
        (cx + int(w * 0.90), mid_y),
        (cx, bot),
        (cx - int(w * 0.90), mid_y),
        (cx - w, top + int(S * 0.08)),
    ]
    d.polygon(shield, fill=(29, 78, 216, 255))

    # Crisp white checkmark inside shield
    lw = max(4, int(S * 0.075))
    p1 = (cx - int(S * 0.13), int(S * 0.50))
    p2 = (cx - int(S * 0.03), int(S * 0.61))
    p3 = (cx + int(S * 0.15), int(S * 0.39))
    d.line([p1, p2, p3], fill=(255, 255, 255, 255), width=lw, joint="curve")

    return img.resize((size, size), Image.Resampling.LANCZOS)


def draw_promo_tile():
    W, H = 440, 280
    img = Image.new("RGB", (W, H), (15, 23, 42))
    d = ImageDraw.Draw(img)

    # Accent grid / top stripe
    d.rectangle([0, 0, W, 6], fill=(37, 99, 235))
    d.rounded_rectangle([24, 24, 152, 52], radius=14, fill=(30, 58, 138))
    d.text((38, 31), "FREE OPEN SOURCE", fill=(191, 219, 254), font=load_font(12, True))

    icon = draw_icon(64)
    img.paste(icon, (352, 22), icon)

    d.text((24, 72), "어바웃어스 삭제·채증 도우미", fill=(255, 255, 255), font=load_font(26, True))
    d.text((24, 110), "1클릭 SHA-256 증거 채증 · RDAP 호스팅 조회", fill=(147, 197, 253), font=load_font(15, True))
    d.text((24, 135), "44개 공식 신고 창구 · 삭제요청서/DMCA · 30일(.ics)", fill=(203, 213, 225), font=load_font(14, False))

    chips = ["서버 무저장 100% 로컬", "로그인 불필요", "MIT 오픈소스"]
    x = 24
    for ch in chips:
        tw = int(d.textlength(ch, font=load_font(12, True)))
        d.rounded_rectangle([x, 182, x + tw + 20, 210], radius=8, fill=(30, 41, 59), outline=(71, 85, 105), width=1)
        d.text((x + 10, 189), ch, fill=(226, 232, 240), font=load_font(12, True))
        x += tw + 28

    d.text((24, 238), "aboutusforyou.com · 디지털장의사 어바웃어스 공식 유틸리티", fill=(148, 163, 184), font=load_font(12, False))
    img.save(STORE_DIR / "promo-small-440x280.png")


def draw_screenshot(filename: str, step_badge: str, headline: str, subline: str, bullets: list[str], popup_tab: int, card_title: str, card_lines: list[tuple[str, str]], footer_chip: str):
    W, H = 1280, 800
    img = Image.new("RGB", (W, H), (241, 245, 249))
    d = ImageDraw.Draw(img)

    # Left dark editorial hero column
    d.rectangle([0, 0, 620, H], fill=(15, 23, 42))
    d.rectangle([0, 0, 620, 8], fill=(37, 99, 235))

    icon = draw_icon(56)
    img.paste(icon, (56, 56), icon)
    d.text((126, 62), "어바웃어스 공식 무료 확장프로그램", fill=(147, 197, 253), font=load_font(16, True))
    d.text((126, 86), "aboutusforyou.com · 100% 로컬 처리", fill=(148, 163, 184), font=load_font(14, False))

    badge_font = load_font(14, True)
    bw = int(d.textlength(step_badge, font=badge_font))
    d.rounded_rectangle([56, 152, 56 + bw + 36, 188], radius=18, fill=(29, 78, 216))
    d.text((74, 161), step_badge, fill=(255, 255, 255), font=badge_font)

    # Multi-line headline
    y = 216
    for line in headline.split("\n"):
        d.text((56, y), line, fill=(255, 255, 255), font=load_font(38, True))
        y += 52

    y += 14
    for line in subline.split("\n"):
        d.text((56, y), line, fill=(203, 213, 225), font=load_font(18, False))
        y += 28

    y += 28
    for b in bullets:
        d.rounded_rectangle([56, y, 560, y + 54], radius=10, fill=(30, 41, 59), outline=(51, 65, 85), width=1)
        d.ellipse([74, y + 20, 88, y + 34], fill=(59, 130, 246))
        d.text((102, y + 16), b, fill=(241, 245, 249), font=load_font(16, True))
        y += 66

    d.text((56, H - 56), "로그인 없음 · 개인정보 서버 미전송 · 결과·기간 임의 보장 없음(합법 절차 안내)", fill=(100, 116, 139), font=load_font(13, False))

    # Right side: Realistic Chrome Extension Popup mockup
    px, py, pw, ph = 696, 64, 512, 672
    # Shadow
    d.rounded_rectangle([px + 10, py + 14, px + pw + 10, py + ph + 14], radius=18, fill=(203, 213, 225))
    d.rounded_rectangle([px, py, px + pw, py + ph], radius=18, fill=(248, 250, 252), outline=(203, 213, 225), width=2)

    # Popup dark header
    d.rounded_rectangle([px, py, px + pw, py + 76], radius=18, fill=(15, 23, 42))
    d.rectangle([px, py + 54, px + pw, py + 76], fill=(15, 23, 42))
    sm_icon = draw_icon(34)
    img.paste(sm_icon, (px + 20, py + 21), sm_icon)
    d.text((px + 66, py + 18), "어바웃어스 삭제·채증 도우미", fill=(255, 255, 255), font=load_font(18, True))
    d.text((px + 66, py + 44), "100% 로컬 처리 · 로그인·서버 전송 없음", fill=(148, 163, 184), font=load_font(12, False))

    # Tabs bar
    tab_names = ["1. 창구·채증", "2. RDAP 호스팅", "3. 요청서·DMCA"]
    ty = py + 94
    d.rounded_rectangle([px + 20, ty, px + pw - 20, ty + 44], radius=10, fill=(226, 232, 240))
    tw = (pw - 52) // 3
    for idx, tname in enumerate(tab_names):
        tx = px + 26 + idx * tw
        if idx == popup_tab:
            d.rounded_rectangle([tx, ty + 5, tx + tw - 6, ty + 39], radius=8, fill=(255, 255, 255))
            d.text((tx + 16, ty + 13), tname, fill=(29, 78, 216), font=load_font(14, True))
        else:
            d.text((tx + 16, ty + 13), tname, fill=(71, 85, 105), font=load_font(14, True))

    # Inner card
    cy = ty + 62
    d.rounded_rectangle([px + 20, cy, px + pw - 20, py + ph - 96], radius=12, fill=(255, 255, 255), outline=(203, 213, 225), width=1)
    d.text((px + 38, cy + 18), card_title, fill=(15, 23, 42), font=load_font(18, True))
    d.line([(px + 38, cy + 50), (px + pw - 38, cy + 50)], fill=(226, 232, 240), width=1)

    ry = cy + 66
    for k, v in card_lines:
        d.text((px + 38, ry), k, fill=(100, 116, 139), font=load_font(13, True))
        ry += 22
        d.text((px + 38, ry), v, fill=(15, 23, 42), font=load_font(15, False))
        ry += 38

    # Primary CTA button inside popup
    by = py + ph - 76
    d.rounded_rectangle([px + 20, by, px + pw - 20, by + 50], radius=10, fill=(29, 78, 216))
    d.text((px + 42, by + 15), footer_chip, fill=(255, 255, 255), font=load_font(16, True))

    img.save(STORE_DIR / filename)


def main():
    for sz in (16, 32, 48, 128):
        draw_icon(sz).save(ICON_DIR / f"icon{sz}.png")
    draw_promo_tile()

    draw_screenshot(
        "screenshot-1-detect-1280x800.png",
        "FEATURE 01 · 자동 플랫폼 판독",
        "지금 보고 있는 문제 글,\n공식 신고 창구를 1클릭으로",
        "디시·네이버·유튜브·X·인스타·틱톡·나무위키·해외 사이트까지\n현재 탭 URL을 자동 판독해 정확한 신고 경로와 필수 서류를 안내합니다.",
        [
            "44개 국내·해외 플랫폼 공식 권리침해 창구 즉시 매칭",
            "유동·고정닉·비회원 접수 자격 및 반려 방지 체크리스트 제공",
            "원클릭 임시조치 30일 · 유튜브 10영업일 캘린더(.ics) 저장",
        ],
        popup_tab=0,
        card_title="현재 탭 자동 판독: 디시인사이드",
        card_lines=[
            ("감지된 URL", "https://gall.dcinside.com/board/view/?id=..."),
            ("접수 자격·요건", "개인정보·접근배제 비회원 가능 / 불법·욕설 고정닉"),
            ("필수 준비물 1", "공유 메뉴 복사 URL (1신고 = 1URL 규칙)"),
            ("필수 준비물 2", "신분증 주민번호 뒷자리·주소 마스킹 필수"),
            ("증거 채증 상태", "로컬 PNG 캡처 + SHA-256 영수증 즉시 생성"),
        ],
        footer_chip="디시인사이드 공식 신고게시판 열기 ↗",
    )

    draw_screenshot(
        "screenshot-2-evidence-rdap-1280x800.png",
        "FEATURE 02 · 채증 & RDAP 조회",
        "SHA-256 로컬 증거 채증과\n해외 서버(RDAP) 실시간 조회",
        "운영자 연락처가 없는 해외·미러 사이트도 ICANN RDAP 표준으로\n도메인 등록기관·CDN(Cloudflare)·Abuse 연락처를 바로 확인합니다.",
        [
            "현재 화면 PNG 캡처 + KST 시각 + SHA-256 해시 영수증(.json)",
            "입력 데이터·캡처 파일 100% 사용자 PC 로컬 저장(서버 미전송)",
            "ICANN RDAP로 등록기관·네임서버·Cloudflare CDN 즉시 판독",
        ],
        popup_tab=1,
        card_title="공개 ICANN RDAP 실시간 조회 결과",
        card_lines=[
            ("조회 도메인", "example-mirror-site.org"),
            ("도메인 등록기관 (Registrar)", "Namecheap, Inc. / Tucows Domains"),
            ("CDN · 인프라 판정", "Cloudflare CDN 경유 감지 (abuse.cloudflare.com)"),
            ("Abuse 연락 이메일", "abuse@registrar-example.com"),
            ("채증 SHA-256 영수증", "a84f9e2c1b... (로컬 JSON/PNG 저장 완료)"),
        ],
        footer_chip="도메인 RDAP 실시간 조회 다시 실행",
    )

    draw_screenshot(
        "screenshot-3-letter-ics-1280x800.png",
        "FEATURE 03 · 요청서 & 30일 일정",
        "국문 삭제요청서·영문 DMCA와\n임시조치 30일 알림(.ics) 완성",
        "현재 탭의 URL·제목·채증 시각이 자동 채워진 합법 삭제요청서와\n미국 DMCA(17 U.S.C. § 512) 초안을 1클릭으로 복사하세요.",
        [
            "정보통신망법 제44조의2 국문 소명서 자동 생성",
            "해외 호스팅·유튜브·X·틱톡용 영문 DMCA 초안 원클릭 전환",
            "임시조치 D-7(23일)·D-3(27일)·만료일(30일) .ics 캘린더 저장",
        ],
        popup_tab=2,
        card_title="자동 생성된 영문 DMCA / 국문 삭제요청서",
        card_lines=[
            ("적용 법령·약관", "정보통신망법 제44조의2 / 17 U.S.C. § 512(c)(3)"),
            ("자동 반영된 URL", "현재 활성 탭 주소 · 제목 · KST 채증 시각"),
            ("침해 유형 선택", "명예훼손 · 개인정보/초상권 · 저작권 · 사칭 · 리뷰"),
            ("캘린더 일정(.ics)", "D+23(D-7) · D+27(D-3) · D+30 만료 알림 생성"),
            ("저장 방식", "클립보드 원클릭 복사 또는 로컬 .txt/.ics 다운로드"),
        ],
        footer_chip="삭제요청서 초안 복사 · .ics 저장",
    )
    print("Generated all icons and Chrome Web Store screenshots cleanly.")

if __name__ == "__main__":
    main()
