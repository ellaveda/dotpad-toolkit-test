/**
 * Converted touchout's 'messageDisplay.js' to typescript
 */

export function packPixelsToHex(pixels: Uint8Array<ArrayBuffer>, displayW: number, displayH: number, numRows: number) : string{
    const nibbles = new Uint8Array(displayW * numRows);
    for (let y = 0; y < displayH; y++) {
        const band = Math.floor(y / 4);
        const bit = y % 4;
        for (let x = 0; x < displayW; x++) {
            if (pixels[y * displayW + x]) {
                var nibblehere = nibbles[(x^1) + band * displayW]; // added workaround for possible undef map key
                if (nibblehere) {
                    nibbles[(x^1) + band * (displayW)] = (nibblehere |= (1 << bit));
                }
            }
        }
    }
    return Array.from(nibbles, (n) => n.toString(16).toUpperCase()).join('');
}