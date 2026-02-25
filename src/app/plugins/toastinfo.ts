
export interface ToastInfo {
    heading: string;
    content: string;
    type: ToastType;
    id? : string;
  }
  
  export enum ToastType {
    warning = 'warning',
    safe = 'safe',
    danger = 'danger'
  }
  