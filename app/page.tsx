"use client"

import { useState } from "react"
import { MetricsCard } from "@/components/metrics-card"
import { ProcessingChart } from "@/components/processing-chart"
import { RecentDocuments } from "@/components/recent-documents"
import { DocumentUpload } from "@/components/document-upload"
import { UploadProgress } from "@/components/upload-progress"
import { DocumentSummary } from "@/components/document-summary"
import { Button } from "@/components/ui/button"
import { mockAnalytics, mockProcessingStats, mockDocuments } from "@/lib/mock-data"
import { processDocument } from "@/lib/document-processor"
import type { Document, DocumentStatus } from "@/lib/types"
import { FileText, CheckCircle2, Clock, TrendingUp, BarChart3 } from "lucide-react"
import Link from "next/link"

export default function Home() {
  const [uploadingFile, setUploadingFile] = useState<{
    name: string
    status: DocumentStatus
    progress: number
  } | null>(null)
  const [processedDocument, setProcessedDocument] = useState<Document | null>(null)

  const handleUpload = async (file: File) => {
    // Start upload
    setUploadingFile({
      name: file.name,
      status: "pending",
      progress: 0,
    })

    // Simulate upload progress
    setTimeout(() => {
      setUploadingFile((prev) => (prev ? { ...prev, status: "processing", progress: 30 } : null))
    }, 500)

    setTimeout(() => {
      setUploadingFile((prev) => (prev ? { ...prev, progress: 60 } : null))
    }, 1500)

    try {
      // Process document
      const result = await processDocument(file)

      setTimeout(() => {
        setUploadingFile((prev) => (prev ? { ...prev, progress: 100 } : null))
      }, 2500)

      // Create document object
      const newDocument: Document = {
        id: Date.now().toString(),
        title: file.name,
        type: file.name.endsWith(".pdf")
          ? "pdf"
          : file.name.endsWith(".docx")
            ? "docx"
            : file.name.endsWith(".md")
              ? "md"
              : "txt",
        status: "completed",
        uploadedAt: new Date(),
        processedAt: new Date(),
        fileSize: file.size,
        processingTime: 180 + Math.floor(Math.random() * 100),
        ...result,
      }

      setTimeout(() => {
        setUploadingFile((prev) => (prev ? { ...prev, status: "completed" } : null))
        setProcessedDocument(newDocument)
      }, 3000)
    } catch (error) {
      console.error("[v0] Upload error:", error)
      setUploadingFile((prev) => (prev ? { ...prev, status: "failed" } : null))
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-primary p-2">
                <FileText className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold">DocuSummarize AI</h1>
                <p className="text-sm text-muted-foreground">Intelligent Document Analysis</p>
              </div>
            </div>
            <nav className="flex gap-2">
              <Button variant="ghost" asChild>
                <Link href="/">Dashboard</Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link href="/documents">Documents</Link>
              </Button>
            </nav>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricsCard
            title="Total Documents"
            value={mockAnalytics.totalDocuments}
            description="All time"
            icon={FileText}
            trend={{ value: 12, isPositive: true }}
          />
          <MetricsCard
            title="Processed"
            value={mockAnalytics.processedDocuments}
            description="Successfully analyzed"
            icon={CheckCircle2}
            trend={{ value: 8, isPositive: true }}
          />
          <MetricsCard
            title="Avg Processing Time"
            value={`${mockAnalytics.averageProcessingTime}s`}
            description="Per document"
            icon={Clock}
          />
          <MetricsCard
            title="Success Rate"
            value={`${mockAnalytics.successRate}%`}
            description="Processing accuracy"
            icon={TrendingUp}
            trend={{ value: 5, isPositive: true }}
          />
        </div>

        {/* Upload Section */}
        <div className="grid lg:grid-cols-2 gap-6">
          <DocumentUpload onUpload={handleUpload} />
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-semibold">Processing Status</h2>
            </div>
            {uploadingFile ? (
              <UploadProgress
                fileName={uploadingFile.name}
                status={uploadingFile.status}
                progress={uploadingFile.progress}
              />
            ) : (
              <div className="border-2 border-dashed rounded-lg p-12 text-center text-muted-foreground">
                Upload a document to see processing status
              </div>
            )}
          </div>
        </div>

        {/* Processed Document Result */}
        {processedDocument && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-accent" />
              <h2 className="text-xl font-semibold">Analysis Complete</h2>
            </div>
            <DocumentSummary document={processedDocument} />
          </div>
        )}

        {/* Charts and Recent */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <ProcessingChart data={mockProcessingStats} />
          </div>
          <RecentDocuments documents={mockDocuments} />
        </div>
      </main>
    </div>
  )
}
