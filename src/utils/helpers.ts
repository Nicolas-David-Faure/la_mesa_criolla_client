// Generate a unique user ID
export const generateUserId = (): string => {
  return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

// Generate a unique room ID
export const generateRoomId = (): string => {
  return `room_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

// Format timestamp to relative time
export const formatRelativeTime = (timestamp: Date): string => {
  const now = new Date();
  const diffInMinutes = Math.floor((now.getTime() - timestamp.getTime()) / 60000);
  
  if (diffInMinutes < 1) return 'Ahora';
  if (diffInMinutes < 60) return `Hace ${diffInMinutes}m`;
  
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `Hace ${diffInHours}h`;
  
  const diffInDays = Math.floor(diffInHours / 24);
  return `Hace ${diffInDays}d`;
};

// Validate username
export const validateUsername = (username: string): { isValid: boolean; error?: string } => {
  if (!username.trim()) {
    return { isValid: false, error: 'El nombre de usuario no puede estar vacío' };
  }
  
  if (username.length < 2) {
    return { isValid: false, error: 'El nombre de usuario debe tener al menos 2 caracteres' };
  }
  
  if (username.length > 20) {
    return { isValid: false, error: 'El nombre de usuario no puede tener más de 20 caracteres' };
  }
  
  if (!/^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑ\s]+$/.test(username)) {
    return { isValid: false, error: 'El nombre de usuario solo puede contener letras, números y espacios' };
  }
  
  return { isValid: true };
};

// Validate room name
export const validateRoomName = (roomName: string): { isValid: boolean; error?: string } => {
  if (!roomName.trim()) {
    return { isValid: false, error: 'El nombre de la sala no puede estar vacío' };
  }
  
  if (roomName.length < 3) {
    return { isValid: false, error: 'El nombre de la sala debe tener al menos 3 caracteres' };
  }
  
  if (roomName.length > 30) {
    return { isValid: false, error: 'El nombre de la sala no puede tener más de 30 caracteres' };
  }
  
  return { isValid: true };
};

// Debounce function
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

// Throttle function
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

// Copy to clipboard
export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error('Error copying to clipboard:', error);
    return false;
  }
};

// Get random color for user avatars
export const getRandomColor = (): string => {
  const colors = [
    '#f56565', '#ed8936', '#ecc94b', '#48bb78',
    '#38b2ac', '#4299e1', '#667eea', '#9f7aea',
    '#ed64a6', '#f687b3', '#fc8181', '#fbb6ce'
  ];
  return colors[Math.floor(Math.random() * colors.length)];
};

// Format file size
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};
