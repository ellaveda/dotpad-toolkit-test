//adapted from touchout-org, cada11y, baekjunjoo's dotpuzzle, and the dotpad sdk sample code
import { DotPadSDK, DotPadScanner, DisplayMode, DataCodes } from './DotPadSDK-3.0.0.js';
import { sendTextToDevice } from './messages.ts';
import { sendGraphicToDevice, graphicsDimensions } from './graphics.ts';
import { drawLinePixels } from './rasterizer.ts';
//import type {EmptyObject} from './emptyObject.ts'; <- used for troubleshotting empty function object
const sdk = new DotPadSDK();
const scanner = new DotPadScanner();
const device = null;
/**
 * Bluetooth Connection
*/
async function bleConnectDotPad() {
    const bleDevice = await scanner.startBleScan();
    if (!bleDevice)
        return null;
    return sdk.connectBleDevice(bleDevice);
}
const blebutton = document.getElementById("BleButton");
blebutton.addEventListener('click', async () => {
    blebutton.disabled = true;
    try {
        const device = await bleConnectDotPad();
    }
    catch (error) {
        console.error('Request failed: ', error);
    }
    finally {
        blebutton.disabled = false;
    }
});
/**
 * USB Connection
*/
async function usbConnectDotPad() {
    const usbDevice = await scanner.startUsbScan();
    if (!usbDevice)
        return null;
    return sdk.connectUsbDevice(usbDevice);
}
const usbbutton = document.getElementById("USBButton");
usbbutton.addEventListener('click', async () => {
    usbbutton.disabled = true;
    try {
        const device = await usbConnectDotPad();
    }
    catch (error) {
        console.error('Request failed: ', error);
    }
    finally {
        usbbutton.disabled = false;
    }
});
/**
 * Disconnection
*/
function disconnectDotPad(device) {
    if (device)
        sdk.disconnect(device);
}
/**
 * Keypress Manager -- TODO: something is very wrong with the typing here
*/
function watchDotPad(sdk, DataCodes, onDisconnected = () => { }, onConnectFailed = () => { }, onKey = () => { }, onKeyDown = () => { }, onKeyUp = () => { }) {
    sdk.setCallBack((device, dataCode) => {
        if (dataCode === DataCodes.Connected)
            onConnected && onConnected(device);
        else if (dataCode === DataCodes.Disconnected)
            onDisconnected && onDisconnected();
        else if (dataCode === DataCodes.ConnectedFail)
            onConnectFailed && onConnectFailed();
    }, (device, keyCode, msg) => {
        onKey && onKey(device, keyCode, msg);
    }, (device, dotPadKey, dotKeyBinary) => {
        onKeyDown && onKeyDown(device, dotPadKey, dotKeyBinary);
    }, (device, dotPadKey, dotKeyBinary) => {
        onKeyUp && onKeyUp(device, dotPadKey, dotKeyBinary);
    });
}
function onConnected(device) {
    sendTextToDevice(sdk, DisplayMode, device, 'Connected');
    const { displayW, displayH } = graphicsDimensions(device);
    const pixels = new Uint8Array(displayW * displayH);
    drawLinePixels(pixels, displayW, displayH, 0, 0, displayW - 1, displayH - 1);
    sendGraphicToDevice(sdk, DisplayMode, device, pixels);
}
watchDotPad(sdk, DataCodes);
