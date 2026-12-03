/**
 * Converted touchout's 'messageDisplay.js' to typescript
 */

import {charToNabcc} from './touchout-code/nabcc.js';

export function truncateMessage(text: string, maxLen: number): string{
    if(text.length <= maxLen) return text;
    const cut = text.slice(0, maxLen);
    const lastSpace = cut.lastIndexOf(' ');
    return lastSpace > 0 ? cut.slice(0, lastSpace) : cut;
}

export function textToMessageHex(text: string, numCells: number): string{
    let hex = '';
    for (let i = 0; i < numCells; i++){
        const ch = i < text.length ? text[i] : ' ';
        hex += charToNabcc(ch).toString(16).padStart(2, '0').toUpperCase();
    }
    return hex;
}

export function sendTextToDevice(sdk: any, DisplayMode: any, device: any, text: string, delayMs = 0): void{
    const numCells = device.numberBrailleCellColumns;
    const zeros = '00'.repeat(numCells);
    const hex = textToMessageHex(text, numCells);
    const send = () => {
        sdk.displayTextData(zeros, device, DisplayMode.TextMode);
        sdk.displayTextData(hex, device, DisplayMode.TextMode);
    };
    if (delayMs > 0) setTimeout(send, delayMs);
    else send();
}