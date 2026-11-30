import { Check, X } from 'lucide-react'

export function SystemToast({ message, onDismiss }) {
  if (!message) return null
  return <div className="system-toast" role="status"><span><Check size={15} aria-hidden="true" /></span><p>{message}</p><button type="button" onClick={onDismiss} aria-label="Dismiss notification"><X size={15} /></button></div>
}
