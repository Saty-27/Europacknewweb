import type { Server } from 'socket.io';

/**
 * A handle on the socket.io server for code that runs outside server.ts.
 *
 * The controller that publishes a QR profile needs to tell connected viewers,
 * but importing server.ts from a controller would be a cycle. server.ts calls
 * setIo() once at boot instead.
 */
let io: Server | null = null;

export function setIo(instance: Server) {
  io = instance;
}

/** Null before boot completes, so callers must handle that. */
export function getIo(): Server | null {
  return io;
}
