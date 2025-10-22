"use client"

import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { FileText, CheckCircle2, AlertCircle, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"
import type { DocumentStatus } from "@/lib/types"

interface UploadProgressProps {
  fileName: string
  status: DocumentStatus
  progress: number
}

export function UploadProgress({ fileName, status, progress }: UploadProgressProps) {
  const getStatusIcon = () => {
    switch (status) {
      case "pending":
        return <FileText className="h-5 w-5 text-muted-foreground" />
      case "processing":
        return <Loader2 className="h-5 w-5 text-primary animate-spin" />
      case "completed":
        return <CheckCircle2 className="h-5 w-5 text-accent" />
      case "failed":
        return <AlertCircle className="h-5 w-5 text-destructive" />
    }
  }

  const getStatusText = () => {
    switch (status) {
      case "pending":
        return "Pending"
      case "processing":
        return "Processing..."
      case "completed":
        return "Completed"
      case "failed":
        return "Failed"
    }
  }

  const getStatusColor = () => {
    switch (status) {
      case "pending":
        return "text-muted-foreground"
      case "processing":
        return "text-primary"
      case "completed":
        return "text-accent"
      case "failed":
        return "text-destructive"
    }
  }

  return (
    <Card className="p-4">
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          {getStatusIcon()}
          <div className="flex-1 min-w-0">
            <p className="font-medium truncate">{fileName}</p>
            <p className={cn("text-sm", getStatusColor())}>{getStatusText()}</p>
          </div>
        </div>
        {status === "processing" && <Progress value={progress} className="h-2" />}
      </div>
    </Card>
  )
}
