// c:/Users/DG/Desktop/chat-web/src/socket/socket.js
import { io } from 'socket.io-client';

const URL = import.meta.env.VITE_SOCKET_URL;

// Singleton socket instance, autoConnect is false by default
// so we can connect only when we have the token
export const socket = io(URL, {
  autoConnect: false,
  reconnection: true,
  reconnectionAttempts: 5,
  reconnectionDelay: 1000,
});
