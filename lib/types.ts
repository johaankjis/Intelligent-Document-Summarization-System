export type DocumentStatus = "pending" | "processing" | "completed" | "failed"

export type DocumentType = "pdf" | "docx" | "txt" | "md"

export interface Document {
  id: string
  title: string
  type: DocumentType
  status: DocumentStatus
  uploadedAt: Date
  processedAt?: Date
  fileSize: number
  summary?: string
  keyPoints?: string[]
  sentiment?: "positive" | "neutral" | "negative"
  confidence?: number
  processingTime?: number
  wordCount?: number
}

export interface AnalyticsMetrics {
  totalDocuments: number
  processedDocuments: number
  averageProcessingTime: number
  totalWordCount: number
  successRate: number
  documentsToday: number
  documentsThisWeek: number
  documentsThisMonth: number
}

export interface ProcessingStats {
  date: string
  count: number
}
