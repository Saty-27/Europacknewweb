"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setIo = setIo;
exports.getIo = getIo;
/**
 * A handle on the socket.io server for code that runs outside server.ts.
 *
 * The controller that publishes a QR profile needs to tell connected viewers,
 * but importing server.ts from a controller would be a cycle. server.ts calls
 * setIo() once at boot instead.
 */
let io = null;
function setIo(instance) {
    io = instance;
}
/** Null before boot completes, so callers must handle that. */
function getIo() {
    return io;
}
