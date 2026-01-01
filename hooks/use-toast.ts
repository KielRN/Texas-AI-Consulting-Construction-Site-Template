"use client"

import { toast as sonnerToast } from "sonner"

// This is a bridge adapter that makes existing code work with Sonner
// instead of the shadcn/ui toast implementation

type ToastProps = {
  title?: React.ReactNode
  description?: React.ReactNode
  variant?: "default" | "destructive"
  duration?: number
  action?: React.ReactNode
}

function toast(props: ToastProps) {
  const { title, description, variant, action, duration } = props

  if (variant === "destructive") {
    sonnerToast.error(title as string, {
      description: description,
      duration: duration || 5000,
      action: action ? { label: action as string, onClick: () => {} } : undefined
    })
  } else {
    sonnerToast(title as string, {
      description: description,
      duration: duration || 5000,
      action: action ? { label: action as string, onClick: () => {} } : undefined
    })
  }

  // Return stub methods for compatibility
  return {
    id: Math.random().toString(),
    dismiss: () => {},
    update: () => {}
  }
}

function useToast() {
  return {
    toast,
    dismiss: (id?: string) => {
      if (id) {
        sonnerToast.dismiss(id)
      } else {
        sonnerToast.dismiss()
      }
    }
  }
}

export { useToast, toast }
