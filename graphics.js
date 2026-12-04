/**
 * Converted touchout's 'graphicsDisplay.js' to typescript
 */
import { packPixelsToHex } from './packPixelsToHex.ts';
export function graphicsDimensions(device) {
    return {
        displayW: device.numberCellColumns * 2,
        displayH: device.numberCellRows * 4
    };
}
export function sendGraphicToDevice(sdk, DisplayMode, device, pixels) {
    const numCols = device.numberCellColumns;
    const numRows = device.numberCellRows;
    const { displayW, displayH } = graphicsDimensions(device);
    const hex = packPixelsToHex(pixels, displayW, displayH, numRows);
    const zeros = '00'.repeat(numCols * numRows);
    sdk.displayGraphicData(zeros, device, DisplayMode.GraphicMode);
    sdk.displayGraphicData(hex, device, DisplayMode.GraphicMode);
}
