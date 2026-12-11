// The two stretches of water are separated by the railway. Follow the
// shoreline and the openings under the deck to hide arrivals and departures.
const path = d => window.Path2D && new Path2D(d);
const far = path('M615 354 H1220 V469 H802 L851 450 L800 426 L752 432 L693 412 L615 396 Z');
const near = path('M969 499 H1202 V506 H1209 V580 H969 Z M1260 499 H1481 V506 H1490 V576 L1452 584 H1252 V506 H1260 Z');
const distant = [
    { x:770, y:399, width:34, hull:path('M753 394 L759 393 L762 390 H765 V387 H767 V390 L781 392 L787 400 Q784 403 754 398 Z') },
    { x:898, y:413, width:45, hull:path('M876 407 L882 408 L884 402 L890 400 V397 H892 V400 L912 405 L916 410 H921 L919 416 Q903 417 877 412 Z') }
];
const closest = { x:1373, y:552, width:77, hull:path(
    'M1335 538 L1345 536 V532 L1356 529 V520 H1359 V526 H1366 V532 L1382 534 ' +
    'V530 H1387 V536 L1399 539 V549 L1411 550 L1406 559 Q1379 556 1336 546 Z'
) };
const { sin, cos } = Math;

// Use adjacent water for the two narrow streaks of foam that would otherwise
// stay still after their boats leave. The replacement wakes follow each hull.
export function coverWake(ctx, image, farBank) {
    ctx.save();
    ctx.clip(farBank
        ? path('M0 10 L292 42 V51 L0 20 Z')
        : path('M17 25 L133 46 L234 48 V70 L125 52 L17 36 Z'));
    ctx.drawImage(image, 0, farBank ? -13 : 24);
    ctx.restore();
}

const reaches = [
    [652,382,344,16], [861,399,157,39], [880,437,348,27],
    [996,509,183,28], [1284,509,173,47]
];

function ripples(ctx, t) {
    ctx.save();
    // Thin moving crests and blue troughs grow and disappear in place.
    for (const [left,top,width,height] of reaches) {
        for (let i=0; i<17; i++) {
            const phase = i*5.7 + left;
            const wave = t*(1+i%3*.15) + phase;
            const x = left + (i*97)%width + 13*sin(wave);
            const y = top + (i*31)%height + 1.8*cos(wave);
            const length = (12 + 8*cos(phase)) * (.56 + .44*cos(wave));
            ctx.globalAlpha = .21 + .21*cos(wave);
            ctx.fillStyle = '#467887';
            ctx.fillRect(x-length*.8, y+1.4, length*1.4, 1);
            ctx.fillStyle = '#fffdee';
            ctx.beginPath();
            ctx.moveTo(x-length,y);
            ctx.lineTo(x,y-1.2);
            ctx.lineTo(x+length,y);
            ctx.lineTo(x-length*.2,y+1);
            ctx.fill();
        }
    }
    ctx.restore();
}

function ferry(ctx, picture, boat, x, y, scale, t, direction) {
    ctx.save();
    ctx.translate(x, y + .6*sin(t*2.7));
    ctx.scale(scale,scale);
    ctx.save();
    // Normalise the wake to the vessel's length, facing right.
    ctx.scale(direction*boat.width/76, boat.width/76);
    const foam = ctx.createLinearGradient(-121,0,39,0);
    foam.addColorStop(0,'transparent');
    foam.addColorStop(.55,'rgba(250,255,255,.86)');
    foam.addColorStop(1,'rgba(250,255,255,.2)');
    ctx.fillStyle = foam;
    for (let i=-1; i<=1; i++) {
        ctx.beginPath();
        ctx.moveTo(41,7);
        ctx.quadraticCurveTo(-15,1,-120,-20+9*i+sin(t*3+i));
        ctx.lineTo(-38,-5+i*2);
        ctx.fill();
    }
    ctx.restore();
    // Reflect short, slightly offset bands of the hull directly below the waterline.
    ctx.save();
    const slope = boat===closest ? .18 : .1;
    ctx.transform(1,slope,0,1,0,0);
    const w = boat.width-3;
    const sx = picture.naturalWidth/2021, sy = picture.naturalHeight/778;
    for (let i=0; i<7; i++) {
        ctx.globalAlpha = .42 - .055*i;
        ctx.drawImage(picture, (boat.x-w/2)*sx, (boat.y-5-i*2)*sy,
            w*sx, 2*sy, -w/2+sin(t*4+i)*1.6, i*2, w, 2);
    }
    ctx.restore();
    ctx.rotate(.012*sin(t*2.1));
    ctx.translate(-boat.x,-boat.y);
    ctx.clip(boat.hull);
    ctx.drawImage(picture,0,0,2021,778);
    ctx.restore();
}

export function river(ctx, picture, t) {
    ripples(ctx,t);
    ctx.save();
    ctx.clip(far);
    // Stagger the small boats along one bend so they never overtake.
    for (const boat of distant) {
        const x = 550 + (boat.x-550 + 9*t) % 760;
        const y = 399 + (x-770)*.11 + .00046*Math.max(0,x-898)**2;
        ferry(ctx,picture,boat,x,y,1+(x-boat.x)*.001,t+boat.x,1);
    }
    ctx.restore();
    ctx.save();
    ctx.clip(near);
    const dx = 205 - (205 + t*12) % 760;
    ferry(ctx,picture,closest,closest.x+dx,closest.y+dx*.21,1+dx*.00075,t,-1);
    ctx.restore();
}
