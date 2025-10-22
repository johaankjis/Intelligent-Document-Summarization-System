import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileText } from "lucide-react"
import type { Document } from "@/lib/types"
import { formatRelativeTime } from "@/lib/utils"

interface RecentDocumentsProps {
  documents: Document[]
}

export function RecentDocuments({ documents }: RecentDocumentsProps) {
  const recentDocs = documents.slice(0, 5)

  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold">Recent Documents</h3>
          <p className="text-sm text-muted-foreground mt-1">Latest processed documents</p>
        </div>
        <div className="space-y-3">
          {recentDocs.map((doc) => (
            <div key={doc.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
              <div className="rounded-md bg-primary/10 p-2 mt-0.5">
                <FileText className="h-4 w-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{doc.title}</p>
                <p className="text-sm text-muted-foreground">{formatRelativeTime(doc.uploadedAt)}</p>
              </div>
              <Badge variant="secondary" className="uppercase flex-shrink-0">
                {doc.type}
              </Badge>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}
