import {
  extractHostname,
  extractRegistrableDomain,
  matchPlatformByUrl,
} from "./platforms.js";
import {
  buildCalendarIcs,
  buildTakedownDraft,
  formatKstIso,
  parseRdapSummary,
  sha256Hex,
} from "./templates.js";

const $ = (id) => document.getElementById(id);

const state = {
  url: "",
  title: "",
  capturedAt: new Date(),
  platform: matchPlatformByUrl(""),
};

function renderPlatform() {
  state.platform = matchPlatformByUrl(state.url);
  $("platform-badge").textContent = state.platform.category;
  $("platform-cat").textContent = state.platform.name;
  $("platform-name").textContent = state.platform.name;
  $("platform-login").textContent = state.platform.loginRule;
  $("captured-time").textContent = formatKstIso(state.capturedAt);

  const ul = $("platform-checklist");
  ul.replaceChildren();
  for (const item of state.platform.checklist) {
    const li = document.createElement("li");
    li.textContent = item;
    ul.appendChild(li);
  }

  $("btn-open-portal").textContent = `${state.platform.portalLabel} ↗`;
  $("btn-download-ics").textContent =
    state.platform.calendarKind === "yt10"
      ? "반론 10영업일 일정(.ics) 저장"
      : "임시조치 30일 일정(.ics) 저장";

  renderLetter();
}

function renderLetter() {
  const draft = buildTakedownDraft({
    platform: state.platform,
    lang: $("sel-lang").value,
    url: state.url,
    title: state.title,
    violation: $("sel-violation").value,
    excerpt: $("inp-excerpt").value,
    applicant: $("inp-applicant").value,
    now: state.capturedAt,
  });
  $("letter-preview").value = draft;
}

function triggerDownload(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const blobUrl = URL.createObjectURL(blob);
  if (typeof chrome !== "undefined" && chrome.downloads?.download) {
    chrome.downloads.download({ url: blobUrl, filename, saveAs: false }, () => {
      setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
    });
  } else {
    const a = document.createElement("a");
    a.href = blobUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(blobUrl), 3000);
  }
}

function showEvidenceStatus(text) {
  const box = $("evidence-status");
  box.textContent = text;
  box.classList.remove("hidden");
}

function openExternal(url) {
  if (typeof chrome !== "undefined" && chrome.tabs?.create) {
    chrome.tabs.create({ url });
  } else {
    window.open(url, "_blank", "noopener,noreferrer");
  }
}

async function captureEvidencePackage() {
  const now = new Date();
  state.capturedAt = now;
  const stampFile = now.toISOString().replace(/[:.]/g, "-").slice(0, 19);
  const kst = formatKstIso(now);

  let screenshotHash = null;
  let screenshotSaved = false;

  if (typeof chrome !== "undefined" && chrome.tabs?.captureVisibleTab) {
    try {
      const dataUrl = await chrome.tabs.captureVisibleTab(undefined, { format: "png" });
      const res = await fetch(dataUrl);
      const buf = await res.arrayBuffer();
      screenshotHash = await sha256Hex(buf);
      if (chrome.downloads?.download) {
        chrome.downloads.download({
          url: dataUrl,
          filename: `aboutus-evidence-${stampFile}.png`,
          saveAs: false,
        });
        screenshotSaved = true;
      }
    } catch {
      screenshotSaved = false;
    }
  }

  const receipt = {
    schema: "aboutus-korea/evidence-receipt@1",
    generatedBy: "어바웃어스 원클릭 삭제요청·증거채증 도우미 v1.0.1 (https://www.aboutusforyou.com/)",
    note: "로컬 브라우저에서 생성된 참고용 채증 기록이며 법적 효력·원본성 판단은 수사기관·법원·플랫폼 기준에 따릅니다.",
    capturedAtUtc: now.toISOString(),
    capturedAtKst: kst,
    url: state.url,
    hostname: extractHostname(state.url),
    pageTitle: state.title,
    matchedPlatform: state.platform.name,
    officialPortalUrl: state.platform.portalUrl,
    screenshotFile: screenshotSaved ? `aboutus-evidence-${stampFile}.png` : null,
    screenshotSha256: screenshotHash,
  };

  const jsonStr = JSON.stringify(receipt, null, 2);
  const receiptHash = await sha256Hex(new TextEncoder().encode(jsonStr));
  receipt.receiptSha256 = receiptHash;
  const finalJson = JSON.stringify(receipt, null, 2);
  triggerDownload(`aboutus-evidence-${stampFile}.json`, finalJson, "application/json;charset=utf-8");

  showEvidenceStatus(
    screenshotSaved
      ? `채증 저장 완료 (PNG + JSON) · 이미지 SHA-256: ${screenshotHash.slice(0, 20)}...`
      : `채증 영수증(JSON) 저장 완료 · 기록 SHA-256: ${receiptHash.slice(0, 20)}...`,
  );
}

async function runRdapLookup() {
  const out = $("rdap-output");
  const host = extractHostname(state.url);
  const domain = extractRegistrableDomain(host);
  if (!domain) {
    out.textContent = "유효한 http/https URL을 먼저 입력해 주세요.";
    return;
  }
  out.textContent = `${domain} 공개 ICANN RDAP 조회 중...`;
  try {
    const res = await fetch(`https://rdap.org/domain/${encodeURIComponent(domain)}`, {
      headers: { Accept: "application/rdap+json, application/json" },
    });
    if (!res.ok) {
      out.textContent = `RDAP 응답 코드 HTTP ${res.status} — 일부 .kr 또는 비공개 TLD는 웹 진단기에서 확인하세요.`;
      return;
    }
    const json = await res.json();
    const sum = parseRdapSummary(json, domain);

    out.replaceChildren();
    const rows = [
      ["조회 도메인", sum.domain],
      ["등록기관 (Registrar)", sum.registrar],
      ["CDN · 인프라 판정", sum.cdnHint],
      ["Abuse / 연락 이메일", sum.abuseEmails.length ? sum.abuseEmails.join(", ") : "RDAP 비공개 (웹사이트 하단·Cloudflare Abuse 확인)"],
      ["네임서버 (NS)", sum.nameservers.length ? sum.nameservers.join(", ") : "미확인"],
    ];
    for (const [k, v] of rows) {
      const div = document.createElement("div");
      div.className = "kv";
      const sp = document.createElement("span");
      sp.className = "k";
      sp.textContent = k;
      const p = document.createElement("p");
      p.className = "v-sm";
      p.textContent = v;
      div.append(sp, p);
      out.appendChild(div);
    }
  } catch {
    out.textContent = "네트워크 오류로 RDAP 조회에 실패했습니다. 웹 5건 동시 진단기를 이용해 주세요.";
  }
}

function initTabs() {
  const tabBtns = document.querySelectorAll(".tab");
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      tabBtns.forEach((b) => {
        const active = b.dataset.tab === target;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      document.querySelectorAll(".panel").forEach((panel) => {
        panel.classList.toggle("active", panel.id === `panel-${target}`);
      });
    });
  });
}

async function init() {
  initTabs();

  if (typeof chrome !== "undefined" && chrome.tabs?.query) {
    try {
      const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (activeTab?.url) state.url = activeTab.url;
      if (activeTab?.title) state.title = activeTab.title;
    } catch {
      // Fallback to manual URL input
    }
  }

  $("target-url").value = state.url;
  $("page-title").textContent = state.title || "현재 탭 제목 없음";
  renderPlatform();

  $("target-url").addEventListener("input", (e) => {
    state.url = e.target.value;
    renderPlatform();
  });

  for (const id of ["sel-violation", "sel-lang", "inp-excerpt", "inp-applicant"]) {
    $(id).addEventListener("input", renderLetter);
    $(id).addEventListener("change", renderLetter);
  }

  $("btn-open-portal").addEventListener("click", () => openExternal(state.platform.portalUrl));
  $("btn-open-guide").addEventListener("click", () => openExternal(state.platform.guideUrl));
  $("btn-open-live-diag").addEventListener("click", () =>
    openExternal("https://www.aboutusforyou.com/url-%EC%82%AD%EC%A0%9C-%EC%A7%84%EB%8B%A8%EA%B8%B0"),
  );
  $("btn-capture-evidence").addEventListener("click", () => void captureEvidencePackage());
  $("btn-run-rdap").addEventListener("click", () => void runRdapLookup());

  $("btn-download-ics").addEventListener("click", () => {
    const ics = buildCalendarIcs({ platform: state.platform, url: state.url, now: new Date() });
    triggerDownload(`aboutus-${state.platform.calendarKind}-reminder.ics`, ics, "text/calendar;charset=utf-8");
    showEvidenceStatus("캘린더(.ics) 저장 완료 — 애플·구글·아웃룩 캘린더에서 바로 열어 일정을 등록하세요.");
  });

  $("btn-copy-letter").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText($("letter-preview").value);
      $("btn-copy-letter").textContent = "복사 완료 ✓";
      setTimeout(() => {
        $("btn-copy-letter").textContent = "요청서 초안 복사";
      }, 2000);
    } catch {
      $("letter-preview").select();
    }
  });

  $("btn-download-letter").addEventListener("click", () => {
    const stamp = new Date().toISOString().slice(0, 10);
    triggerDownload(`aboutus-takedown-${stamp}.txt`, $("letter-preview").value, "text/plain;charset=utf-8");
  });
}

void init();
