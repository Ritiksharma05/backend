import { useEffect, useCallback } from 'react';
import {
  getSocket,
  onServiceCreated,
  onServiceUpdated,
  onServiceDeleted,
  onBookingCreated,
  onBookingUpdated,
  onBookingDeleted,
  onMessageReceived,
  onMessageUpdated,
  onMessageDeleted,
  onContentUpdated
} from '../api/socket';

export const useSocket = () => {
  useEffect(() => {
    const socket = getSocket();
    return () => {
      // Cleanup handled by individual hooks
    };
  }, []);
};

export const useServicesSocket = (onUpdate) => {
  useEffect(() => {
    const cleanupCreated = onServiceCreated((data) => {
      console.log('Service created:', data);
      if (onUpdate) onUpdate('created', data);
    });

    const cleanupUpdated = onServiceUpdated((data) => {
      console.log('Service updated:', data);
      if (onUpdate) onUpdate('updated', data);
    });

    const cleanupDeleted = onServiceDeleted((data) => {
      console.log('Service deleted:', data);
      if (onUpdate) onUpdate('deleted', data);
    });

    return () => {
      cleanupCreated();
      cleanupUpdated();
      cleanupDeleted();
    };
  }, [onUpdate]);
};

export const useBookingsSocket = (onUpdate) => {
  useEffect(() => {
    const cleanupCreated = onBookingCreated((data) => {
      console.log('Booking created:', data);
      if (onUpdate) onUpdate('created', data);
    });

    const cleanupUpdated = onBookingUpdated((data) => {
      console.log('Booking updated:', data);
      if (onUpdate) onUpdate('updated', data);
    });

    const cleanupDeleted = onBookingDeleted((data) => {
      console.log('Booking deleted:', data);
      if (onUpdate) onUpdate('deleted', data);
    });

    return () => {
      cleanupCreated();
      cleanupUpdated();
      cleanupDeleted();
    };
  }, [onUpdate]);
};

export const useMessagesSocket = (onUpdate) => {
  useEffect(() => {
    const cleanupReceived = onMessageReceived((data) => {
      console.log('Message received:', data);
      if (onUpdate) onUpdate('received', data);
    });

    const cleanupUpdated = onMessageUpdated((data) => {
      console.log('Message updated:', data);
      if (onUpdate) onUpdate('updated', data);
    });

    const cleanupDeleted = onMessageDeleted((data) => {
      console.log('Message deleted:', data);
      if (onUpdate) onUpdate('deleted', data);
    });

    return () => {
      cleanupReceived();
      cleanupUpdated();
      cleanupDeleted();
    };
  }, [onUpdate]);
};

export const useContentSocket = (onUpdate) => {
  useEffect(() => {
    const cleanupUpdated = onContentUpdated((data) => {
      console.log('Content updated:', data);
      if (onUpdate) onUpdate('updated', data);
    });

    return () => {
      cleanupUpdated();
    };
  }, [onUpdate]);
};

export default {
  useSocket,
  useServicesSocket,
  useBookingsSocket,
  useMessagesSocket,
  useContentSocket
};