const successRate = document.querySelector("#successRate");
const targetRate = document.querySelector("#targetRate");
const successRateValue = document.querySelector("#successRateValue");
const targetRateValue = document.querySelector("#targetRateValue");
const answer = document.querySelector("#answer");
const resultSentence = document.querySelector("#resultSentence");
const achievedRate = document.querySelector("#achievedRate");
const ringProgress = document.querySelector("#ringProgress");

const chart = {
  grid: document.querySelector("#chartGrid"),
  labels: document.querySelector("#chartLabels"),
  area: document.querySelector("#chartArea"),
  line: document.querySelector("#chartLine"),
  target: document.querySelector("#targetLine"),
  point: document.querySelector("#chartPoint"),
  maxLabel: document.querySelector("#chartMaxLabel")
};

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const percent = value => `${(value * 100).toFixed(1)}%`;

function probabilityAtLeastOne(p, n) {
  // -expm1 is more numerically stable than 1 - (1-p)^n for small values.
  return -Math.expm1(n * Math.log1p(-p));
}

function minimumAttempts(p, target) {
  if (p >= 1) return 1;
  if (p <= 0 || target >= 1) return Infinity;
  if (target <= 0) return 0;

  const raw = Math.log1p(-target) / Math.log1p(-p);
  // Correct possible floating-point edge cases around an integer boundary.
  let n = Math.max(1, Math.ceil(raw));
  while (probabilityAtLeastOne(p, n) + 1e-12 < target) n++;
  while (n > 1 && probabilityAtLeastOne(p, n - 1) + 1e-12 >= target) n--;
  return n;
}

function drawChart(p, target, required) {
  const width = 720, height = 300;
  const left = 48, right = 18, top = 18, bottom = 34;
  const plotW = width - left - right, plotH = height - top - bottom;
  const maxN = clamp(Number.isFinite(required) ? Math.max(10, Math.ceil(required * 1.2)) : 40, 10, 100);
  const x = n => left + (n / maxN) * plotW;
  const y = value => top + (1 - value) * plotH;

  let grid = "";
  [0, .25, .5, .75, 1].forEach(v => {
    grid += `<line class="grid-line" x1="${left}" y1="${y(v)}" x2="${width-right}" y2="${y(v)}"></line>`;
    grid += `<text class="axis-label" x="${left-9}" y="${y(v)+4}" text-anchor="end">${Math.round(v*100)}%</text>`;
  });
  [0, Math.round(maxN/4), Math.round(maxN/2), Math.round(maxN*3/4), maxN].forEach(n => {
    grid += `<text class="axis-label" x="${x(n)}" y="${height-9}" text-anchor="middle">${n}</text>`;
  });
  chart.grid.innerHTML = grid;

  const samples = [];
  for (let n = 0; n <= maxN; n++) samples.push([x(n), y(n === 0 ? 0 : probabilityAtLeastOne(p, n))]);
  const lineD = samples.map((pt, i) => `${i ? "L" : "M"} ${pt[0].toFixed(2)} ${pt[1].toFixed(2)}`).join(" ");
  const areaD = `${lineD} L ${x(maxN)} ${y(0)} L ${x(0)} ${y(0)} Z`;
  chart.line.setAttribute("d", lineD);
  chart.area.setAttribute("d", areaD);
  chart.target.setAttribute("x1", left);
  chart.target.setAttribute("x2", width-right);
  chart.target.setAttribute("y1", y(target));
  chart.target.setAttribute("y2", y(target));

  if (Number.isFinite(required) && required <= maxN) {
    chart.point.setAttribute("cx", x(required));
    chart.point.setAttribute("cy", y(probabilityAtLeastOne(p, required)));
    chart.point.style.display = "";
  } else {
    chart.point.style.display = "none";
  }
  chart.maxLabel.textContent = `Showing 0–${maxN} copies`;
}

function update() {
  const p = clamp(Number(successRate.value) / 100, .0001, .9999);
  const target = clamp(Number(targetRate.value) / 100, .0001, .9999);
  const n = minimumAttempts(p, target);
  const achieved = probabilityAtLeastOne(p, n);

  successRateValue.textContent = percent(p);
  targetRateValue.textContent = percent(target);
  answer.textContent = Number.isFinite(n) ? n.toLocaleString() : "—";
  achievedRate.textContent = percent(achieved);
  resultSentence.textContent = `${n} independent ${n === 1 ? "attempt gives" : "attempts give"} you a ${percent(achieved)} chance of at least one success.`;
  const circumference = 2 * Math.PI * 48;
  ringProgress.style.strokeDasharray = circumference;
  ringProgress.style.strokeDashoffset = circumference * (1 - achieved);
  drawChart(p, target, n);
}

successRate.addEventListener("input", update);
targetRate.addEventListener("input", update);
update();

// Expose pure calculation helpers for simple browser-console experimentation.
window.inferenceCalculator = { probabilityAtLeastOne, minimumAttempts };
