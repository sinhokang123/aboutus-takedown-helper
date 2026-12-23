import {
  extractHostname,
  extractRegistrableDomain,
  matchPlatformByUrl,
} from "./platforms.js";
import {
  buildCalendarIcs,
  buildTakedownDraft,
  calendarKindFor,
  formatKstIso,
  parseRdapSummary,
  sha256Hex,
} from "./templates.js";

const $ = (id) => document.getElementById(id);

const ICS_LABEL = {
  kr30: "임시조치 30일 일정(.ics) 저장",
  yt10: "저작권 반론 10영업일 일정(.ics) 저장",
  recheck: "7일·30일 뒤 다시 볼 일정(.ics) 저장",
};

const state = {
  url: "",
  tabUrl: "", // 실제로 열려 있는 탭의 주소. 주소 칸을 고쳐도 바뀌지 않는다.
  title: "",
  capturedAt: new Date(),
  platform: matchPlatformByUrl(""),
};

function renderPlatform() {
  state.platform = matchPlatformByUrl(state.url);
  $("platform-badge").textContent = state.platform.category;
  $("platform-cat").textContent = state.platform.name;
  $("platform-name").textContent = state.platform.name;
  $("platform-contact").textContent = state.platform.contact || "-";
  $("platform-login").textContent = state.platform.loginRule;
  $("captured-time").textContent = formatKstIso(state.capturedAt);

  const ul = $("platform-checklist");
  ul.replaceChildren();
  for (const item of state.platform.checklist) {
    const li = document.createElement("li");
    li.textContent = item;
    ul.appendChild(li);
  }

  // 누를 공식 주소가 없는 곳은 우리 안내를 연다. 그때는 단추에 우리 안내라고 적는다.
  $("btn-open-portal").textContent = state.platform.portalUrl
    ? `${state.platform.portalLabel} ↗`
    : "어바웃어스 안내에서 접수 방법 보기 ↗";
  $("btn-open-guide").hidden = !state.platform.portalUrl;

  renderDraft();
}

// 침해 유형에 따라 일정 종류가 달라진다. 저작권 신고에는 임시조치 30일을 쓰지 않는다.
function renderDraft() {
  $("btn-download-ics").textContent = ICS_LABEL[calendarKindFor(state.platform, $("sel-violation").value)];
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
  const kst = formatKstIso(now);
  const stampFile = `${kst.slice(0, 19).replace(" ", "_").replace(/:/g, "-")}-KST`;
  // 요청서의 확인 시각이 저장한 기록의 시각과 같아지도록 화면을 다시 그린다.
  renderPlatform();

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
    generatedBy: "어바웃어스 원클릭 삭제요청·증거채증 도우미 v1.0.3 (https://www.aboutusforyou.com/)",
    note: "로컬 브라우저에서 생성된 참고용 채증 기록이며 법적 효력·원본성 판단은 수사기관·법원·플랫폼 기준에 따릅니다.",
    capturedAtUtc: now.toISOString(),
    capturedAtKst: kst,
    url: state.url,
    capturedTabUrl: state.tabUrl || null,
    hostname: extractHostname(state.url),
    pageTitle: state.title,
    matchedPlatform: state.platform.name,
    officialPortalUrl: state.platform.portalUrl,
    officialContact: state.platform.contact ?? null,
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
      ? `화면(PNG)과 기록(JSON)을 저장했습니다. 이미지 SHA-256: ${screenshotHash.slice(0, 20)}...`
      : `이 화면은 캡처하지 못해 기록(JSON)만 저장했습니다. 기록 SHA-256: ${receiptHash.slice(0, 20)}...`,
  );
}

async function runRdapLookup() {
  const out = $("rdap-output");
  const host = extractHostname(state.url);
  const domain = extractRegistrableDomain(host);
  if (!domain) {
    out.textContent = "http 또는 https로 시작하는 주소를 먼저 넣어 주세요.";
    return;
  }
  out.textContent = `${domain} 도메인 등록 정보를 조회하고 있습니다...`;
  try {
    const res = await fetch(`https://rdap.org/domain/${encodeURIComponent(domain)}`, {
      headers: { Accept: "application/rdap+json, application/json" },
    });
    if (!res.ok) {
      out.textContent = res.status === 404
        ? "등록 정보를 찾지 못했습니다(HTTP 404). 이 조회로 나오지 않는 도메인도 있습니다. 사이트 아래쪽의 연락처를 확인하세요."
        : `조회 서버가 답을 주지 않았습니다(HTTP ${res.status}). 잠시 뒤 다시 눌러 보세요.`;
      return;
    }
    const json = await res.json();
    const sum = parseRdapSummary(json, domain);

    out.replaceChildren();
    const rows = [
      ["조회 도메인", sum.domain],
      ["등록기관 (Registrar)", sum.registrar],
      ["네임서버로 본 단서", sum.cdnHint],
      ["신고·연락 이메일", sum.abuseEmails.length ? sum.abuseEmails.join(", ") : "공개되지 않음(사이트 아래쪽 연락처를 확인하세요)"],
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
    out.textContent = "연결하지 못해 조회에 실패했습니다. 잠시 뒤 다시 누르거나 URL 삭제 진단기를 써 보세요.";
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
      if (activeTab?.url) {
        state.url = activeTab.url;
        state.tabUrl = activeTab.url;
      }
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
    $(id).addEventListener("input", renderDraft);
    $(id).addEventListener("change", renderDraft);
  }

  $("btn-open-portal").addEventListener("click", () => openExternal(state.platform.portalUrl ?? state.platform.guideUrl));
  $("btn-open-guide").addEventListener("click", () => openExternal(state.platform.guideUrl));
  $("btn-open-live-diag").addEventListener("click", () =>
    openExternal("https://www.aboutusforyou.com/url-%EC%82%AD%EC%A0%9C-%EC%A7%84%EB%8B%A8%EA%B8%B0"),
  );
  $("btn-capture-evidence").addEventListener("click", () => void captureEvidencePackage());
  $("btn-run-rdap").addEventListener("click", () => void runRdapLookup());

  $("btn-download-ics").addEventListener("click", () => {
    const violation = $("sel-violation").value;
    const kind = calendarKindFor(state.platform, violation);
    const ics = buildCalendarIcs({ platform: state.platform, violation, url: state.url, now: new Date() });
    triggerDownload(`aboutus-${kind}-reminder.ics`, ics, "text/calendar;charset=utf-8");
    showEvidenceStatus("오늘부터 센 일정 파일(.ics)을 저장했습니다. 쓰는 캘린더에서 열어 등록하고, 실제 시작일이 다르면 날짜를 옮기세요.");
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
    const stamp = formatKstIso().slice(0, 10);
    triggerDownload(`aboutus-takedown-${stamp}.txt`, $("letter-preview").value, "text/plain;charset=utf-8");
  });
}

void init();
