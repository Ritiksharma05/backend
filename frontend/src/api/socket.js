import { io } from 'socket.io-client';

const SOCKET_URL = 'http://localhost:5000';

let socket = null;

export const initializeSocket = () => {
  if (socket) return socket;
  
  socket = io(SOCKET_URL, {
    transports: ['websocket', 'polling'],
    reconnection: true,
    reconnectionAttempts: 5,
    reconnectionDelay: 1000,
    timeout: 20000,
    autoConnect: true
  });

  socket.on('connect', () => {
    console.log('Socket connected:', socket.id);
  });

  socket.on('disconnect', (reason) => {
    console.log('Socket disconnected:', reason);
  });

  socket.on('connect_error', (error) => {
    console.error('Socket connection error:', error.message);
  });

  socket.on('reconnect', (attemptNumber) => {
    console.log('Socket reconnected after', attemptNumber, 'attempts');
  });

  return socket;
};

export const getSocket = () => {
  if (!socket) {
    return initializeSocket();
  }
  return socket;
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

// Event listeners
export const onServiceCreated = (callback) => {
  const s = getSocket();
  s.on('serviceCreated', callback);
  return () => s.off('serviceCreated', callback);
};

export const onServiceUpdated = (callback) => {
  const s = getSocket();
  s.on('serviceUpdated', callback);
  return () => s.off('serviceUpdated', callback);
};

export const onServiceDeleted = (callback) => {
  const s = getSocket();
  s.on('serviceDeleted', callback);
  return () => s.off('serviceDeleted', callback);
};

export const onBookingCreated = (callback) => {
  const s = getSocket();
  s.on('bookingCreated', callback);
  return () => s.off('bookingCreated', callback);
};

export const onBookingUpdated = (callback) => {
  const s = getSocket();
  s.on('bookingUpdated', callback);
  return () => s.off('bookingUpdated', callback);
};

export const onBookingDeleted = (callback) => {
  const s = getSocket();
  s.on('bookingDeleted', callback);
  return () => s.off('bookingDeleted', callback);
};

export const onSlotsCreated = (callback) => {
  const s = getSocket();
  s.on('slotsCreated', callback);
  return () => s.off('slotsCreated', callback);
};

export const onMessageReceived = (callback) => {
  const s = getSocket();
  s.on('messageReceived', callback);
  return () => s.off('messageReceived', callback);
};

export const onMessageUpdated = (callback) => {
  const s = getSocket();
  s.on('messageUpdated', callback);
  return () => s.off('messageUpdated', callback);
};

export const onMessageDeleted = (callback) => {
  const s = getSocket();
  s.on('messageDeleted', callback);
  return () => s.off('messageDeleted', callback);
};

export const onContentUpdated = (callback) => {
  const s = getSocket();
  s.on('contentUpdated', callback);
  return () => s.off('contentUpdated', callback);
};

export const onContentDeleted = (callback) => {
  const s = getSocket();
  s.on('contentDeleted', callback);
  return () => s.off('contentDeleted', callback);
};

export default {
  initializeSocket,
  getSocket,
  disconnectSocket,
  onServiceCreated,
  onServiceUpdated,
  onServiceDeleted,
  onBookingCreated,
  onBookingUpdated,
  onBookingDeleted,
  onSlotsCreated,
  onMessageReceived,
  onMessageUpdated,
  onMessageDeleted,
  onContentUpdated,
  onContentDeleted
};