/**
 * Converted touchout's 'rasterizer.js' to typescript
 */

export function setGridPixel(pixels: Uint8Array<ArrayBuffer>, w: number, h: number, x: number, y: number): void{
    if(x >= 0 && x < w && y >= 0 && y < h) pixels[y * w + x] = 1;
}

export function drawLinePixels(pixels: Uint8Array<ArrayBuffer>, w: number, h: number, x0: number, y0: number, x1: number, y1: number): void{
    x0 = Math.round(x0);
    y0 = Math.round(y0);
    x1 = Math.round(x1);
    y1 = Math.round(y1);

    const dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0);
    const sx = x1 > x0 ? 1: -1, sy = y1 > y0 ? 1 : -1;

    let err = dx - dy, x = x0, y = y0;
    while (true){
        setGridPixel(pixels, w, h, x, y);
        if (x === x1 && y === y1) break;
        const e2 = 2 * err;
        if (e2 > -dy) {err -= dy; x += sx; }
        if (e2 < dx) {err += dx; y += sy; }
    }
}

export function drawFilledCircle(pixels: Uint8Array<ArrayBuffer>, w: number, h: number, cx: number, cy: number, r: number): void{
    cx = Math.round(cx); cy = Math.round(cy);
    for (let dy = -r; dy <= r; dy++){
        for (let dx = -r; dx <= r; dx++){
            if (dx * dx + dy * dy <= r * r){
                setGridPixel(pixels, w, h, cx + dx, cy + dy);
            }
        }
    }
}

export function drawCursorRing(pixels: Uint8Array<ArrayBuffer>, w: number, h: number, cx: number, cy: number): void{
    cx = Math.round(cx);
    cy = Math.round(cy);
    const offsets = [
        [0, -1], [1, -1],
        [-1, 0], [2, 0],
        [-1, 1], [2, 1],
        [0, 2], [1, 2]
    ];
    for (var [dx, dy] of offsets ){
        dx = dx as number; //added to remove potential undefinedness
        dy = dy as number;
        setGridPixel(pixels, w, h, cx + dx, cy + dy);
    }
}