// Zero-Lag Visitor Entry & Exit Tracker
// Runs ONLY once per page load (StrictMode-safe!) with zero scroll/click overhead.

const SECTION_LABELS = {
  'hero': 'Hero Section (3D & Video)',
  'vehicle-specifications': 'Technical Specifications',
  'engineering': 'Anatomy of Performance',
  'm-power': 'BMW M Power Track',
  'electric': 'Interactive Range Center (BMW i)',
  'studio': 'Create Your M4 (360° Studio)',
  'catalogue': 'Vehicle Collection (34 Models)',
  'gallery': 'Cinematic Gallery',
  'dealers': 'Experience Ateliers (Dealers)',
};

function formatLocalTime(date) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

function detectCurrentSectionOnExit() {
  const sections = document.querySelectorAll('section[id]');
  const viewportMid = window.innerHeight * 0.45;
  let current = 'hero';

  for (const sec of sections) {
    const rect = sec.getBoundingClientRect();
    if (rect.top <= viewportMid && rect.bottom >= 0) {
      current = sec.id;
    }
  }
  return SECTION_LABELS[current] || current;
}

// Module-level singleton state prevents React <StrictMode> double-mount duplicate entries
const pageVisitToken = `visit_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
const pageStartTimeMs = Date.now();
const pageEnteredAt = formatLocalTime(new Date());
let visitEntrySent = false;
let exitRecorded = false;

export function initAnalyticsTracker() {
  // 1. Record Visit Entry STRICTLY ONCE per page load (even in React StrictMode)
  if (!visitEntrySent) {
    visitEntrySent = true;
    fetch('/api/analytics/visit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        visit_token: pageVisitToken,
        entered_at: pageEnteredAt,
      }),
    }).catch(() => {});
  }

  // 2. Record Visit Exit ONLY when user leaves or hides tab
  const sendExit = () => {
    if (exitRecorded) return;
    exitRecorded = true;

    const payload = {
      visit_token: pageVisitToken,
      entered_at: pageEnteredAt,
      exited_at: formatLocalTime(new Date()),
      duration_sec: Math.max(1, Math.round((Date.now() - pageStartTimeMs) / 1000)),
      exit_section: detectCurrentSectionOnExit(),
    };

    try {
      if (navigator.sendBeacon) {
        const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
        navigator.sendBeacon('/api/analytics/visit-exit', blob);
      } else {
        fetch('/api/analytics/visit-exit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          keepalive: true,
        }).catch(() => {});
      }
    } catch {}
  };

  const handleVisibilityChange = () => {
    if (document.visibilityState === 'hidden') {
      sendExit();
    } else {
      exitRecorded = false;
    }
  };

  document.addEventListener('visibilitychange', handleVisibilityChange);
  window.addEventListener('pagehide', sendExit);

  return () => {
    document.removeEventListener('visibilitychange', handleVisibilityChange);
    window.removeEventListener('pagehide', sendExit);
  };
}
