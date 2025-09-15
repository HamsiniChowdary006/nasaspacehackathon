"use client"

import type React from "react"

import { useState, useRef, useCallback, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { FeatureLabelingPanel, type FeatureLabel } from "@/components/feature-labeling-panel"
import { PatternDiscoveryPanel } from "@/components/pattern-discovery-panel"
import { ZoomIn, ZoomOut, RotateCcw, Maximize2, Download, Info, Tag, PanelRightClose, Brain } from "lucide-react"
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

interface ImageViewerProps {
  src: string
  alt: string
  title?: string
  description?: string
  metadata?: {
    date?: string
    location?: string
    instrument?: string
    resolution?: string
  }
}

export function ImageViewer({ src, alt, title, description, metadata }: ImageViewerProps) {
  const [zoom, setZoom] = useState(1)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [showInfo, setShowInfo] = useState(false)
  const [isLabelMode, setIsLabelMode] = useState(false)
  const [showLabelPanel, setShowLabelPanel] = useState(false)
  const [showPatternPanel, setShowPatternPanel] = useState(true)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [labels, setLabels] = useState<FeatureLabel[]>([])
  const [patterns, setPatterns] = useState<PatternResult[]>([])
  const [pendingLabelPosition, setPendingLabelPosition] = useState<{ x: number; y: number } | null>(null)

  const containerRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)

  const handleZoomIn = useCallback(() => {
    setZoom((prev) => Math.min(prev * 1.5, 10))
  }, [])

  const handleZoomOut = useCallback(() => {
    setZoom((prev) => Math.max(prev / 1.5, 0.1))
  }, [])

  const handleReset = useCallback(() => {
    setZoom(1)
    setPosition({ x: 0, y: 0 })
  }, [])

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (isLabelMode) return

      setIsDragging(true)
      setDragStart({
        x: e.clientX - position.x,
        y: e.clientY - position.y,
      })
    },
    [position, isLabelMode],
  )

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!isDragging) return

      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      })
    },
    [isDragging, dragStart],
  )

  const handleMouseUp = useCallback(() => {
    setIsDragging(false)
  }, [])

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault()
    const delta = e.deltaY > 0 ? 0.9 : 1.1
    setZoom((prev) => Math.max(0.1, Math.min(10, prev * delta)))
  }, [])

  const handleImageClick = useCallback(
    (e: React.MouseEvent) => {
      if (!isLabelMode || !imageRef.current) return

      const rect = imageRef.current.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * 100
      const y = ((e.clientY - rect.top) / rect.height) * 100

      setPendingLabelPosition({ x, y })
    },
    [isLabelMode],
  )

  const handleLabelAdd = useCallback(
    (labelData: Omit<FeatureLabel, "id" | "createdAt">) => {
      if (!pendingLabelPosition) return

      const newLabel: FeatureLabel = {
        ...labelData,
        id: Date.now().toString(),
        x: pendingLabelPosition.x,
        y: pendingLabelPosition.y,
        createdAt: new Date(),
      }

      setLabels((prev) => [...prev, newLabel])
      setPendingLabelPosition(null)
    },
    [pendingLabelPosition],
  )

  const handleLabelUpdate = useCallback((id: string, updates: Partial<FeatureLabel>) => {
    setLabels((prev) => prev.map((label) => (label.id === id ? { ...label, ...updates } : label)))
  }, [])

  const handleLabelDelete = useCallback((id: string) => {
    setLabels((prev) => prev.filter((label) => label.id !== id))
  }, [])

  const handlePatternSelect = useCallback(
    (pattern: PatternResult) => {
      // Center the view on the selected pattern
      const centerX = pattern.x + pattern.width / 2
      const centerY = pattern.y + pattern.height / 2

      // Calculate position to center the pattern
      if (imageRef.current && containerRef.current) {
        const imageRect = imageRef.current.getBoundingClientRect()
        const containerRect = containerRef.current.getBoundingClientRect()

        const targetX = containerRect.width / 2 - (centerX / 100) * imageRect.width * zoom
        const targetY = containerRect.height / 2 - (centerY / 100) * imageRect.height * zoom

        setPosition({ x: targetX, y: targetY })
      }
    },
    [zoom],
  )

  const handleAnalysisComplete = useCallback((results: PatternResult[]) => {
    setPatterns(results)
  }, [])

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }, [])

  const handleDownload = useCallback(() => {
    const link = document.createElement("a")
    link.href = src
    link.download = title || "nasa-image"
    link.click()
  }, [src, title])

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement)
    }

    document.addEventListener("fullscreenchange", handleFullscreenChange)
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange)
  }, [])

  const getPatternColor = (type: PatternResult["type"]) => {
    switch (type) {
      case "anomaly":
        return "border-orange-500 bg-orange-500/20"
      case "pattern":
        return "border-blue-500 bg-blue-500/20"
      case "feature":
        return "border-green-500 bg-green-500/20"
    }
  }

  return (
    <div className="w-full h-full flex">
      {/* Main Image Area */}
      <div className="flex-1 flex flex-col">
        {/* Toolbar */}
        <div className="flex items-center justify-between p-4 bg-card border-b">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleZoomIn} disabled={zoom >= 10}>
              <ZoomIn className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={handleZoomOut} disabled={zoom <= 0.1}>
              <ZoomOut className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={handleReset}>
              <RotateCcw className="h-4 w-4" />
            </Button>
            <div className="flex items-center gap-2 ml-4">
              <span className="text-sm text-muted-foreground">Zoom:</span>
              <div className="w-24">
                <Slider
                  value={[zoom]}
                  onValueChange={([value]) => setZoom(value)}
                  min={0.1}
                  max={10}
                  step={0.1}
                  className="w-full"
                />
              </div>
              <Badge variant="secondary" className="text-xs">
                {Math.round(zoom * 100)}%
              </Badge>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant={isLabelMode ? "default" : "outline"}
              size="sm"
              onClick={() => setIsLabelMode(!isLabelMode)}
            >
              <Tag className="h-4 w-4" />
              {isLabelMode ? "Exit Label Mode" : "Label Features"}
            </Button>
            <Button variant="outline" size="sm" onClick={() => setShowInfo(!showInfo)}>
              <Info className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={handleDownload}>
              <Download className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={toggleFullscreen}>
              <Maximize2 className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={() => setShowLabelPanel(!showLabelPanel)}>
              <Tag className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={() => setShowPatternPanel(!showPatternPanel)}>
              {showPatternPanel ? <PanelRightClose className="h-4 w-4" /> : <Brain className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        {/* Image Container */}
        <div
          ref={containerRef}
          className={cn(
            "flex-1 relative overflow-hidden bg-black",
            isLabelMode && "cursor-crosshair",
            isDragging && "cursor-grabbing",
            !isDragging && !isLabelMode && zoom > 1 && "cursor-grab",
          )}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onWheel={handleWheel}
        >
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{
              transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`,
              transformOrigin: "center center",
              transition: isDragging ? "none" : "transform 0.1s ease-out",
            }}
          >
            <img
              ref={imageRef}
              src={src || "/placeholder.svg"}
              alt={alt}
              className="max-w-full max-h-full object-contain select-none"
              draggable={false}
              onLoad={() => setImageLoaded(true)}
              onClick={handleImageClick}
            />

            {/* Feature Labels */}
            {imageLoaded &&
              labels.map((label) => (
                <div
                  key={label.id}
                  className="absolute pointer-events-none"
                  style={{
                    left: `${label.x}%`,
                    top: `${label.y}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <div className="flex items-center gap-1">
                    <div className={cn("w-3 h-3 rounded-full border-2 border-white", label.color)} />
                    <Badge variant="secondary" className="text-xs bg-black/80 text-white border-white/20">
                      {label.label}
                    </Badge>
                  </div>
                </div>
              ))}

            {/* Pattern Discovery Results */}
            {imageLoaded &&
              patterns.map((pattern) => (
                <div
                  key={pattern.id}
                  className={cn("absolute border-2 pointer-events-none", getPatternColor(pattern.type))}
                  style={{
                    left: `${pattern.x}%`,
                    top: `${pattern.y}%`,
                    width: `${pattern.width}%`,
                    height: `${pattern.height}%`,
                  }}
                >
                  <div className="absolute -top-6 left-0">
                    <Badge variant="secondary" className="text-xs bg-black/80 text-white border-white/20">
                      {pattern.category} ({Math.round(pattern.confidence * 100)}%)
                    </Badge>
                  </div>
                </div>
              ))}

            {/* Pending Label Position */}
            {pendingLabelPosition && (
              <div
                className="absolute pointer-events-none animate-pulse"
                style={{
                  left: `${pendingLabelPosition.x}%`,
                  top: `${pendingLabelPosition.y}%`,
                  transform: "translate(-50%, -50%)",
                }}
              >
                <div className="w-4 h-4 rounded-full bg-primary border-2 border-white" />
              </div>
            )}
          </div>

          {/* Loading State */}
          {!imageLoaded && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Loading high-resolution image...</p>
              </div>
            </div>
          )}

          {/* Instructions */}
          {isLabelMode && (
            <div className="absolute top-4 left-4 right-4">
              <Card className="p-3 bg-primary/90 text-primary-foreground">
                <p className="text-sm font-medium">
                  {pendingLabelPosition
                    ? "Use the panel to add a label for the selected position"
                    : "Click on the image to mark a feature location"}
                </p>
              </Card>
            </div>
          )}
        </div>

        {/* Info Panel */}
        {showInfo && (title || description || metadata) && (
          <div className="p-4 bg-card border-t">
            <div className="max-w-2xl">
              {title && <h3 className="text-lg font-semibold mb-2">{title}</h3>}
              {description && <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{description}</p>}
              {metadata && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                  {metadata.date && (
                    <div>
                      <span className="font-medium text-muted-foreground">Date:</span>
                      <p className="mt-1">{metadata.date}</p>
                    </div>
                  )}
                  {metadata.location && (
                    <div>
                      <span className="font-medium text-muted-foreground">Location:</span>
                      <p className="mt-1">{metadata.location}</p>
                    </div>
                  )}
                  {metadata.instrument && (
                    <div>
                      <span className="font-medium text-muted-foreground">Instrument:</span>
                      <p className="mt-1">{metadata.instrument}</p>
                    </div>
                  )}
                  {metadata.resolution && (
                    <div>
                      <span className="font-medium text-muted-foreground">Resolution:</span>
                      <p className="mt-1">{metadata.resolution}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Side Panels */}
      <div className="flex">
        {/* Feature Labeling Panel */}
        {showLabelPanel && (
          <div className="border-l">
            <FeatureLabelingPanel
              labels={labels}
              onLabelAdd={handleLabelAdd}
              onLabelUpdate={handleLabelUpdate}
              onLabelDelete={handleLabelDelete}
              isLabelMode={isLabelMode}
              onLabelModeToggle={() => setIsLabelMode(!isLabelMode)}
            />
          </div>
        )}

        {/* Pattern Discovery Panel */}
        {showPatternPanel && (
          <div className="border-l">
            <PatternDiscoveryPanel
              imageUrl={src}
              onPatternSelect={handlePatternSelect}
              onAnalysisComplete={handleAnalysisComplete}
            />
          </div>
        )}
      </div>
    </div>
  )
}
