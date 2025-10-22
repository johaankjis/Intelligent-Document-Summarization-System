"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileText, TrendingUp, TrendingDown, Minus, CheckCircle2 } from "lucide-react"
import type { Document } from "@/lib/types"
import { formatDate, formatFileSize } from "@/lib/utils"

interface DocumentSummaryProps {
  document: Document
}

export function DocumentSummary({ document }: DocumentSummaryProps) {
  const getSentimentIcon = () => {
    switch (document.sentiment) {
      case "positive":
        return <TrendingUp className="h-4 w-4" />
      case "negative":
        return <TrendingDown className="h-4 w-4" />
      default:
        return <Minus className="h-4 w-4" />
    }
  }

  const getSentimentColor = () => {
    switch (document.sentiment) {
      case "positive":
        return "bg-accent/10 text-accent border-accent/20"
      case "negative":
        return "bg-destructive/10 text-destructive border-destructive/20"
      default:
        return "bg-muted text-muted-foreground border-border"
    }
  }

  return (
    <Card className="p-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            <div className="rounded-lg bg-primary/10 p-2.5 mt-1">
              <FileText className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-semibold text-balance">{document.title}</h3>
              <div className="flex flex-wrap items-center gap-2 mt-2 text-sm text-muted-foreground">
                <span>{formatDate(document.uploadedAt)}</span>
                <span>•</span>
                <span>{formatFileSize(document.fileSize)}</span>
                <span>•</span>
                <span>{document.wordCount?.toLocaleString()} words</span>
              </div>
            </div>
          </div>
          <Badge variant="outline" className={getSentimentColor()}>
            {getSentimentIcon()}
            <span className="ml-1.5 capitalize">{document.sentiment}</span>
          </Badge>
        </div>

        {/* Summary */}
        {document.summary && (
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Summary</h4>
            <p className="text-foreground leading-relaxed">{document.summary}</p>
          </div>
        )}

        {/* Key Points */}
        {document.keyPoints && document.keyPoints.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Key Points</h4>
            <ul className="space-y-2">
              {document.keyPoints.map((point, index) => (
                <li key={index} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                  <span className="text-foreground leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Metadata */}
        <div className="flex flex-wrap gap-4 pt-4 border-t">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Confidence:</span>
            <Badge variant="secondary">{((document.confidence || 0) * 100).toFixed(0)}%</Badge>
          </div>
          {document.processingTime && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Processing Time:</span>
              <Badge variant="secondary">{document.processingTime}s</Badge>
            </div>
          )}
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Type:</span>
            <Badge variant="secondary" className="uppercase">
              {document.type}
            </Badge>
          </div>
        </div>
      </div>
    </Card>
  )
}
