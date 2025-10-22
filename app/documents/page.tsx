"use client"

import { useState } from "react"
import { DocumentsTable } from "@/components/documents-table"
import { DocumentDetailModal } from "@/components/document-detail-modal"
import { mockDocuments } from "@/lib/mock-data"
import type { Document } from "@/lib/types"
import { FileText } from "lucide-react"

export default function DocumentsPage() {
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  const handleViewDocument = (document: Document) => {
    setSelectedDocument(document)
    setModalOpen(true)
  }

  return (
    <div className="container mx-auto py-8 px-4 space-y-8">
      <div className="flex items-center gap-3">
        <div className="rounded-lg bg-primary/10 p-2.5">
          <FileText className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-balance">Document Library</h1>
          <p className="text-muted-foreground mt-1">Browse and manage your processed documents</p>
        </div>
      </div>

      <DocumentsTable documents={mockDocuments} onViewDocument={handleViewDocument} />

      <DocumentDetailModal document={selectedDocument} open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  )
}
