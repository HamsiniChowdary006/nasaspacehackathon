"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Brain, TrendingUp, AlertTriangle, Target, Zap, Database, Calendar, Download } from "lucide-react"
import Link from "next/link"

interface DiscoveryResult {
  id: string
  title: string
  description: string
  imageUrl: string
  confidence: number
  type: "anomaly" | "pattern" | "feature"
  discoveredAt: Date
  location: string
  instrument: string
  analysisType: string
}

const MOCK_DISCOVERIES: DiscoveryResult[] = [
  {
    id: "1",
    title: "Unusual Spiral Structure in NGC 4258",
    description: "AI detected an anomalous spiral arm pattern that deviates from typical galactic structure models",
    imageUrl: "/deep-space-nebula-stars-galaxy.jpg",
    confidence: 0.94,
    type: "anomaly",
    discoveredAt: new Date("2024-01-20"),
    location: "NGC 4258 Galaxy",
    instrument: "Hubble Space Telescope",
    analysisType: "Geometric Pattern Analysis",
  },
  {
    id: "2",
    title: "Recurring Dust Devil Patterns on Mars",
    description: "Pattern recognition identified seasonal dust devil formations in Amazonis Planitia",
    imageUrl: "/mars-surface-rover-landscape.jpg",
    confidence: 0.87,
    type: "pattern",
    discoveredAt: new Date("2024-01-18"),
    location: "Amazonis Planitia, Mars",
    instrument: "Mars Reconnaissance Orbiter",
    analysisType: "Temporal Pattern Analysis",
  },
  {
    id: "3",
    title: "Previously Unknown Crater Chain",
    description: "Feature detection algorithm identified a linear crater chain suggesting impact fragmentation",
    imageUrl: "/mars-surface-rover-landscape.jpg",
    confidence: 0.91,
    type: "feature",
    discoveredAt: new Date("2024-01-15"),
    location: "Chryse Planitia, Mars",
    instrument: "Mars Global Surveyor",
    analysisType: "Geological Feature Detection",
  },
]

export default function PatternsPage() {
  const [selectedType, setSelectedType] = useState<string>("all")

  const filteredDiscoveries =
    selectedType === "all" ? MOCK_DISCOVERIES : MOCK_DISCOVERIES.filter((d) => d.type === selectedType)

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "anomaly":
        return <AlertTriangle className="h-4 w-4" />
      case "pattern":
        return <TrendingUp className="h-4 w-4" />
      case "feature":
        return <Target className="h-4 w-4" />
      default:
        return <Brain className="h-4 w-4" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "anomaly":
        return "text-orange-600 bg-orange-100"
      case "pattern":
        return "text-blue-600 bg-blue-100"
      case "feature":
        return "text-green-600 bg-green-100"
      default:
        return "text-gray-600 bg-gray-100"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">Pattern Discovery Gallery</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Explore AI-discovered patterns, anomalies, and features in NASA's space imagery
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Discoveries</CardTitle>
              <Brain className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2,847</div>
              <p className="text-xs text-muted-foreground">+12% from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Anomalies Found</CardTitle>
              <AlertTriangle className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">342</div>
              <p className="text-xs text-muted-foreground">High confidence detections</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pattern Matches</CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,205</div>
              <p className="text-xs text-muted-foreground">Recurring structures identified</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">New Features</CardTitle>
              <Target className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,300</div>
              <p className="text-xs text-muted-foreground">Previously unknown objects</p>
            </CardContent>
          </Card>
        </div>

        {/* Filter Tabs */}
        <Tabs value={selectedType} onValueChange={setSelectedType} className="w-full mb-8">
          <TabsList className="grid w-full grid-cols-4 max-w-md mx-auto">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="anomaly" className="flex items-center gap-1">
              <AlertTriangle className="h-3 w-3" />
              Anomalies
            </TabsTrigger>
            <TabsTrigger value="pattern" className="flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              Patterns
            </TabsTrigger>
            <TabsTrigger value="feature" className="flex items-center gap-1">
              <Target className="h-3 w-3" />
              Features
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Discovery Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
          {filteredDiscoveries.map((discovery) => (
            <Card key={discovery.id} className="group hover:shadow-lg transition-all">
              <div className="aspect-video relative overflow-hidden rounded-t-lg">
                <img
                  src={discovery.imageUrl || "/placeholder.svg"}
                  alt={discovery.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-4 left-4">
                  <Badge className={getTypeColor(discovery.type)}>
                    <div className="flex items-center gap-1">
                      {getTypeIcon(discovery.type)}
                      {discovery.type}
                    </div>
                  </Badge>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center justify-between text-white text-sm">
                    <span>Confidence: {Math.round(discovery.confidence * 100)}%</span>
                    <Progress value={discovery.confidence * 100} className="w-20 h-2 bg-white/20" />
                  </div>
                </div>
              </div>

              <CardHeader>
                <CardTitle className="text-lg line-clamp-2">{discovery.title}</CardTitle>
                <CardDescription className="text-sm line-clamp-3">{discovery.description}</CardDescription>
              </CardHeader>

              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    <span>Discovered {discovery.discoveredAt.toLocaleDateString()}</span>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Database className="h-3 w-3" />
                    <span>{discovery.instrument}</span>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    <Badge variant="outline" className="text-xs">
                      {discovery.location}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {discovery.analysisType}
                    </Badge>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button size="sm" className="flex-1" asChild>
                      <Link href="/explore">
                        <Zap className="h-3 w-3 mr-1" />
                        Explore
                      </Link>
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <Card className="p-8 bg-primary/5">
            <div className="max-w-2xl mx-auto">
              <Brain className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h2 className="text-2xl font-bold mb-4">Discover Your Own Patterns</h2>
              <p className="text-muted-foreground mb-6">
                Use our AI-powered pattern discovery tools to analyze space imagery and uncover hidden structures
              </p>
              <Button size="lg" asChild>
                <Link href="/explore">
                  <Brain className="mr-2 h-5 w-5" />
                  Start Pattern Analysis
                </Link>
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
