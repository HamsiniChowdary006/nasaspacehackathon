"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Brain,
  Target,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Settings,
  Download,
  Play,
  Pause,
  RotateCcw,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface PatternResult {
  id: string
  type: "anomaly" | "pattern" | "feature"
  confidence: number
  x: number
  y: number
  width: number
  height: number
  description: string
  category: string
  timestamp: Date
  metadata?: {
    brightness?: number
    contrast?: number
    texture?: string
    similarity?: number
  }
}

interface AnalysisJob {
  id: string
  name: string
  status: "running" | "completed" | "failed" | "queued"
  progress: number
  startTime: Date
  endTime?: Date
  resultsCount: number
  analysisType: string
}

interface PatternDiscoveryPanelProps {
  imageUrl: string
  onPatternSelect: (pattern: PatternResult) => void
  onAnalysisComplete: (results: PatternResult[]) => void
}

const ANALYSIS_TYPES = [
  { id: "anomaly", name: "Anomaly Detection", description: "Find unusual or unexpected features" },
  { id: "similarity", name: "Similarity Analysis", description: "Identify similar patterns and structures" },
  { id: "edge", name: "Edge Detection", description: "Detect boundaries and structural features" },
  { id: "texture", name: "Texture Analysis", description: "Analyze surface patterns and textures" },
  { id: "brightness", name: "Brightness Analysis", description: "Identify brightness variations and hotspots" },
  { id: "clustering", name: "Feature Clustering", description: "Group similar features together" },
]

const MOCK_RESULTS: PatternResult[] = [
  {
    id: "1",
    type: "anomaly",
    confidence: 0.92,
    x: 45.2,
    y: 32.1,
    width: 8.5,
    height: 6.2,
    description: "Unusual bright spot with irregular shape",
    category: "Brightness Anomaly",
    timestamp: new Date(),
    metadata: { brightness: 0.95, contrast: 0.78 },
  },
  {
    id: "2",
    type: "pattern",
    confidence: 0.87,
    x: 23.8,
    y: 67.4,
    width: 12.3,
    height: 9.1,
    description: "Repeating spiral structure",
    category: "Geometric Pattern",
    timestamp: new Date(),
    metadata: { texture: "spiral", similarity: 0.89 },
  },
  {
    id: "3",
    type: "feature",
    confidence: 0.94,
    x: 78.5,
    y: 15.7,
    width: 15.2,
    height: 11.8,
    description: "Crater-like circular formation",
    category: "Geological Feature",
    timestamp: new Date(),
    metadata: { brightness: 0.45, contrast: 0.82 },
  },
]

export function PatternDiscoveryPanel({ imageUrl, onPatternSelect, onAnalysisComplete }: PatternDiscoveryPanelProps) {
  const [selectedAnalysis, setSelectedAnalysis] = useState("anomaly")
  const [sensitivity, setSensitivity] = useState([75])
  const [minConfidence, setMinConfidence] = useState([70])
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisProgress, setAnalysisProgress] = useState(0)
  const [results, setResults] = useState<PatternResult[]>([])
  const [jobs, setJobs] = useState<AnalysisJob[]>([])
  const [selectedResult, setSelectedResult] = useState<PatternResult | null>(null)
  const [showAdvanced, setShowAdvanced] = useState(false)

  const startAnalysis = async () => {
    setIsAnalyzing(true)
    setAnalysisProgress(0)
    setResults([])

    // Create new job
    const newJob: AnalysisJob = {
      id: Date.now().toString(),
      name: `${ANALYSIS_TYPES.find((t) => t.id === selectedAnalysis)?.name} - ${new Date().toLocaleTimeString()}`,
      status: "running",
      progress: 0,
      startTime: new Date(),
      resultsCount: 0,
      analysisType: selectedAnalysis,
    }

    setJobs((prev) => [newJob, ...prev])

    // Simulate analysis progress
    const progressInterval = setInterval(() => {
      setAnalysisProgress((prev) => {
        const newProgress = prev + Math.random() * 15
        if (newProgress >= 100) {
          clearInterval(progressInterval)
          setIsAnalyzing(false)

          // Filter mock results based on confidence threshold
          const filteredResults = MOCK_RESULTS.filter((result) => result.confidence * 100 >= minConfidence[0])
          setResults(filteredResults)
          onAnalysisComplete(filteredResults)

          // Update job status
          setJobs((prev) =>
            prev.map((job) =>
              job.id === newJob.id
                ? {
                    ...job,
                    status: "completed" as const,
                    progress: 100,
                    endTime: new Date(),
                    resultsCount: filteredResults.length,
                  }
                : job,
            ),
          )

          return 100
        }
        return newProgress
      })
    }, 200)
  }

  const stopAnalysis = () => {
    setIsAnalyzing(false)
    setAnalysisProgress(0)
  }

  const resetAnalysis = () => {
    setResults([])
    setAnalysisProgress(0)
    setSelectedResult(null)
  }

  const handleResultClick = (result: PatternResult) => {
    setSelectedResult(result)
    onPatternSelect(result)
  }

  const getResultIcon = (type: PatternResult["type"]) => {
    switch (type) {
      case "anomaly":
        return <AlertTriangle className="h-4 w-4" />
      case "pattern":
        return <TrendingUp className="h-4 w-4" />
      case "feature":
        return <Target className="h-4 w-4" />
    }
  }

  const getResultColor = (type: PatternResult["type"]) => {
    switch (type) {
      case "anomaly":
        return "text-orange-600 bg-orange-100"
      case "pattern":
        return "text-blue-600 bg-blue-100"
      case "feature":
        return "text-green-600 bg-green-100"
    }
  }

  const getJobStatusIcon = (status: AnalysisJob["status"]) => {
    switch (status) {
      case "running":
        return <Clock className="h-4 w-4 animate-spin" />
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "failed":
        return <AlertTriangle className="h-4 w-4 text-red-600" />
      case "queued":
        return <Clock className="h-4 w-4 text-yellow-600" />
    }
  }

  return (
    <Card className="w-80 h-full flex flex-col">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg flex items-center gap-2">
              <Brain className="h-5 w-5" />
              Pattern Discovery
            </CardTitle>
            <CardDescription>AI-powered analysis of space imagery</CardDescription>
          </div>
          <Button variant="outline" size="sm" onClick={() => setShowAdvanced(!showAdvanced)}>
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col gap-4 p-4 pt-0">
        <Tabs defaultValue="analyze" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="analyze">Analyze</TabsTrigger>
            <TabsTrigger value="results">Results ({results.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="analyze" className="space-y-4">
            {/* Analysis Type Selection */}
            <div>
              <Label className="text-sm font-medium mb-2 block">Analysis Type</Label>
              <Select value={selectedAnalysis} onValueChange={setSelectedAnalysis}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ANALYSIS_TYPES.map((type) => (
                    <SelectItem key={type.id} value={type.id}>
                      <div>
                        <div className="font-medium">{type.name}</div>
                        <div className="text-xs text-muted-foreground">{type.description}</div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Basic Controls */}
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium mb-2 block">Sensitivity: {sensitivity[0]}%</Label>
                <Slider
                  value={sensitivity}
                  onValueChange={setSensitivity}
                  min={10}
                  max={100}
                  step={5}
                  className="w-full"
                />
                <p className="text-xs text-muted-foreground mt-1">Higher sensitivity detects more subtle patterns</p>
              </div>

              <div>
                <Label className="text-sm font-medium mb-2 block">Min Confidence: {minConfidence[0]}%</Label>
                <Slider
                  value={minConfidence}
                  onValueChange={setMinConfidence}
                  min={50}
                  max={95}
                  step={5}
                  className="w-full"
                />
                <p className="text-xs text-muted-foreground mt-1">Only show results above this confidence level</p>
              </div>
            </div>

            {/* Advanced Settings */}
            {showAdvanced && (
              <Card className="p-3 bg-muted/50">
                <h4 className="text-sm font-medium mb-2">Advanced Settings</h4>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span>Multi-scale Analysis</span>
                    <Badge variant="outline">Enabled</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Edge Enhancement</span>
                    <Badge variant="outline">Auto</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Noise Reduction</span>
                    <Badge variant="outline">Medium</Badge>
                  </div>
                </div>
              </Card>
            )}

            {/* Analysis Progress */}
            {isAnalyzing && (
              <Card className="p-3 bg-primary/5">
                <div className="flex items-center gap-2 mb-2">
                  <Brain className="h-4 w-4 animate-pulse text-primary" />
                  <span className="text-sm font-medium">Analyzing Image...</span>
                </div>
                <Progress value={analysisProgress} className="mb-2" />
                <p className="text-xs text-muted-foreground">Processing {Math.round(analysisProgress)}% complete</p>
              </Card>
            )}

            {/* Control Buttons */}
            <div className="flex gap-2">
              {!isAnalyzing ? (
                <Button onClick={startAnalysis} className="flex-1">
                  <Play className="h-4 w-4 mr-2" />
                  Start Analysis
                </Button>
              ) : (
                <Button onClick={stopAnalysis} variant="outline" className="flex-1 bg-transparent">
                  <Pause className="h-4 w-4 mr-2" />
                  Stop
                </Button>
              )}
              <Button onClick={resetAnalysis} variant="outline" size="sm">
                <RotateCcw className="h-4 w-4" />
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="results" className="flex-1">
            <ScrollArea className="h-full">
              {results.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Brain className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">No patterns discovered yet</p>
                  <p className="text-xs">Run an analysis to find patterns</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {results.map((result) => (
                    <Card
                      key={result.id}
                      className={cn(
                        "p-3 cursor-pointer transition-all hover:shadow-md",
                        selectedResult?.id === result.id && "ring-2 ring-primary",
                      )}
                      onClick={() => handleResultClick(result)}
                    >
                      <div className="flex items-start gap-3">
                        <div className={cn("p-1 rounded-full", getResultColor(result.type))}>
                          {getResultIcon(result.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="outline" className="text-xs">
                              {result.category}
                            </Badge>
                            <Badge variant="secondary" className="text-xs">
                              {Math.round(result.confidence * 100)}%
                            </Badge>
                          </div>
                          <p className="text-sm font-medium line-clamp-2">{result.description}</p>
                          <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                            <span>
                              Position: {result.x.toFixed(1)}, {result.y.toFixed(1)}
                            </span>
                          </div>
                          {result.metadata && (
                            <div className="flex flex-wrap gap-1 mt-2">
                              {result.metadata.brightness && (
                                <Badge variant="outline" className="text-xs">
                                  Brightness: {Math.round(result.metadata.brightness * 100)}%
                                </Badge>
                              )}
                              {result.metadata.texture && (
                                <Badge variant="outline" className="text-xs">
                                  {result.metadata.texture}
                                </Badge>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </ScrollArea>
          </TabsContent>
        </Tabs>

        {/* Analysis History */}
        {jobs.length > 0 && (
          <div className="pt-4 border-t">
            <div className="flex items-center justify-between mb-2">
              <Label className="text-sm font-medium">Recent Analysis</Label>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="ghost" size="sm">
                    View All
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Analysis History</DialogTitle>
                    <DialogDescription>View all pattern discovery jobs</DialogDescription>
                  </DialogHeader>
                  <ScrollArea className="h-64">
                    <div className="space-y-2">
                      {jobs.map((job) => (
                        <Card key={job.id} className="p-3">
                          <div className="flex items-center gap-2 mb-1">
                            {getJobStatusIcon(job.status)}
                            <span className="text-sm font-medium">{job.name}</span>
                          </div>
                          <div className="text-xs text-muted-foreground">
                            <p>Started: {job.startTime.toLocaleString()}</p>
                            {job.endTime && <p>Completed: {job.endTime.toLocaleString()}</p>}
                            <p>Results: {job.resultsCount}</p>
                          </div>
                          {job.status === "running" && <Progress value={job.progress} className="mt-2" />}
                        </Card>
                      ))}
                    </div>
                  </ScrollArea>
                </DialogContent>
              </Dialog>
            </div>
            <div className="space-y-1">
              {jobs.slice(0, 2).map((job) => (
                <div key={job.id} className="flex items-center gap-2 text-xs">
                  {getJobStatusIcon(job.status)}
                  <span className="flex-1 truncate">{job.name}</span>
                  <Badge variant="outline" className="text-xs">
                    {job.resultsCount}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Export Results */}
        {results.length > 0 && (
          <div className="pt-4 border-t">
            <Button variant="outline" size="sm" className="w-full bg-transparent">
              <Download className="h-3 w-3 mr-2" />
              Export Results
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
