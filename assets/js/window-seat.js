import { birds, butterfly } from './window-wildlife.js';
import { river, coverWake } from './window-river.js';
import { cloudBank } from './window-sky.js';

// Coordinates are in the original painting's 2021 × 778 space. The responsive
// image stays underneath, so an unavailable canvas or asset leaves the still intact.
const W = 2021, H = 778;
const { sin, cos, PI } = Math;
const outline = path => window.Path2D && new Path2D(path);

function glow(ctx, x, y, rx, ry, color, strength) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(rx, ry);
    const light = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    light.addColorStop(0, color);
    light.addColorStop(1, 'transparent');
    ctx.globalAlpha = strength;
    ctx.fillStyle = light;
    ctx.fillRect(-1, -1, 2, 2);
    ctx.restore();
}

// Feather the clean background strips into the painting once at load time.
async function background(src, x, y, edgeX, edgeY, bank) {
    const image = new Image();
    image.src = src;
    await image.decode();
    const patch = document.createElement('canvas');
    patch.width = image.naturalWidth;
    patch.height = image.naturalHeight;
    const ctx = patch.getContext('2d');
    ctx.drawImage(image, 0, 0);
    if (bank) coverWake(ctx, image, bank === 'far');
    ctx.globalCompositeOperation = 'destination-in';
    for (const [w,h,edge] of [[patch.width,0,edgeX], [0,patch.height,edgeY]]) {
        const fade = ctx.createLinearGradient(0, 0, w, h);
        fade.addColorStop(0, 'transparent');
        fade.addColorStop(edge, 'black');
        fade.addColorStop(1 - edge, 'black');
        fade.addColorStop(1, 'transparent');
        ctx.fillStyle = fade;
        ctx.fillRect(0, 0, patch.width, patch.height);
    }
    return {patch,x,y};
}

// Openings between the chair, armrest, window mullion, pen and lamp.
const outside = outline(
    'M552 430 H1601 V484 H723 Q718 439 678 438 L563 440 Z ' +
    'M578 460 L674 460 Q696 460 701 484 H593 Z ' +
    'M1634 430 H1874 V450 Q1843 462 1833 484 H1692 L1682 466 L1672 452 L1672 469 L1671 473 L1674 484 H1634 Z'
);
const carriages = outline(
    'M940 466 Q940 462 954 458 L969 449 Q975 444 999 444 L999 442 H1020 V444 ' +
    'H1094 L1099 446 L1104 444 H1247 L1252 446 L1258 444 H1354 V442 H1374 V444 ' +
    'Q1390 444 1397 450 L1410 459 Q1422 467 1411 472 L1398 474 H957 Q940 473 940 466 Z'
);

function train(ctx, painting, t) {
    // At t=0 the train is exactly where it was in the still. Reset out of sight.
    const dx = (t * 132 + 1070) % 2050 - 1070;
    ctx.save();
    ctx.clip(outside);
    ctx.translate(dx, 0);
    ctx.fillStyle = 'rgba(24,38,43,.62)';
    ctx.beginPath();
    ctx.ellipse(1175, 474, 241, 3.2, 0, 0, PI * 2);
    ctx.fill();
    ctx.clip(carriages);
    ctx.drawImage(painting, 0, 0, W, H);
    glow(ctx, 1411, 465, 9, 4, '#fff7b2', .9);
    glow(ctx, 945, 466, 8, 4, '#ff3521', .85);
    ctx.restore();
}

const glass = outline('M0 209 C85 211 214 222 247 244 C279 264 287 470 258 500 Q247 524 0 530 Z');
function terminal(ctx, t) {
    ctx.save();
    ctx.clip(glass);
    // A soft flyback band and occasional, local dips in the tube's brightness.
    const dip = Math.pow(Math.max(0, cos(4.3*t) * sin(2.7*t)), 8);
    const flicker = .035*sin(29*t) + .026*sin(19*t) + .19*dip;
    ctx.fillStyle = 'rgba(1, 11, 13,' + (.09 + flicker) + ')';
    ctx.fillRect(0, 200, 290, 340);
    const y = 160 + (t*115 + 130) % 440;
    const band = ctx.createLinearGradient(0, y-44, 0, y+34);
    band.addColorStop(0, 'transparent');
    band.addColorStop(.7, 'rgba(98,255,164,.21)');
    band.addColorStop(1, 'transparent');
    ctx.fillStyle = band;
    ctx.fillRect(0, y-44, 288, 78);
    ctx.fillStyle = 'rgba(113,255,151,.085)';
    for (let row = 206; row < 531; row += 4) ctx.fillRect(0, row, 275, 1);
    ctx.translate(77, 446);
    ctx.rotate(t * 1.65);
    for (let i = 0; i < 10; i++) {
        ctx.fillStyle = 'rgba(153,255,126,' + (.4-i*.038) + ')';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, 31, -(i+1)*.075, -i*.075);
        ctx.fill();
    }
    ctx.fillStyle = '#baff99';
    ctx.fillRect(0, -1, 33, 1.5);
    ctx.restore();
    glow(ctx, 340, 297, 25, 27, '#65ffbb', .42 + .17*sin(t*3));
}

// Two strands rise from the coffee. A bend travels up each strand while
// the steam widens and dissipates against the back of the chair.
function steam(ctx, t) {
    ctx.save();
    for (let i = 0; i < 2; i++) {
        const x = 426 + 27*i;
        const height = 146 - i*26;
        const haze = ctx.createLinearGradient(0, 624, 0, 624-height);
        haze.addColorStop(0, 'rgba(255,249,226,0)');
        haze.addColorStop(.17, 'rgba(255,249,226,.55)');
        haze.addColorStop(.54, 'rgba(255,249,231,.32)');
        haze.addColorStop(1, 'rgba(255,249,231,0)');
        ctx.fillStyle = haze;
        // Nested translucent strokes diffuse the edges without a canvas-wide blur.
        const points = [];
        for (let n = 0; n <= 36; n++) {
            const u = n / 36;
            const wave = u*8 - t*2.35 + i*2.3;
            const drift = u*(11 + 12*sin(t*.88+i)) + (2+12*u)*sin(wave) + 4*u*sin(1.7*wave);
            const radius = (2.5+8*u) * (.88 + .32*cos(wave*1.35));
            points.push({x: x+drift, y: 624-u*height, radius});
        }
        ctx.globalAlpha = .23 + .035*sin(t*2.1+i);
        for (const width of [.38, .68, 1, 1.36, 1.74]) {
            ctx.beginPath();
            for (const p of points) ctx.lineTo(p.x - p.radius*width, p.y);
            for (let n = points.length-1; n >= 0; n--) {
                const p = points[n];
                ctx.lineTo(p.x + p.radius*width, p.y);
            }
            ctx.fill();
        }
    }
    ctx.restore();
}

const shade = outline('M1607 332 C1613 305 1742 300 1824 308 L1850 353 C1787 359 1622 352 1607 332 Z');
function lamp(ctx, t) {
    const power = .76 + .15*sin(1.73*t) + .075*sin(3.2*t+.45) + .015*sin(7*t);
    ctx.save();
    ctx.clip(shade);
    glow(ctx, 1733, 344, 154, 56, '#ff912a', power);
    glow(ctx, 1731, 348, 91, 23, '#fff2a1', power);
    ctx.restore();
    glow(ctx, 1731, 355, 142, 73, '#ffd066', .46*power);
    // A pool on the worktop and reflected light on the pencil cup.
    glow(ctx, 1685, 645, 294, 135, '#ffb240', .39*power);
    glow(ctx, 1721, 556, 71, 85, '#ffde84', .42*power);
    glow(ctx, 1617, 611, 134, 48, '#ffe89a', .32*power);
}

function reflections(ctx, t) {
    ctx.save();
    ctx.fillStyle = '#fffdee';
    for (let i = 0; i < 32; i++) {
        const sparkle = Math.max(0, sin(t*(1.9+i%4*.39)+i*2.27));
        if (!sparkle) continue;
        const x = 1103 + 92*sin(i*8.14) + 6*sin(i+t);
        const y = (i%2 ? 507 : 391) + (i*37)%47;
        ctx.globalAlpha = .8 * sparkle * sparkle;
        ctx.fillRect(x-9*sparkle, y, 18*sparkle, 1.8);
    }
    ctx.restore();
}

export function animateWindowSeat(scene) {
    if (!scene || !window.Path2D || !window.IntersectionObserver || !window.ResizeObserver) return;
    const picture = scene.querySelector('img');
    const toggle = document.querySelector('.frame-motion');
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.setAttribute('aria-hidden', 'true');
    scene.append(canvas);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let playing = !reduced.matches;
    let visible = false;
    let backgrounds, clouds, painted = false;
    let elapsed = 0, last = 0, request = 0;

    function draw() {
        ctx.clearRect(0, 0, W, H);
        for (const {patch,x,y} of backgrounds) ctx.drawImage(patch, x, y);
        clouds(ctx, elapsed);
        birds(ctx, elapsed);
        reflections(ctx, elapsed);
        river(ctx, picture, elapsed);
        train(ctx, picture, elapsed);
        terminal(ctx, elapsed);
        steam(ctx, elapsed);
        lamp(ctx, elapsed);
        butterfly(ctx, elapsed);
        painted = true;
    }

    // Match the displayed pixels on small screens. All paths stay in painting units.
    const resize = new ResizeObserver(() => {
        const width = Math.min(W, Math.ceil(canvas.clientWidth * devicePixelRatio));
        if (!width || width === canvas.width) return;
        canvas.width = width;
        canvas.height = Math.round(width * H / W);
        ctx.setTransform(width / W, 0, 0, canvas.height / H, 0, 0);
        if (painted) draw();
    });
    canvas.width = W;
    canvas.height = H;
    resize.observe(canvas);

    function frame(now) {
        request = requestAnimationFrame(frame);
        if (now - last < 1000/30 - 1) return;
        if (last) elapsed += Math.min(now - last, 100) / 1000;
        last = now;
        draw();
    }

    function sync() {
        toggle.textContent = playing ? 'Pause' : 'Play';
        toggle.setAttribute('aria-label', toggle.textContent + ' animation');
        toggle.toggleAttribute('data-paused', !playing);
        const active = backgrounds && playing && visible && !document.hidden;
        if (active && !request) request = requestAnimationFrame(frame);
        if (!active && request) {
            cancelAnimationFrame(request);
            request = last = 0;
        }
    }

    const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
    });
    observer.observe(scene);
    document.addEventListener('visibilitychange', sync);
    toggle.addEventListener('click', () => { playing = !playing; sync(); });
    reduced.addEventListener('change', () => {
        playing = !reduced.matches;
        if (!playing) {
            ctx.clearRect(0, 0, W, H);
            painted = false;
            elapsed = 0;
        }
        sync();
    });
    Promise.all([
        picture.decode(),
        background(scene.dataset.bridge, 896, 416, .06, .18),
        background(scene.dataset.farWater, 684, 376, .13, .14, 'far'),
        background(scene.dataset.nearWater, 1256, 506, .1, .14, 'near')
    ]).then(([, ...patches]) => {
        clouds = cloudBank(picture);
        backgrounds = patches;
        toggle.hidden = false;
        sync();
    }).catch(() => { /* Keep the original painting if any image is unavailable. */ });

    return {
        moveTo(target, before) {
            // Reuse the same animation clock and canvas in the full-frame dialog.
            observer.disconnect();
            target.append(canvas);
            before.before(toggle);
            observer.observe(target);
        }
    };
}
