/**
 * Converted touchout's 'graphicsDisplay.js' to typescript
 */
import { packPixelsToHex } from './packPixelsToHex.js';

export function graphicsDimensions(device: any): {displayW: number, displayH: number}{ //made device any type to avoid error message
    return {
        displayW: device.numberCellColumns * 2,
        displayH: device.numberCellRows * 4
    };
}

export function sendGraphicToDevice(sdk: any, DisplayMode: any, device: any, pixels: Uint8Array<ArrayBuffer>): void{ //not sure what type pixels is, the rest should be objects but that prompted errors
    const numCols = device.numberCellColumns;
    const numRows = device.numberCellRows;
    const {displayW, displayH} = graphicsDimensions(device);
    const hex = packPixelsToHex(pixels, displayW, displayH, numRows);
    const zeros = '00'.repeat(numCols*numRows);
    sdk.displayGraphicData(zeros, device, DisplayMode.GraphicMode);
    sdk.displayGraphicData(hex, device, DisplayMode.GraphicMode);
    //TODO -- INSERT TEST PRINT HERE
}