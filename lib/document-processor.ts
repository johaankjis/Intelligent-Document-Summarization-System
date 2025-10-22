import type { Document, DocumentType } from "./types"

export async function processDocument(file: File): Promise<Partial<Document>> {
  // Simulate file processing
  const content = await extractTextFromFile(file)
  const wordCount = content.split(/\s+/).length

  // Call AI summarization API
  const response = await fetch("/api/summarize", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      content,
      fileName: file.name,
    }),
  })

  if (!response.ok) {
    throw new Error("Failed to process document")
  }

  const result = await response.json()

  return {
    summary: result.summary,
    keyPoints: result.keyPoints,
    sentiment: result.sentiment,
    confidence: result.confidence,
    wordCount,
  }
}

async function extractTextFromFile(file: File): Promise<string> {
  // For demo purposes, return mock content based on file type
  // In production, this would use proper document parsing libraries
  const fileType = getFileType(file.name)

  const mockContent = {
    pdf: `This is a sample PDF document containing important business information. 
    The document discusses quarterly financial results, market analysis, and strategic initiatives. 
    Key metrics show positive growth trends across all major business segments. 
    The company has exceeded expectations and is well-positioned for continued success.`,
    docx: `This document outlines the compliance requirements and audit findings. 
    All major compliance standards have been met with minor recommendations for improvement. 
    The organization demonstrates strong commitment to regulatory adherence. 
    Corrective actions have been implemented for all identified issues.`,
    txt: `Technical documentation for the new AI-powered features. 
    The system uses advanced machine learning algorithms for document analysis. 
    Integration with cloud services ensures scalability and reliability. 
    Security measures include encryption and comprehensive audit logging.`,
    md: `# Project Overview\n\nThis markdown document contains project specifications and requirements. 
    The project aims to deliver innovative solutions using cutting-edge technology. 
    Timeline and resource allocation have been carefully planned. 
    Success metrics and KPIs are clearly defined.`,
  }

  return mockContent[fileType] || mockContent.txt
}

function getFileType(fileName: string): DocumentType {
  const extension = fileName.split(".").pop()?.toLowerCase()
  switch (extension) {
    case "pdf":
      return "pdf"
    case "docx":
      return "docx"
    case "md":
      return "md"
    default:
      return "txt"
  }
}
