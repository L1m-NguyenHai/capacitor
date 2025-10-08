export interface Photo {
  id: string;
  title: string;
  filePath: string;
  webPath: string;
  createdAt: string;
  kept: boolean;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
  duration?: number;
}