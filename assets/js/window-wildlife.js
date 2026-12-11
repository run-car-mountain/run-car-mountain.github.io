// Foreground flight in painting coordinates. Each row gives the arrival time,
// two Bézier handles and the end point. The two identical positions are the rest.
const flight = [
    [0,    0,   0,    0,   0,  -55, 330],
    [2,  122, 102,  270, 495,  464, 450],
    [4,  658, 405,  683, 181,  936, 234],
    [6, 1189, 287, 1230, 389, 1432, 249],
    [8, 1634, 109, 1671,  61, 1742,  91],
    [9, 1777, 106, 1774, 126, 1783, 126],
    [12.4, 1783, 126, 1783, 126, 1783, 126],
    [13.1, 1786, 126, 1790, 63, 1840, 71],
    [14.5, 1940, 87, 1954, 222, 2085, 147]
];

const { sin, cos, PI } = Math;
const ease = n => {
    const u = Math.min(1, Math.max(0, n));
    return u*u*(3-2*u);
};

function position(t) {
    const i = flight.findIndex(row => row[0] > t);
    const a = flight[i-1], b = flight[i];
    const u = (t-a[0])/(b[0]-a[0]), v = 1-u;
    return [1, 2].map(k => v*v*v*a[k+4] + 3*v*v*u*b[k] + 3*v*u*u*b[k+2] + u*u*u*b[k+4]);
}

// Each wing hinges along the body. Project the span into the picture plane
// from slightly above, so the two sides separate as the butterfly opens up.
const path = d => window.Path2D && new Path2D(d);
const hind = path('M1 0 C-9 -1 -26 3 -25 12 L-22 12 Q-20 18 -25 23 Q-21 25 -17 19 Q-11 24 -4 17 Z');
const fore = path('M0 0 Q-9 10 -10 23 C-7 29 13 38 20 34 C24 31 16 7 0 0 Z');
const cells = path('M1 3 Q-4 11 -7 21 L2 25 Z M3 4 L4 25 L11 26 Q11 15 3 4 M7 7 Q13 17 13 24 L16 22 Q14 13 7 7');
const markings = path('M-6 24 L1 27 L-2 28 Z M5 28 L10 29 L8 31 Z M14 27 L17 24 L18 28 Z M14 30 L18 30 L17 32 Z');
const body = path('M-14 3 Q-13 1 -4 -1 Q0 -5 5 -2 C9 -7 12 1 6 1 Q2 4 -3 2 Q-13 6 -14 3');
const feelers = path('M7 -2 Q11 -8 17 -8 M7 -2 Q10 -9 14 -11');
const legs = path('M-1 0 L-4 4 L-8 7 M2 0 L1 4 L0 6 M4 0 L8 3 L9 5');

function wings(ctx, side, angle, bank) {
    ctx.save();
    const span = side*cos(angle);
    ctx.transform(1, 0, .38*span, -sin(angle) + bank*span, 0, 0);
    ctx.fillStyle = '#14232a';
    ctx.fill(hind);
    ctx.fillStyle = side > 0 ? '#158c91' : '#126073';
    ctx.beginPath();
    ctx.ellipse(-13, 10, 9, 5, -.57, 0, PI*2);
    ctx.fill();
    ctx.fillStyle = '#ff9150';
    for (const [x,y] of [[-19,13],[-15,16],[-11,18]]) {
        ctx.beginPath();
        ctx.arc(x,y,1.35,0,PI*2);
        ctx.fill();
    }
    ctx.fillStyle = '#162630';
    ctx.fill(fore);
    ctx.fillStyle = side > 0 ? '#62f0d7' : '#26beb9';
    ctx.fill(cells);
    ctx.fillStyle = '#fff2c5';
    ctx.fill(markings);
    ctx.restore();
}

export function butterfly(ctx, time) {
    const t = time % 21;
    if (t >= flight[flight.length-1][0]) return;
    const [x,y] = position(t);
    const flying = ease((9-t)*1.6) + ease((t-12.4)*3);
    const beat = 2*PI*4.8*t + .9*sin(4*t);
    const glide = ease((sin(t*5.2)-.48)*2.1);
    const flap = .55 + (.94-.51*glide)*cos(beat);
    const fold = 1.24 + .18*sin(3.2*t) - .56*ease(cos(3.6*t));
    const angle = fold + (flap-fold)*flying;
    ctx.save();
    if (flying < 1) {
        ctx.fillStyle = 'rgba(80,30,15,' + .42*(1-flying) + ')';
        ctx.beginPath();
        ctx.ellipse(1782, 133, 13, 1.8, -.11, 0, 2*PI);
        ctx.fill();
    }
    ctx.translate(x + 5*flying*sin(t*7), y + flying*(11*sin(t*8) + 2*sin(beat)));
    ctx.rotate(-.08 + flying*(.26*sin(t*2.9) + .09*cos(t*6.6)));
    const bank = .37 + .31*flying*sin(t*3.1);
    wings(ctx, -1, angle, bank);
    ctx.strokeStyle = ctx.fillStyle = '#15232a';
    ctx.lineWidth = 1.15;
    ctx.stroke(feelers);
    ctx.stroke(legs);
    ctx.fill(body);
    wings(ctx, 1, angle, bank);
    ctx.restore();
}

// Gulls glide through the central pane in a loose formation. Their wing tips
// lag behind the elbows on the upstroke.
const pane = path('M525 25 H1599 V225 H525 Z');
const flock = [[0,0,1],[49,-15,.82],[71,18,.94],[113,-24,.72],[160,-15,.66]];
export function birds(ctx, time) {
    const x = 1620 - 70*(time % 27);
    if (x < 330) return;
    ctx.save();
    ctx.clip(pane);
    ctx.fillStyle = '#42596a';
    flock.forEach(([lag, height, size], i) => {
        const t = time + i*1.7;
        const beat = t*(11+i*.5);
        const lift = ease(.5+sin(t*1.8));
        const elbow = -3 + 3*lift*sin(beat);
        const tip = -2 + 8*lift*sin(beat-.55);
        ctx.save();
        ctx.translate(x+lag+6*sin(t), 98+height+15*sin(.6*time)+6*sin(t*.85)+elbow*.35);
        ctx.scale(size,size);
        ctx.rotate(.1*sin(t));
        ctx.globalAlpha = .85*size;
        ctx.beginPath();
        ctx.moveTo(-14,tip);
        ctx.quadraticCurveTo(-7,elbow-4,0,-1);
        ctx.quadraticCurveTo(6,elbow-3,12,tip+1);
        ctx.quadraticCurveTo(5,elbow,1,1.5);
        ctx.lineTo(-2,1.4);
        ctx.quadraticCurveTo(-8,elbow,-14,tip);
        ctx.fill();
        ctx.restore();
    });
    ctx.restore();
}
