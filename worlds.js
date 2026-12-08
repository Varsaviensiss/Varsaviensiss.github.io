'use strict';

const lessons = [
  ['Pixels','A picture is a grid','A bitmap stores a sample at each grid position. Zooming in reveals this grid.','8 × 8 pixels = 64 samples','How many samples fit in a 16 × 16 image?','256. Doubling both dimensions multiplies the sample count by four.'],
  ['Pixels','Two numbers locate one pixel','Coordinates locate samples. In a typical image, x increases rightward and y increases downward.','A pixel at (3, 2) is in column 3, row 2 when counting from zero.','Where does (3, 2) move if y increases by 1?','One row down, to (3, 3).'],
  ['Pixels','Color is a tuple','RGB stores the intensities of three channels. A channel with 8 bits has 256 possible values.','(255, 0, 0) = red','How many RGB triples are possible?','256³ = 16,777,216. This counts triples, rather than distinguishable colors.'],
  ['Pixels','Binary encodes a value','Each binary digit represents a power of two. A one includes that power in the sum.','1011₂ = 8 + 0 + 2 + 1 = 11','What is 1101₂ in decimal?','13. The included powers are 8, 4 and 1.'],
  ['Pixels','Resolution has a cost','If every pixel costs the same number of bytes, uncompressed storage scales with area.','640 × 480 × 3 = 921,600 bytes','What happens if both dimensions triple?','Storage grows by a factor of nine at the same bytes per pixel.'],
  ['Pixels','Sampling misses detail','A grid can miss stripes that repeatedly fall between its sample positions. This is a form of aliasing.','Samples at x = 0, 1, 2 miss thin stripes at x = 0.5, 1.5, 2.5.','Why can a thin line disappear when an image shrinks?','The new grid may not sample it. Averaging over an area can retain some of its brightness.'],
  ['Geometry','A vector is a displacement','A vector records a direction and a size. Add its components to a point to move that point.','(2, 1) + (3, −2) = (5, −1)','Where does (1, 4) go after displacement (2, 3)?','(3, 7). Add corresponding coordinates.'],
  ['Geometry','Distance comes from Pythagoras','Horizontal and vertical differences form the legs of a right triangle. Its hypotenuse is the distance.','Δx = 3, Δy = 4 → distance = √25 = 5','How far apart are (2, 1) and (8, 9)?','10. The coordinate differences are 6 and 8.'],
  ['Geometry','Detect a collision','Two filled circles touch or overlap when their center distance is at most the sum of their radii.','distance = 6, radii = 2 and 4 → touching','Do circles of radii 3 and 4 overlap if their centers are 8 apart?','No. The distance 8 is greater than 7.'],
  ['Geometry','Translate a shape','Translation applies the same displacement to every point. It preserves length and angles.','(x, y) → (x + 4, y − 2)','Translate (−1, 3) using that rule.','(3, 1).'],
  ['Geometry','Scale around an origin','Uniform scaling multiplies both coordinates by the same number. Length changes by that factor’s magnitude.','(2, 3) scaled by 2 → (4, 6)','If side lengths triple, what happens to area?','Area grows by a factor of nine.'],
  ['Geometry','Rotate with sine and cosine','On standard mathematical axes, positive angles rotate counterclockwise. A quarter turn swaps the axes and changes one sign.','90°: (x, y) → (−y, x)','Rotate (3, 1) by 90° counterclockwise.','(−1, 3).'],
  ['Geometry','Order changes the result','Rotating around the origin after a translation may put a point somewhere different from translating after a rotation.','(1, 0) → shift right → (2, 0) → rotate 90° → (0, 2)','Rotate first, then shift right. Where does it end up?','(1, 1). The rotation first moves it to (0, 1).'],
  ['Motion','Motion is position over time','At constant velocity, a step changes position by velocity multiplied by elapsed time.','x(t) = x₀ + vt','At 6 units/s, how far do you move in 0.5 seconds?','3 units.'],
  ['Motion','Frames sample motion','A simulation updates at separate instants. Using elapsed time keeps speed consistent when frame rates differ.','60 frames/s × (2 units/s ÷ 60 frames/s) = 2 units/s','How far should each frame move at 30 frames/s and 6 units/s?','0.2 units per frame if frames arrive evenly.'],
  ['Motion','Interpolate between positions','Linear interpolation blends two endpoints. The parameter t runs from zero to one.','lerp(10, 30, 0.25) = 15','What is lerp(10, 30, 0.75)?','25. Start at 10 and add three quarters of 20.'],
  ['Motion','Smooth starts and stops','A smoothstep curve changes slowly near the endpoints and faster in the middle.','s(t) = 3t² − 2t³; s(0.5) = 0.5','At t = 0.25, is s(t) ahead of or behind linear interpolation?','Behind. s(0.25) = 0.15625.'],
  ['Motion','Gravity bends the path','In an ideal model with uniform gravity and no air resistance, horizontal speed stays constant and vertical acceleration is constant.','x = vₓt; y = vᵧt − gt²/2','If horizontal speed doubles and flight time stays fixed, what changes?','The horizontal range doubles.'],
  ['Motion','The top of a parabola','For a nonzero a, y = a(x − h)² + k has vertex (h, k). A negative a opens downward.','y = −(x − 3)² + 4 → vertex (3, 4)','Where does y = −(x − 5)² + 7 reach its maximum?','At x = 5, where y = 7.'],
  ['Chance','Map a draw to a die','Divide the interval from 0 up to 1 into six equal intervals. Map each interval to one face.','face = floor(6r) + 1 for 0 ≤ r < 1','Which face does r = 0.5 produce?','4. floor(3) + 1 = 4.'],
  ['Chance','Count pairs, not sums','Two independent fair dice have 36 equally likely ordered pairs. Different sums can have different numbers of pairs.','Sum 2: (1, 1). Sum 3: (1, 2), (2, 1).','How many ordered pairs make 4?','Three: (1, 3), (2, 2) and (3, 1).'],
  ['Chance','Why seven is common','The sum 7 lets every first die face match exactly one second die face.','P(sum = 7) = 6/36 = 1/6','What is P(sum = 12)?','1/36. Only (6, 6) works.'],
  ['Chance','Small samples can surprise','Measured proportions vary from run to run. A short sequence provides limited evidence about the underlying probability.','Two sixes in six rolls gives an observed proportion of 1/3.','Does that observation prove the die is biased?','No. It can happen with a fair die. More data can provide stronger evidence.'],
  ['Chance','Build a histogram','A histogram shows how often results fall into bins. For integer dice sums, one bin per sum is enough.','With 20 rolls and 5 sevens, the bar for 7 is 25%.','Why use percentages when comparing runs of different lengths?','Percentages put both runs on the same scale.'],
  ['Patterns','A rule can draw a pattern','Repeating a construction can create detail at several scales. The Sierpiński triangle repeats the same subdivision in each corner.','Split into four congruent triangles; discard the center.','How many triangles remain after one step?','Three, each with half the original side length.'],
  ['Patterns','Count by powers','When each surviving piece yields three pieces, the number of pieces triples every step.','Step 0: 1 → step 1: 3 → step 2: 9','How many pieces remain at step 4?','81, because 3⁴ = 81.'],
  ['Patterns','More pieces, less area','Halving the side length quarters the area. Keeping three of the four pieces retains three quarters of the area.','After two steps: (3/4)² = 9/16','How much area remains after three steps?','27/64 of the original.'],
  ['Patterns','Recursion needs a stopping point','A recursive drawing calls the same rule on smaller pieces. A depth limit tells it when to draw instead of subdividing.','depth = 0 → draw one triangle','What goes wrong if the depth never decreases?','The recursion never reaches its stopping condition.'],
  ['Patterns','Detail trades off against work','More subdivisions grow the number of pieces quickly. At small sizes, extra detail may be below the screen’s pixel scale.','Depth 5: 243 pieces. Depth 6: 729 pieces.','How many more pieces does depth 7 draw than depth 6?','1,458 more. 2,187 − 729 = 1,458.'],
  ['Review','Choose the right model','Use coordinates for location, vectors for changes, functions for motion, probability for uncertain events and recurrence for repeated structure.','Pixel → coordinates · jump → function · dice → probability','Which model tells you whether a character touches a circular object?','A distance calculation compared with the relevant collision radius.'],
  ['Review','Explain one result','A good demonstration states a prediction, changes one variable, and checks whether the result agrees.','Prediction: rotating a shape preserves all distances between its vertices.','How could you use the dice experiment to compare a prediction with an observation?','Predict 1/6 for seven, record the observed percentage, and compare it after a small and a large run.'],
  ['Review','Take the ideas with you','The same small set of tools can describe what a computer draws, how it moves and which outcomes it produces.','Locate → transform → measure → explain','What would you add to the motion model to represent wind?','A horizontal acceleration term, with its sign and magnitude chosen for the model.']
];

const chapters = [];
const slides = [{ cover: true, title: 'The Mathematics of Digital Worlds', chapter: 'Introduction' }];
const experiments = {
  Pixels: { lab: 'sampling', title: 'Pixel Sampling Lab', intro: 'Change the grid resolution and watch a continuous signal turn into pixels.' },
  Motion: { lab: 'jump', title: 'Jump Designer', intro: 'Change launch speed and gravity, then watch the jump play out.' },
  Geometry: { lab: 'transform', title: 'Transform Studio', intro: 'Rotate, scale and translate a shape. Compare it with the original outline.' },
  Chance: { lab: 'dice', title: 'Dice Observatory', intro: 'Compare the observed distribution of two dice with the exact probabilities.' },
  Patterns: { lab: 'fractal', title: 'Fractal Workshop', intro: 'Watch the number of pieces grow while the total filled area shrinks.' }
};
const extraLabs = {
  'Color is a tuple': { lab: 'rgb', title: 'Color Mixer', intro: 'Mix three light channels and read the RGB and hexadecimal values.' },
  'Detect a collision': { lab: 'collision', title: 'Collision Playground', intro: 'Drag the orange circle or use the controls to see when the circles touch.' },
  'Smooth starts and stops': { lab: 'easing', title: 'Easing Race', intro: 'Race linear and smoothstep motion over the same distance and duration.' }
};

const alternatives = [
  ['32 samples','128 samples'], ['One column to the right','One row up'],
  ['768 triples','65,536 triples'], ['12','14'], ['It triples','It grows sixfold'],
  ['All neighboring pixels become brighter','The original line is necessarily too thick'],
  ['(2, 7)','(3, 5)'], ['14 units','7 units'], ['Yes, because 8 exceeds both radii','They touch exactly'],
  ['(3, 5)','(−5, 1)'], ['Three times the area','Six times the area'], ['(1, −3)','(−3, −1)'],
  ['(0, 2)','(2, 1)'], ['12 units','6 units'], ['5 units','0.5 units'], ['20','27.5'],
  ['Ahead of linear','Equal to linear'], ['The range stays fixed','The range is halved'],
  ['x = −5','x = 7'], ['Face 3','Face 5'], ['Two ordered pairs','Four ordered pairs'],
  ['1/6','2/36'], ['Yes, six rolls are enough','Yes, because the ratio must be exactly 1/6'],
  ['To make both runs have the same number of rolls','To make the most frequent result disappear'],
  ['Four triangles','Two triangles'], ['27 pieces','64 pieces'], ['9/16','3/4'],
  ['Every recursive call returns immediately','It computes a triangle with zero area'],
  ['729 more','2,187 more'], ['A random draw','Binary color encoding'],
  ['Change the prediction after every roll','Judge the die after a single throw'],
  ['A random color channel','A higher image resolution']
];
let lessonIndex = 0;
for (const [chapter, title, intro, example, question, answer] of lessons) {
  const previous = slides.at(-1).chapter;
  if (previous !== chapter && experiments[previous]) slides.push({ ...experiments[previous], chapter: previous });
  if (previous !== chapter) chapters.push({ chapter, number: slides.length + 1 });
  slides.push({ chapter, title, intro, example, question, answer, alternatives: alternatives[lessonIndex], lessonIndex });
  lessonIndex++;
  if (extraLabs[title]) slides.push({ ...extraLabs[title], chapter });
}

const get = id => document.getElementById(id);
const stage = get('stage');
const dialog = get('menu');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
let current = 0;
let animation = 0;
let visualFrame = 0;
let motionEnabled = !reducedMotion;

// Each slide owns its animation. Navigation cancels the previous frame.
function animate(draw) {
  cancelAnimationFrame(visualFrame);
  draw(0);
  if (!motionEnabled) return;
  const start = performance.now();
  function frame(now) {
    draw((now - start) / 1000);
    visualFrame = requestAnimationFrame(frame);
  }
  visualFrame = requestAnimationFrame(frame);
}
const palette = { green: '#d9fa82', orange: '#ffba8d', blue: '#92dfca', grid: '#34464b' };

function path(ctx, points, color, width = 2, close = false) {
  ctx.beginPath();
  points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  if (close) ctx.closePath();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

function grid(ctx) {
  ctx.clearRect(0, 0, 640, 420);
  for (let x = 20; x < 640; x += 30) path(ctx, [[x, 0], [x, 420]], palette.grid, 1);
  for (let y = 0; y < 420; y += 30) path(ctx, [[0, y], [640, y]], palette.grid, 1);
}

function cover() {
  stage.innerHTML = `<section class="slide cover"><div>
    <p class="eyebrow">An interactive mathematics presentation</p>
    <h1>The Mathematics of <em>Digital Worlds</em></h1>
    <p class="intro">How numbers become pictures, movement, and chance.</p>
    <p class="byline"><strong>Hikmet Mert Ataoglu</strong><br>Computer Science</p>
    <a class="button primary" href="#2">Start the presentation →</a>
    </div><div class="art"><canvas id="art" width="640" height="420" aria-label="Three intersecting mathematical curves on a coordinate grid"></canvas></div></section>`;
  const ctx = get('art').getContext('2d');
  animate(t => {
  grid(ctx);
  const curves = [
    [palette.green, x => 210 + 90 * Math.sin(x / 82 + t)],
    [palette.orange, x => 265 - (x - 365) ** 2 / 560],
    [palette.blue, x => 205 + 65 * Math.cos(x / 55 - t * .8)]
  ];
  for (const [color, f] of curves) {
    const points = Array.from({ length: 151 }, (_, i) => [i * 4 + 20, f(i * 4 + 20)]);
    ctx.shadowColor = color;
    ctx.shadowBlur = 12;
    path(ctx, points, color, 3);
  }
  ctx.shadowBlur = 0;
  });
}

function lesson(slide) {
  stage.innerHTML = `<article class="slide"><div><p class="eyebrow">${slide.chapter}</p>
    <h1>${slide.title}</h1><p class="intro">${slide.intro}</p><canvas class="lesson-art" id="lesson-art" width="640" height="420" aria-hidden="true"></canvas></div><section class="panel">
    <h2>Worked example</h2><p class="example">${slide.example}</p><h2>Try it</h2><p>${slide.question}</p>
    <div id="choices" class="choices" role="group" aria-label="Choose an answer"></div>
    <p id="quiz-feedback" class="quiz-feedback" aria-live="polite"></p></section></article>`;
  const options = slide.alternatives.map(label => ({ label, correct: false }));
  const shortAnswer = slide.answer.match(/^.*?[.!?](?= |$)/)?.[0] || slide.answer;
  options.splice(slide.lessonIndex % 3, 0, { label: shortAnswer, correct: true });
  for (const option of options) {
    const button = document.createElement('button');
    button.textContent = option.label;
    button.onclick = () => {
      button.classList.add(option.correct ? 'right' : 'wrong');
      get('quiz-feedback').textContent = option.correct ? 'Correct. ' + slide.answer : 'Try again. Use the worked example above.';
      if (option.correct) get('choices').querySelectorAll('button').forEach(choice => choice.disabled = true);
      else button.disabled = true;
    };
    get('choices').append(button);
  }
  lessonMotion(slide.chapter);
}

function labShell(slide, controls, note) {
  stage.innerHTML = `<div class="lab-title"><p class="eyebrow">${slide.chapter} / Experiment</p><h1>${slide.title}</h1><p class="intro">${slide.intro}</p></div>
    <section class="slide lab"><div class="art"><canvas id="art" width="640" height="420" aria-label="${slide.title} visualization"></canvas>
    <p class="readout" id="reading"></p></div><section class="panel"><h2>Controls</h2>${controls}<p class="lab-note">${note}</p></section></section>`;
  return get('art').getContext('2d');
}

function slider(id, label, min, max, value, step = 1) {
  return `<label class="control">${label}<output id="${id}-out" for="${id}"></output>
    <input id="${id}" type="range" min="${min}" max="${max}" value="${value}" step="${step}"></label>`;
}

function transform(slide) {
  const ctx = labShell(slide,
    slider('angle', 'Rotation', 0, 360, 0) + slider('scale', 'Scale', .5, 1.8, 1, .1) +
    slider('shift', 'Horizontal shift', -4, 4, 0) + '<div class="tools"><button id="spin" class="primary">Animate rotation</button><button id="reset">Reset</button></div>',
    'Try 90°. The first vertex (2, 1) becomes (−1, 2) when scale is 1 and shift is 0.');
  const vertices = [[2, 1], [-1, 2], [-2, -1], [1, -2]];
  const screen = ([x, y]) => [320 + x * 44, 210 - y * 44];
  const format = value => String(Math.round(value * 100) / 100);
  const spin = get('spin');
  const inputs = ['angle', 'scale', 'shift'].map(get);
  function draw() {
    const [angle, scale, shift] = inputs.map(el => +el.value);
    const radians = angle * Math.PI / 180;
    const c = Math.cos(radians), s = Math.sin(radians);
    const transformed = vertices.map(([x, y]) => [scale * (x * c - y * s) + shift, scale * (x * s + y * c)]);
    grid(ctx);
    path(ctx, [[0, 210], [640, 210]], '#849a99');
    path(ctx, [[320, 0], [320, 420]], '#849a99');
    path(ctx, vertices.map(screen), palette.blue, 2, true);
    path(ctx, transformed.map(screen), palette.green, 4, true);
    const [x, y] = screen(transformed[0]);
    ctx.beginPath();
    ctx.arc(x, y, 7, 0, Math.PI * 2);
    ctx.fillStyle = palette.orange;
    ctx.fill();
    ['°', '×', ' units'].forEach((unit, i) => get(inputs[i].id + '-out').value = inputs[i].value + unit);
    get('reading').textContent = 'Marked vertex: (' + transformed[0].map(format).join(', ') + ')';
  }
  function stop() {
    clearInterval(animation);
    animation = 0;
    spin.textContent = 'Animate rotation';
  }
  spin.onclick = () => {
    if (animation) { stop(); return; }
    spin.textContent = 'Pause';
    animation = setInterval(() => {
      inputs[0].value = (+inputs[0].value + (reducedMotion ? 10 : 2)) % 360;
      draw();
    }, reducedMotion ? 150 : 32);
  };
  inputs.forEach(input => input.oninput = () => { stop(); draw(); });
  get('reset').onclick = () => { stop(); inputs.forEach(input => input.value = input.defaultValue); draw(); };
  draw();
}

function dice(slide) {
  const ctx = labShell(slide, '<p id="faces" class="example">Ready to roll</p><div class="tools"><button id="roll" class="primary">Roll two dice</button><button id="batch">Roll 500 times</button><button id="reset">Reset</button></div>',
    'Green bars show observed percentages. The orange line shows the exact probabilities. Compare the bar for 7 after a few rolls and after 500.');
  const counts = Array(13).fill(0);
  let total = 0;
  let last = [];
  const roll = get('roll'), batch = get('batch'), faces = get('faces');
  const die = () => Math.floor(Math.random() * 6) + 1;
  function collect() {
    last = [die(), die()];
    counts[last[0] + last[1]]++;
    total++;
  }
  function draw() {
    grid(ctx);
    const peak = Math.max(20, ...counts.map(value => total ? 100 * value / total : 0));
    const baseline = 370, height = 315;
    const points = [];
    ctx.font = '15px system-ui';
    for (let i = 0; i <= 4; i++) {
      const y = baseline - height * i / 4;
      path(ctx, [[55, y], [624, y]], '#52716f', 1);
      ctx.fillStyle = '#d7e5df';
      ctx.fillText(Math.round(peak * i / 4) + '%', 5, y + 5);
    }
    for (let sum = 2; sum <= 12; sum++) {
      const x = 76 + 52 * (sum - 2);
      const measured = total ? (100 * counts[sum] / total) / peak * height : 0;
      const expected = (100 * (6 - Math.abs(7 - sum)) / 36) / peak * height;
      ctx.fillStyle = palette.green;
      ctx.fillRect(x - 15, baseline - measured, 30, measured);
      ctx.fillStyle = '#f7f3eb';
      ctx.fillText(String(sum), x - 6, 398);
      points.push([x, baseline - expected]);
    }
    path(ctx, points, palette.orange, 3);
    faces.textContent = last.length ? last.join(' + ') + ' = ' + (last[0] + last[1]) : 'Ready to roll';
    get('reading').textContent = total + ' rolls · Share of sevens: ' +
      (total ? (100 * counts[7] / total).toFixed(1) + '%' : '—') + ' · Exact: 16.7%';
  }
  roll.onclick = () => {
    roll.disabled = batch.disabled = true;
    let frames = 0;
    animation = setInterval(() => {
      faces.textContent = die() + ' + ' + die();
      if (++frames < (reducedMotion ? 1 : 7)) return;
      clearInterval(animation);
      animation = 0;
      roll.disabled = batch.disabled = false;
      collect();
      draw();
    }, 65);
  };
  batch.onclick = () => { for (let i = 0; i < 500; i++) collect(); draw(); };
  get('reset').onclick = () => {
    clearInterval(animation);
    animation = 0;
    roll.disabled = batch.disabled = false;
    counts.fill(0);
    total = 0;
    last = [];
    draw();
  };
  draw();
}

function fractal(slide) {
  const ctx = labShell(slide, slider('depth', 'Subdivision depth', 0, 7, 0) +
    '<div class="tools"><button id="play" class="primary">Play steps</button><button id="step">Next step</button><button id="reset">Reset</button></div>',
    'Predict the piece count at depth 4. Each piece creates three smaller pieces, while the filled area is multiplied by 3/4.');
  const depth = get('depth'), play = get('play');
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  function triangle(a, b, c, level) {
    if (level === 0) {
      ctx.beginPath();
      ctx.moveTo(...a);
      ctx.lineTo(...b);
      ctx.lineTo(...c);
      ctx.closePath();
      ctx.fill();
      return;
    }
    const ab = mid(a, b), bc = mid(b, c), ca = mid(c, a);
    triangle(a, ab, ca, level - 1);
    triangle(ab, b, bc, level - 1);
    triangle(ca, bc, c, level - 1);
  }
  function draw() {
    const n = +depth.value;
    grid(ctx);
    ctx.fillStyle = palette.blue;
    triangle([320, 29], [114, 386], [526, 386], n);
    get('depth-out').value = n;
    get('reading').textContent = (3 ** n).toLocaleString('en') + ' pieces · ' +
      (100 * .75 ** n).toFixed(1) + '% area remains';
    get('step').disabled = n === +depth.max;
  }
  function stop() {
    clearInterval(animation);
    animation = 0;
    play.textContent = 'Play steps';
  }
  const next = () => { depth.value = Math.min(+depth.max, +depth.value + 1); draw(); };
  depth.oninput = () => { stop(); draw(); };
  get('step').onclick = () => { stop(); next(); };
  get('reset').onclick = () => { stop(); depth.value = 0; draw(); };
  play.onclick = () => {
    if (animation) { stop(); return; }
    if (depth.value === depth.max) { depth.value = 0; draw(); }
    play.textContent = 'Pause';
    animation = setInterval(() => {
      next();
      if (depth.value === depth.max) stop();
    }, 650);
  };
  draw();
}

const renderLab = { transform, dice, fractal, sampling, jump, rgb, collision, easing };
function show() {
  cancelAnimationFrame(visualFrame);
  clearInterval(animation);
  animation = 0;
  const requested = Number(location.hash.slice(1));
  current = Number.isInteger(requested) && requested >= 1 && requested <= slides.length ? requested - 1 : 0;
  const slide = slides[current];
  get('motion').hidden = Boolean(slide.lab);
  if (slide.cover) cover();
  else if (slide.lab) renderLab[slide.lab](slide);
  else lesson(slide);
  document.title = slide.cover ? slide.title : slide.title + ' · Digital Worlds';
  get('prev').disabled = current === 0;
  get('next').disabled = current === slides.length - 1;
  get('position').textContent = (current + 1) + ' / ' + slides.length + ' · ' + slide.chapter;
  get('progress').max = slides.length;
  get('progress').value = current + 1;
  window.scrollTo(0, 0);
}

function go(offset) {
  const next = current + offset;
  if (next >= 0 && next < slides.length) location.hash = String(next + 1);
}
get('prev').onclick = () => go(-1);
get('next').onclick = () => go(1);
const motion = get('motion');
function motionLabel() {
  motion.textContent = motionEnabled ? 'Pause visuals' : 'Play visuals';
  motion.setAttribute('aria-pressed', String(motionEnabled));
}
motion.onclick = () => { motionEnabled = !motionEnabled; motionLabel(); if (!slides[current].lab) show(); };
motionLabel();
get('contents').onclick = () => dialog.showModal();
get('chapters').innerHTML = [{ chapter: 'Introduction', number: 1 }, ...chapters]
  .map(({ chapter, number }) => '<a href="#' + number + '">' + chapter + '</a>').join('');
get('chapters').onclick = event => { if (event.target.closest('a')) dialog.close(); };
const full = get('full');
full.hidden = !document.fullscreenEnabled;
full.onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    full.textContent = 'Fullscreen unavailable';
  }
};
document.addEventListener('fullscreenchange', () => {
  full.textContent = document.fullscreenElement ? 'Exit fullscreen' : 'Fullscreen';
});
document.addEventListener('keydown', event => {
  if (dialog.open || event.altKey || event.ctrlKey || event.metaKey ||
      event.target.closest('input, textarea, select, [contenteditable]')) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight' ||
      (event.key === ' ' && !event.target.closest('button, a, summary'))) {
    event.preventDefault();
    go(event.key === 'ArrowLeft' ? -1 : 1);
  }
});
window.addEventListener('hashchange', show);
show();

function dot(ctx, x, y, color, radius = 8) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

function lessonMotion(chapter) {
  const ctx = get('lesson-art').getContext('2d');
  animate(t => {
    grid(ctx);
    if (chapter === 'Pixels') {
      for (let x = 0; x < 15; x++) for (let y = 0; y < 9; y++) {
        const value = .35 + .3 * Math.sin(x * .8 + y * .5 - t * 1.4);
        ctx.fillStyle = 'rgba(146,223,202,' + value + ')';
        ctx.fillRect(25 + x * 40, 30 + y * 40, 34, 34);
      }
    } else if (chapter === 'Geometry') {
      const corners = [[-90,-90],[90,-90],[90,90],[-90,90]];
      path(ctx, corners.map(([x,y]) => [320+x,210+y]), palette.blue, 4, true);
      const c = Math.cos(t), s = Math.sin(t);
      path(ctx, corners.map(([x,y]) => [320+x*c-y*s,210+x*s+y*c]), palette.green, 5, true);
    } else if (chapter === 'Chance') {
      for (let i = 0; i < 11; i++) {
        const height = 28 * (6 - Math.abs(5-i));
        ctx.fillStyle = i === 5 ? palette.orange : palette.green;
        ctx.fillRect(46 + i*50, 350-height, 22, height);
      }
      const i = Math.floor(t * 3) % 11;
      dot(ctx,57+i*50,330-28*(6-Math.abs(5-i)),palette.blue);
    } else if (chapter === 'Patterns') {
      const level = Math.floor(t * 1.4) % 5;
      paintFractal(ctx, [320,45], [140,357], [500,357], level);
    } else {
      const points = Array.from({ length: 101 }, (_, i) => [50 + i*5.4, 350 - 720*(i/100)*(1-i/100)]);
      path(ctx, points, palette.blue, 4);
      const i = Math.floor(t * 32) % 101;
      dot(ctx,...points[i],palette.orange,11);
    }
  });
}

function paintFractal(ctx, a, b, c, level) {
  if (!level) {
    ctx.fillStyle = palette.blue;
    ctx.beginPath();
    ctx.moveTo(...a);
    ctx.lineTo(...b);
    ctx.lineTo(...c);
    ctx.fill();
    return;
  }
  const mid = (u, v) => [(u[0]+v[0])/2, (u[1]+v[1])/2];
  const ab = mid(a,b), bc = mid(b,c), ca = mid(c,a);
  paintFractal(ctx,a,ab,ca,level-1);
  paintFractal(ctx,ab,b,bc,level-1);
  paintFractal(ctx,ca,bc,c,level-1);
}

function sampling(slide) {
  const ctx = labShell(slide, slider('resolution', 'Samples per row', 4, 40, 10) +
    '<div class="tools"><button id="sample-play" class="primary">Animate signal</button><button id="sample-reset">Reset</button></div>',
    'Try a grid of 4 and a grid of 40. Compare how well the colors represent the original signal.');
  const input = get('resolution'), play = get('sample-play');
  let phase = 0;
  function color(x,y) {
    const value = (1 + Math.sin(24*x + 7*y + phase)) / 2;
    return 'rgb(' + Math.round(35 + 145*value) + ',' + Math.round(64 + 161*value) + ',141)';
  }
  function draw() {
    ctx.clearRect(0,0,640,420);
    const n = +input.value, cell = 280/n;
    for (let i=0;i<140;i++) for (let j=0;j<90;j++) {
      ctx.fillStyle = color(i/140,j/90);
      ctx.fillRect(24+2*i,50+2*j,2,2);
    }
    for (let i=0;i<n;i++) for (let j=0;j<n;j++) {
      ctx.fillStyle = color((i+.5)/n,(j+.5)/n);
      ctx.fillRect(336+i*cell,50+j*180/n,cell-.5,180/n-.5);
    }
    ctx.font = '17px system-ui';
    ctx.fillStyle = '#f7f3eb';
    ctx.fillText('Fine reference',24,273);
    ctx.fillText('Sampled grid',336,273);
    get('resolution-out').value = n;
    get('reading').textContent = n + ' × ' + n + ' samples = ' + n*n;
  }
  function stop() { clearInterval(animation); animation = 0; play.textContent = 'Animate signal'; }
  play.onclick = () => {
    if (animation) { stop(); return; }
    play.textContent = 'Pause';
    animation = setInterval(() => { phase += .3; draw(); }, reducedMotion ? 180 : 90);
  };
  input.oninput = draw;
  get('sample-reset').onclick = () => { stop(); phase=0; input.value=input.defaultValue; draw(); };
  draw();
}

function jump(slide) {
  const ctx = labShell(slide, slider('speed','Upward speed (m/s)',3,12,8) +
    slider('gravity','Gravity (m/s²)',3,16,10) +
    '<div class="tools"><button id="launch" class="primary">Launch</button><button id="jump-reset">Reset</button></div>',
    'Horizontal speed stays at 4 m/s. Lower gravity and predict what happens to airtime and range.');
  const speed=get('speed'), gravity=get('gravity'), launch=get('launch');
  let time=0;
  function draw() {
    const v=+speed.value, g=+gravity.value, duration=2*v/g;
    const distance=4*duration, height=v*v/(2*g);
    const scale=15;
    const location=t=>[56+4*t*scale,385-(v*t-g*t*t/2)*scale];
    grid(ctx);
    path(ctx,[[25,385],[623,385]],palette.blue,2);
    path(ctx,Array.from({length:101},(_,i)=>location(duration*i/100)),palette.green,3);
    dot(ctx,...location(Math.min(time,duration)),palette.orange,10);
    get('speed-out').value=v;
    get('gravity-out').value=g;
    get('reading').textContent=duration.toFixed(2)+' s in air · '+distance.toFixed(2)+' m range · '+height.toFixed(2)+' m peak';
    return duration;
  }
  function stop() {clearInterval(animation); animation=0; launch.textContent='Launch';}
  launch.onclick=()=>{
    if(animation){stop();return;}
    time=0; launch.textContent='Pause';
    const start=performance.now();
    animation=setInterval(()=>{
      time=(performance.now()-start)/1000;
      if(time>=draw()){stop();launch.textContent='Launch again';}
    },reducedMotion?150:32);
  };
  [speed,gravity].forEach(input=>input.oninput=()=>{stop();time=0;draw();});
  get('jump-reset').onclick=()=>{stop();time=0;speed.value=speed.defaultValue;gravity.value=gravity.defaultValue;draw();};
  draw();
}

function rgb(slide) {
  const keys=['red','green','blue'];
  const ctx=labShell(slide, keys.map((key,i)=>slider(key,key[0].toUpperCase()+key.slice(1),0,255,[40,180,210][i])).join('') +
    '<div class="tools"><button id="sweep" class="primary">Animate colors</button><button id="rgb-reset">Reset</button></div>',
    'Set red and green to 255 and blue to 0. What color does additive mixing produce?');
  const inputs=keys.map(get), sweep=get('sweep');
  function draw() {
    const values=inputs.map(input=>+input.value);
    grid(ctx);
    const hex='#'+values.map(value=>value.toString(16).padStart(2,'0')).join('').toUpperCase();
    ctx.fillStyle=hex;
    ctx.fillRect(70,50,500,245);
    for(let i=0;i<3;i++){
      const channel=[0,0,0]; channel[i]=values[i];
      ctx.fillStyle='rgb('+channel.join(',')+')';
      ctx.fillRect(70+170*i,320,160,50);
      get(keys[i]+'-out').value=values[i];
    }
    get('reading').textContent='RGB ('+values.join(', ')+') · '+hex;
  }
  function stop(){clearInterval(animation);animation=0;sweep.textContent='Animate colors';}
  sweep.onclick=()=>{
    if(animation){stop();return;}
    let phase=0;
    sweep.textContent='Pause';
    animation=setInterval(()=>{
      phase+=.08;
      inputs.forEach((input,i)=>input.value=Math.round(127.5+127.5*Math.sin(phase+i*2*Math.PI/3)));
      draw();
    },reducedMotion?180:45);
  };
  inputs.forEach(input=>input.oninput=()=>{stop();draw();});
  get('rgb-reset').onclick=()=>{stop();inputs.forEach(input=>input.value=input.defaultValue);draw();};
  draw();
}

function collision(slide) {
  const ctx=labShell(slide, slider('circle-x','Center x',50,590,440) +
    slider('circle-y','Center y',50,370,230) + slider('radius','Moving radius',20,90,52) +
    '<div class="tools"><button id="collision-reset">Reset</button></div>',
    'Compare the center distance with the sum of the radii. Try moving the orange circle until the numbers match.');
  const canvas=get('art'), x=get('circle-x'), y=get('circle-y'), radius=get('radius');
  canvas.classList.add('drag');
  function draw(){
    const a=+x.value,b=+y.value,r=+radius.value;
    const distance=Math.hypot(a-215,b-210), limit=74+r;
    const touching=distance<=limit;
    grid(ctx);
    dot(ctx,215,210,touching?'#557846':'#3e6e72',74);
    dot(ctx,a,b,'#9b644e',r);
    path(ctx,[[215,210],[a,b]],touching?palette.green:palette.orange,3);
    dot(ctx,215,210,palette.blue,5);
    dot(ctx,a,b,palette.orange,5);
    [x,y,radius].forEach(input=>get(input.id+'-out').value=input.value);
    get('reading').textContent=(touching?'Collision':'Separate')+' · Distance '+distance.toFixed(1)+' · Sum of radii '+limit;
  }
  let pointer=null;
  function move(event){
    if(event.pointerId!==pointer) return;
    const bounds=canvas.getBoundingClientRect();
    const update=(input,value)=>input.value=Math.round(Math.max(+input.min,Math.min(+input.max,value)));
    update(x,(event.clientX-bounds.left)*640/bounds.width);
    update(y,(event.clientY-bounds.top)*420/bounds.height);
    draw();
  }
  canvas.onpointerdown=event=>{
    if(pointer!==null) return;
    pointer=event.pointerId;canvas.setPointerCapture(pointer);move(event);
  };
  canvas.onpointermove=move;
  canvas.onlostpointercapture=()=>{pointer=null;};
  [x,y,radius].forEach(input=>input.oninput=draw);
  get('collision-reset').onclick=()=>{[x,y,radius].forEach(input=>input.value=input.defaultValue);draw();};
  draw();
}

function easing(slide) {
  const ctx=labShell(slide,slider('time','Elapsed time (%)',0,100,0) +
    '<div class="tools"><button id="race" class="primary">Run race</button><button id="race-reset">Reset</button></div>',
    'Pause at 25%, then try 75%. Which dot leads at each moment? Both finish together.');
  const input=get('time'), run=get('race');
  function draw(){
    const t=+input.value/100, smooth=t*t*(3-2*t);
    grid(ctx);
    ctx.font='18px system-ui';ctx.fillStyle='#f7f3eb';
    ctx.fillText('Linear',60,89);ctx.fillText('Smoothstep',60,249);
    path(ctx,[[60,136],[580,136]],palette.blue,3);
    path(ctx,[[60,296],[580,296]],palette.blue,3);
    dot(ctx,60+520*t,136,palette.green,13);
    dot(ctx,60+520*smooth,296,palette.orange,13);
    get('time-out').value=input.value+'%';
    get('reading').textContent='Distance traveled · Linear '+Math.round(100*t)+'% · Smoothstep '+Math.round(100*smooth)+'%';
  }
  function stop(){clearInterval(animation);animation=0;run.textContent='Run race';}
  input.oninput=()=>{stop();draw();};
  run.onclick=()=>{
    if(animation){stop();return;}
    if(+input.value===100)input.value=0;
    const initial=+input.value,start=performance.now();
    run.textContent='Pause';
    animation=setInterval(()=>{
      input.value=Math.min(100,Math.round(initial+(performance.now()-start)/36));
      draw();if(+input.value===100)stop();
    },reducedMotion?160:32);
  };
  get('race-reset').onclick=()=>{stop();input.value=0;draw();};
  draw();
}
