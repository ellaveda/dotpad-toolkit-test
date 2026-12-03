import { packPixelsToHex } from './touchout-code/packPixelsToHex.js';

export function deviceDimension(device: object): {displayW: number, displayH: number}{
    return {
        displayW: device.numberCellColumns * 2,
        displayH: device.numberCellRows * 4
    };
}

export function sendGraphicToDeivce()