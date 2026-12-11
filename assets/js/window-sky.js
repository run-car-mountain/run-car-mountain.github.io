// The main cloud bank is painted behind the wired glass. Its whites lift
// the red and green channels of the blue sky. Separate that light once,
// leaving the glass, paper grain and architecture in the stationary layer.
const x = 525, y = 52, width = 1073, height = 114;
const skyline = window.Path2D && new Path2D(
    'M525 52 H1598 V148 H1454 V84 L1458 70 L1431 61 L1399 64 L1374 80 V155 ' +
    'H1297 V139 H1280 V94 H1272 V59 H1269 V93 H1248 V131 H1237 V155 ' +
    'H966 V132 H947 V56 H944 V114 H930 V133 H916 V156 H827 V114 H822 V156 ' +
    'H681 V136 H675 V101 H668 V75 H663 V52 H658 V75 H652 V103 H646 V134 H636 V166 H525 Z'
);

function layer() {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    return canvas.getContext('2d');
}

export function cloudBank(picture) {
    const sky = layer(), clouds = layer();
    sky.drawImage(picture,-x,-y,2021,778);
    const original = sky.getImageData(0,0,width,height);
    const clear = original.data;
    const light = clouds.createImageData(width,height);
    const bank = new Float32Array(width);
    for (let row=0; row<height; row++) {
        // The blue-to-red difference falls towards the horizon. Shadows
        // from the wire darken both channels by almost the same amount.
        const blue = 50 - .119*row;
        for (let col=0; col<width; col++) {
            const i = (row*width + col)*4;
            bank[col] = clear[i+2] < 201 ? 0 : Math.max(0, clear[i]-clear[i+2]+blue);
            clear[i] -= bank[col]*1.07;
            clear[i+1] -= bank[col]*.45;
            clear[i+2] -= bank[col]*.07;
        }
        // Continue the bank across the hidden parts behind towers. Feather
        // the two ends of the strip so it can circulate indefinitely.
        for (const [a,b] of [[525,552],[633,683],[817,832],[899,970],[1233,1300],[1370,1459],[1576,1598]]) {
            for (let col=a; col<b; col++) {
                const u = (col-a)/(b-a);
                const l = a===x ? 0 : bank[a-x-1-Math.floor((col-a)*.5)];
                const r = b===x+width ? 0 : bank[b-x+Math.floor((b-col)*.5)];
                bank[col-x] = l*(1-u)**2 + r*u*u;
            }
        }
        for (let col=0; col<width; col++) {
            const i = (row*width + col)*4;
            light.data[i] = bank[col]*1.07;
            light.data[i+1] = bank[col]*.45;
            light.data[i+2] = bank[col]*.07;
            light.data[i+3] = 255;
        }
    }
    sky.putImageData(original,0,0);
    clouds.putImageData(light,0,0);
    // Add the light before scaling and clipping. Otherwise partially covered
    // edge pixels darken the sky where the strip meets the responsive image.
    const frame = layer();
    return (ctx,t) => {
        const offset = (t*2.7)%width;
        frame.globalCompositeOperation = 'source-over';
        frame.drawImage(sky.canvas,0,0);
        frame.globalCompositeOperation = 'lighter';
        frame.drawImage(clouds.canvas,offset,0);
        frame.drawImage(clouds.canvas,offset-width,0);
        ctx.save();
        ctx.clip(skyline);
        ctx.drawImage(frame.canvas,x,y);
        ctx.restore();
    };
}
