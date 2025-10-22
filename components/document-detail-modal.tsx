"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { DocumentSummary } from "./document-summary"
import type { Document } from "@/lib/types"

interface DocumentDetailModalProps {
  document: Document | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function DocumentDetailModal({ document, open, onOpenChange }: DocumentDetailModalProps) {
  if (!document) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Document Details</DialogTitle>
        </DialogHeader>
        <DocumentSummary document={document} />
      </DialogContent>
    </Dialog>
  )
}
