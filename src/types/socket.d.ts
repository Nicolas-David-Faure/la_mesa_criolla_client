declare module 'socket.io-client' {
  export interface Socket {
    connect(): void;
    disconnect(): void;
    emit(event: string, ...args: any[]): void;
    on(event: string, callback: (...args: any[]) => void): void;
    off(event: string, callback?: (...args: any[]) => void): void;
    close(): void;
  }

  export function io(url: string, options?: any): Socket;
  export function connect(url: string, options?: any): Socket;
}
