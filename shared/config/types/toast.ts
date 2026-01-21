export interface Toast {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title?: string
  message: string
  duration?: number
  isVisible?: boolean
}

export interface ToastState {
  toasts: Toast[]
}
