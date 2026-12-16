const PALETTE = {
  ml: '#1D4E89',
  dl: '#17665E',
  tabfm: '#8F510D',
  risk: '#B82E1A',
  ink: '#121619',
  muted: '#5B6268',
  grid: '#D4CFC3',
};

let chartCtorPromise = null;

async function loadChartCtor() {
  if (!chartCtorPromise) {
    chartCtorPromise = import('chart.js').then(
      ({
        Chart,
        BarController,
        ScatterController,
        BarElement,
        PointElement,
        LinearScale,
        CategoryScale,
        Tooltip,
        Legend,
      }) => {
        Chart.register(
          BarController,
          ScatterController,
          BarElement,
          PointElement,
          LinearScale,
          CategoryScale,
          Tooltip,
          Legend
        );
        return Chart;
      }
    );
  }
  return chartCtorPromise;
}

function buildModelTradeoffConfig(payload, mode) {
  const paradigms = payload.paradigms || [];
  const colors = { ml: PALETTE.ml, dl: PALETTE.dl, tabfm: PALETTE.tabfm };

  if (mode === 'bar') {
    return {
      type: 'bar',
      data: {
        labels: paradigms.map((p) => p.shortLabel),
        datasets: [
          { label: 'MAE', data: paradigms.map((p) => p.metrics.mae), backgroundColor: PALETTE.ml },
          { label: 'RMSE', data: paradigms.map((p) => p.metrics.rmse), backgroundColor: PALETTE.dl },
          { label: 'R²', data: paradigms.map((p) => p.metrics.r2), backgroundColor: PALETTE.tabfm },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom', labels: { color: PALETTE.ink } } },
        scales: {
          x: { ticks: { color: PALETTE.ink }, grid: { display: false } },
          y: { beginAtZero: true, ticks: { color: PALETTE.muted }, grid: { color: PALETTE.grid } },
        },
      },
    };
  }

  return {
    type: 'scatter',
    data: {
      datasets: paradigms.map((p) => ({
        label: p.name,
        data: [{ x: p.metrics.trainingTimeSec, y: p.metrics.rmse }],
        backgroundColor: colors[p.id] || PALETTE.ink,
        pointRadius: 8,
        pointHoverRadius: 10,
      })),
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: 'bottom', labels: { color: PALETTE.ink } } },
      scales: {
        x: {
          title: { display: true, text: 'Training Time (detik)', color: PALETTE.ink },
          ticks: { color: PALETTE.muted },
          grid: { color: PALETTE.grid },
        },
        y: {
          title: { display: true, text: 'RMSE (makin rendah makin baik)', color: PALETTE.ink },
          ticks: { color: PALETTE.muted },
          grid: { color: PALETTE.grid },
        },
      },
    },
  };
}

function buildEvalCvConfig(payload) {
  const rows = payload.cvLeaderboard || [];
  return {
    type: 'bar',
    data: {
      labels: rows.map((r) => r.model),
      datasets: [
        { label: 'MAE', data: rows.map((r) => r.mae), backgroundColor: PALETTE.ml },
        { label: 'RMSE', data: rows.map((r) => r.rmse), backgroundColor: PALETTE.risk },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: 'bottom', labels: { color: PALETTE.ink } } },
      scales: {
        x: { ticks: { color: PALETTE.ink }, grid: { display: false } },
        y: { beginAtZero: true, ticks: { color: PALETTE.muted }, grid: { color: PALETTE.grid } },
      },
    },
  };
}

function buildFeatureImportanceConfig(payload) {
  const feats = (payload.topFeatures || []).slice(0, 10);
  return {
    type: 'bar',
    data: {
      labels: feats.map((f) => f.feature),
      datasets: [
        {
          label: 'Pengaruh Fitur',
          data: feats.map((f) => f.importance),
          backgroundColor: PALETTE.risk,
        },
      ],
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { beginAtZero: true, ticks: { color: PALETTE.muted }, grid: { color: PALETTE.grid } },
        y: { ticks: { color: PALETTE.ink }, grid: { display: false } },
      },
    },
  };
}

export function initCharts() {
  const frames = Array.from(document.querySelectorAll('[data-chart-frame]'));
  const instances = new Map();
  const modeButtons = Array.from(document.querySelectorAll('[data-chart-mode-btn]'));

  const renderFrame = async (frame, mode = 'scatter') => {
    if (frame.dataset.chartStatus !== 'ready') return;
    const chartId = frame.dataset.chartFrame;
    const kind = frame.dataset.chartKind;
    const canvas = frame.querySelector('canvas');
    const payloadEl = frame.querySelector(`[data-chart-payload="${chartId}"]`);
    const errorEl = frame.querySelector('[data-chart-error]');

    if (!canvas || !payloadEl) return;

    try {
      const payload = JSON.parse(payloadEl.textContent || '{}');
      const Chart = await loadChartCtor();
      const existing = instances.get(chartId);
      if (existing) existing.destroy();

      let config = null;
      if (kind === 'model-tradeoff') config = buildModelTradeoffConfig(payload, mode);
      else if (kind === 'eval-cv') config = buildEvalCvConfig(payload);
      else if (kind === 'feature-importance') config = buildFeatureImportanceConfig(payload);

      if (config) {
        instances.set(chartId, new Chart(canvas, config));
        if (errorEl) errorEl.hidden = true;
      }
    } catch {
      if (errorEl) errorEl.hidden = false;
    }
  };

  const onModeClick = (event) => {
    const btn = event.currentTarget;
    const targetId = btn.dataset.chartModeBtn;
    const mode = btn.dataset.mode || 'scatter';
    const siblings = document.querySelectorAll(`[data-chart-mode-btn="${targetId}"]`);
    siblings.forEach((s) => s.setAttribute('aria-pressed', String(s === btn)));

    const frame = document.querySelector(`[data-chart-frame="${targetId}"]`);
    if (frame && frame.dataset.chartStatus === 'ready') {
      renderFrame(frame, mode);
    }
  };

  modeButtons.forEach((btn) => btn.addEventListener('click', onModeClick));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          renderFrame(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '120px' }
  );

  frames.forEach((frame) => {
    if (frame.dataset.chartStatus === 'ready') {
      observer.observe(frame);
    }
  });

  return () => {
    observer.disconnect();
    modeButtons.forEach((btn) => btn.removeEventListener('click', onModeClick));
    instances.forEach((chart) => chart.destroy());
    instances.clear();
  };
}
