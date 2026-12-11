//adapted from touchout-org, cada11y, baekjunjoo's dotpuzzle, and the dotpad sdk sample code
import { DotPadSDK, DotPadScanner, DisplayMode, DataCodes, DotDevice } from './DotPadSDK-3.0.0.js';
import { sendTextToDevice, truncateMessage } from './messages.js';
import { sendGraphicToDevice, graphicsDimensions } from './graphics.js';
import { drawLinePixels } from './rasterizer.js';
//import type {EmptyObject} from './emptyObject.ts'; <- used for troubleshotting empty function object

const sdk = new DotPadSDK();
const scanner = new DotPadScanner();
var device: DotDevice | null; // fix this to be editable

/**
 * Bluetooth Connection
*/
async function bleConnectDotPad() {
    const bleDevice = await scanner.startBleScan();
    if (!bleDevice) return null;
    return sdk.connectBleDevice(bleDevice);
}

const blebutton = document.getElementById("BleButton") as HTMLButtonElement;

blebutton.addEventListener('click', async () => { //maybe change to onload
    blebutton.disabled = true;
    try {
    device = await bleConnectDotPad(); // TODO: Fix
    } catch(error){
    console.error('Request failed: ', error);
    } finally {
    blebutton.disabled = false;
    }
});

/**
 * USB Connection
*/
async function usbConnectDotPad() {
    const usbDevice = await scanner.startUsbScan();
    if (!usbDevice) return null;
    return sdk.connectUsbDevice(usbDevice);
}

const usbbutton = document.getElementById("USBButton") as HTMLButtonElement;

usbbutton.addEventListener('click', async () => {
    usbbutton.disabled = true;
    try {
    device = await usbConnectDotPad();
    } catch(error){
    console.error('Request failed: ', error);
    } finally {
    usbbutton.disabled = false;
    }
});

/**
 * Disconnection
*/
function disconnectDotPad(device: any) {
    if (device) sdk.disconnect(device);
}

/**
 * Keypress Manager -- TODO: something is very wrong with the typing here
*/
function watchDotPad(sdk: any, DataCodes: any, 
    onDisconnected: () => void = () => {}, 
    onConnectFailed: () => void = () => {}, 
    onKey: (device: any, keyCode: any, msg: any) => void = () => {}, 
    onKeyDown: (device: any, dotPadKey: any, dotKeyBinary: any) => void = () => {}, 
    onKeyUp: (device: any, dotPadKey: any, dotKeyBinary: any) => void = () => {}) {
    sdk.setCallBack(
    (device: any, dataCode: any) => {
        if (dataCode === DataCodes.Connected) onConnected && onConnected(device);
        else if (dataCode === DataCodes.Disconnected) onDisconnected && onDisconnected();
        else if (dataCode === DataCodes.ConnectedFail) onConnectFailed && onConnectFailed();
    },
    (device: any, keyCode: any, msg: any) => {
        onKey && onKey(device, keyCode, msg);
    },
    (device: any, dotPadKey: any, dotKeyBinary: any) => {
        onKeyDown && onKeyDown(device, dotPadKey, dotKeyBinary);
    },
    (device: any, dotPadKey: any, dotKeyBinary: any) => {
        onKeyUp && onKeyUp(device, dotPadKey, dotKeyBinary);
    }
    );
}

function onConnected(device: any){
    sendTextToDevice(sdk, DisplayMode, device, 'Connected');

    const { displayW, displayH } = graphicsDimensions(device);
    const pixels = new Uint8Array(displayW * displayH);
    drawLinePixels(pixels, displayW, displayH, 0, 0, displayW - 1, displayH - 1);
    sendGraphicToDevice(sdk, DisplayMode, device, pixels);
}

watchDotPad(sdk, DataCodes);
