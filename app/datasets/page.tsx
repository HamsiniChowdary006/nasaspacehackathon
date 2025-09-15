"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Search, Filter, Telescope, Camera, Calendar, Database, Download, ExternalLink, Loader2 } from "lucide-react"
import Link from "next/link"

interface Dataset {
  id: string
  name: string
  description: string
  category: string
  source: string
  imageCount: number
  dateRange: string
  resolution: string
  instruments: string[]
  locations: string[]
  keywords: string[]
  thumbnailUrl: string
  apiEndpoint: string
  documentation: string
  lastUpdated: string
  size: string
  format: string[]
}

const MOCK_DATASETS: Dataset[] = [
  {
    id: "hubble-deep-field",
    name: "Hubble Deep Field Images",
    description: "Ultra-deep space observations revealing thousands of distant galaxies",
    category: "Deep Space",
    source: "Hubble Space Telescope",
    imageCount: 2847,
    dateRange: "1995-2023",
    resolution: "Ultra High (4096x4096+)",
    instruments: ["Wide Field Camera 3", "Advanced Camera for Surveys"],
    locations: ["Deep Space", "Various Constellations"],
    keywords: ["galaxies", "deep field", "cosmology", "distant objects"],
    thumbnailUrl: "/deep-space-nebula-stars-galaxy.jpg",
    apiEndpoint: "https://api.nasa.gov/planetary/apod",
    documentation: "https://hubblesite.org/contents/articles/deep-fields",
    lastUpdated: "2024-01-15",
    size: "847 GB",
    format: ["FITS", "JPEG", "PNG"],
  },
  {
    id: "mars-surface-global",
    name: "Mars Global Surface Imagery",
    description: "Comprehensive surface mapping from multiple Mars missions",
    category: "Planetary",
    source: "Mars Reconnaissance Orbiter",
    imageCount: 15420,
    dateRange: "2006-2024",
    resolution: "High (2048x2048)",
    instruments: ["HiRISE", "CTX", "MARCI"],
    locations: ["Mars Global", "Polar Regions", "Equatorial Regions"],
    keywords: ["mars", "surface", "geology", "terrain"],
    thumbnailUrl: "/mars-surface-rover-landscape.jpg",
    apiEndpoint: "https://api.nasa.gov/mars-photos/api/v1/rovers",
    documentation: "https://mars.nasa.gov/mro/",
    lastUpdated: "2024-01-20",
    size: "2.3 TB",
    format: ["JPEG", "TIFF", "PDS"],
  },
  {
    id: "earth-landsat-global",
    name: "Landsat Global Earth Imagery",
    description: "Continuous Earth observation data spanning over 50 years",
    category: "Earth",
    source: "Landsat Program",
    imageCount: 9500000,
    dateRange: "1972-2024",
    resolution: "Medium (30m/pixel)",
    instruments: ["OLI", "TIRS", "ETM+", "TM", "MSS"],
    locations: ["Global Coverage", "All Continents", "Coastal Areas"],
    keywords: ["earth", "landsat", "environmental", "climate"],
    thumbnailUrl: "/earth-from-space-satellite-view.jpg",
    apiEndpoint: "https://api.nasa.gov/planetary/earth/imagery",
    documentation: "https://landsat.gsfc.nasa.gov/",
    lastUpdated: "2024-01-22",
    size: "15+ PB",
    format: ["GeoTIFF", "JPEG", "HDF"],
  },
  {
    id: "jwst-early-release",
    name: "James Webb Early Release Observations",
    description: "First scientific observations from the James Webb Space Telescope",
    category: "Deep Space",
    source: "James Webb Space Telescope",
    imageCount: 1247,
    dateRange: "2022-2024",
    resolution: "Ultra High (4096x4096+)",
    instruments: ["NIRCam", "MIRI", "NIRSpec", "FGS/NIRISS"],
    locations: ["Deep Space", "Exoplanets", "Star Formation Regions"],
    keywords: ["jwst", "infrared", "exoplanets", "star formation"],
    thumbnailUrl: "/deep-space-stars-nebula.jpg",
    apiEndpoint: "https://api.nasa.gov/planetary/apod",
    documentation: "https://webb.nasa.gov/",
    lastUpdated: "2024-01-18",
    size: "1.2 TB",
    format: ["FITS", "JPEG", "PNG"],
  },
  {
    id: "iss-earth-observation",
    name: "ISS Earth Observation Photography",
    description: "Astronaut photography of Earth from the International Space Station",
    category: "Earth",
    source: "International Space Station",
    imageCount: 4200000,
    dateRange: "2000-2024",
    resolution: "High (Various)",
    instruments: ["Digital Cameras", "Crew Photography"],
    locations: ["Global Coverage", "Orbital Path Coverage"],
    keywords: ["iss", "earth", "photography", "astronaut"],
    thumbnailUrl: "/earth-from-space-satellite-view.jpg",
    apiEndpoint: "https://api.nasa.gov/planetary/earth/imagery",
    documentation: "https://eol.jsc.nasa.gov/",
    lastUpdated: "2024-01-21",
    size: "8.7 TB",
    format: ["JPEG", "RAW", "TIFF"],
  },
  {
    id: "cassini-saturn-system",
    name: "Cassini Saturn System Archive",
    description: "Complete imaging archive from the Cassini mission to Saturn",
    category: "Planetary",
    source: "Cassini Spacecraft",
    imageCount: 453000,
    dateRange: "2004-2017",
    resolution: "High (1024x1024)",
    instruments: ["ISS", "VIMS", "CIRS", "RADAR"],
    locations: ["Saturn", "Titan", "Enceladus", "Ring System"],
    keywords: ["saturn", "cassini", "moons", "rings"],
    thumbnailUrl: "/astronomy-picture-cosmic-phenomena.jpg",
    apiEndpoint: "https://pds-rings.seti.org/",
    documentation: "https://solarsystem.nasa.gov/missions/cassini/",
    lastUpdated: "2023-12-15",
    size: "3.8 TB",
    format: ["IMG", "JPEG", "FITS"],
  },
]

const CATEGORIES = ["All", "Deep Space", "Planetary", "Earth", "Solar System"]
const SOURCES = [
  "All",
  "Hubble Space Telescope",
  "James Webb Space Telescope",
  "Mars Reconnaissance Orbiter",
  "Landsat Program",
  "International Space Station",
  "Cassini Spacecraft",
]

export default function DatasetsPage() {
  const [datasets, setDatasets] = useState<Dataset[]>(MOCK_DATASETS)
  const [filteredDatasets, setFilteredDatasets] = useState<Dataset[]>(MOCK_DATASETS)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedSource, setSelectedSource] = useState("All")
  const [dateRange, setDateRange] = useState([1970, 2024])
  const [minImageCount, setMinImageCount] = useState([0])
  const [selectedFormats, setSelectedFormats] = useState<string[]>([])
  const [sortBy, setSortBy] = useState("name")
  const [isLoading, setIsLoading] = useState(false)
  const [showFilters, setShowFilters] = useState(false)

  // Filter datasets based on current filters
  useEffect(() => {
    let filtered = datasets

    // Search query filter
    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (dataset) =>
          dataset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          dataset.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          dataset.keywords.some((keyword) => keyword.toLowerCase().includes(searchQuery.toLowerCase())),
      )
    }

    // Category filter
    if (selectedCategory !== "All") {
      filtered = filtered.filter((dataset) => dataset.category === selectedCategory)
    }

    // Source filter
    if (selectedSource !== "All") {
      filtered = filtered.filter((dataset) => dataset.source === selectedSource)
    }

    // Date range filter
    filtered = filtered.filter((dataset) => {
      const startYear = Number.parseInt(dataset.dateRange.split("-")[0])
      const endYear = Number.parseInt(dataset.dateRange.split("-")[1])
      return startYear >= dateRange[0] && endYear <= dateRange[1]
    })

    // Image count filter
    filtered = filtered.filter((dataset) => dataset.imageCount >= minImageCount[0])

    // Format filter
    if (selectedFormats.length > 0) {
      filtered = filtered.filter((dataset) => dataset.format.some((format) => selectedFormats.includes(format)))
    }

    // Sort datasets
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name)
        case "imageCount":
          return b.imageCount - a.imageCount
        case "lastUpdated":
          return new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime()
        case "size":
          return b.size.localeCompare(a.size)
        default:
          return 0
      }
    })

    setFilteredDatasets(filtered)
  }, [datasets, searchQuery, selectedCategory, selectedSource, dateRange, minImageCount, selectedFormats, sortBy])

  const handleFormatToggle = (format: string) => {
    setSelectedFormats((prev) => (prev.includes(format) ? prev.filter((f) => f !== format) : [...prev, format]))
  }

  const clearFilters = () => {
    setSearchQuery("")
    setSelectedCategory("All")
    setSelectedSource("All")
    setDateRange([1970, 2024])
    setMinImageCount([0])
    setSelectedFormats([])
    setSortBy("name")
  }

  const formatImageCount = (count: number) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`
    }
    return count.toString()
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">NASA Dataset Browser</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Explore comprehensive collections of space imagery and scientific data from NASA missions
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row gap-4 mb-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search datasets, keywords, or descriptions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setShowFilters(!showFilters)}>
                <Filter className="h-4 w-4 mr-2" />
                Filters
                {(selectedCategory !== "All" ||
                  selectedSource !== "All" ||
                  selectedFormats.length > 0 ||
                  minImageCount[0] > 0) && (
                  <Badge variant="secondary" className="ml-2">
                    Active
                  </Badge>
                )}
              </Button>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="imageCount">Image Count</SelectItem>
                  <SelectItem value="lastUpdated">Last Updated</SelectItem>
                  <SelectItem value="size">Size</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <Card className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div>
                  <Label className="text-sm font-medium mb-2 block">Category</Label>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm font-medium mb-2 block">Source</Label>
                  <Select value={selectedSource} onValueChange={setSelectedSource}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {SOURCES.map((source) => (
                        <SelectItem key={source} value={source}>
                          {source}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm font-medium mb-2 block">
                    Date Range: {dateRange[0]} - {dateRange[1]}
                  </Label>
                  <Slider
                    value={dateRange}
                    onValueChange={setDateRange}
                    min={1970}
                    max={2024}
                    step={1}
                    className="w-full"
                  />
                </div>

                <div>
                  <Label className="text-sm font-medium mb-2 block">
                    Min Images: {formatImageCount(minImageCount[0])}
                  </Label>
                  <Slider
                    value={minImageCount}
                    onValueChange={setMinImageCount}
                    min={0}
                    max={1000000}
                    step={1000}
                    className="w-full"
                  />
                </div>
              </div>

              <Separator className="my-4" />

              <div>
                <Label className="text-sm font-medium mb-2 block">File Formats</Label>
                <div className="flex flex-wrap gap-2">
                  {["FITS", "JPEG", "PNG", "TIFF", "GeoTIFF", "HDF", "PDS", "IMG", "RAW"].map((format) => (
                    <div key={format} className="flex items-center space-x-2">
                      <Checkbox
                        id={format}
                        checked={selectedFormats.includes(format)}
                        onCheckedChange={() => handleFormatToggle(format)}
                      />
                      <Label htmlFor={format} className="text-sm">
                        {format}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center mt-4">
                <p className="text-sm text-muted-foreground">
                  Showing {filteredDatasets.length} of {datasets.length} datasets
                </p>
                <Button variant="outline" size="sm" onClick={clearFilters}>
                  Clear Filters
                </Button>
              </div>
            </Card>
          )}
        </div>

        {/* Results */}
        {isLoading ? (
          <div className="text-center py-12">
            <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
            <p className="text-muted-foreground">Loading datasets...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredDatasets.map((dataset) => (
              <Card key={dataset.id} className="group hover:shadow-lg transition-all">
                <div className="aspect-video relative overflow-hidden rounded-t-lg">
                  <img
                    src={dataset.thumbnailUrl || "/placeholder.svg"}
                    alt={dataset.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary" className="bg-black/80 text-white border-white/20">
                      {dataset.category}
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-2 text-white text-sm">
                      <Database className="h-4 w-4" />
                      <span>{formatImageCount(dataset.imageCount)} images</span>
                      <span className="ml-auto">{dataset.size}</span>
                    </div>
                  </div>
                </div>

                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-lg line-clamp-1">{dataset.name}</CardTitle>
                      <CardDescription className="text-sm text-muted-foreground">{dataset.source}</CardDescription>
                    </div>
                    <div className="flex items-center gap-1 ml-2">
                      <Button variant="ghost" size="sm" asChild>
                        <a href={dataset.documentation} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="pt-0">
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{dataset.description}</p>

                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      <span>{dataset.dateRange}</span>
                      <span className="ml-auto">Updated {new Date(dataset.lastUpdated).toLocaleDateString()}</span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Camera className="h-3 w-3" />
                      <span>{dataset.resolution}</span>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {dataset.keywords.slice(0, 3).map((keyword) => (
                        <Badge key={keyword} variant="outline" className="text-xs">
                          {keyword}
                        </Badge>
                      ))}
                      {dataset.keywords.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{dataset.keywords.length - 3}
                        </Badge>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {dataset.format.map((format) => (
                        <Badge key={format} variant="secondary" className="text-xs">
                          {format}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Separator className="my-4" />

                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1" asChild>
                      <Link href="/explore">
                        <Telescope className="h-3 w-3 mr-1" />
                        Explore
                      </Link>
                    </Button>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          <Download className="h-3 w-3" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Dataset Access Information</DialogTitle>
                          <DialogDescription>Information for accessing {dataset.name}</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <Label className="text-sm font-medium">API Endpoint</Label>
                            <Input value={dataset.apiEndpoint} readOnly className="mt-1 font-mono text-xs" />
                          </div>
                          <div>
                            <Label className="text-sm font-medium">Documentation</Label>
                            <div className="mt-1">
                              <Button variant="outline" size="sm" asChild>
                                <a href={dataset.documentation} target="_blank" rel="noopener noreferrer">
                                  <ExternalLink className="h-3 w-3 mr-1" />
                                  View Documentation
                                </a>
                              </Button>
                            </div>
                          </div>
                          <div>
                            <Label className="text-sm font-medium">Instruments</Label>
                            <div className="mt-1 flex flex-wrap gap-1">
                              {dataset.instruments.map((instrument) => (
                                <Badge key={instrument} variant="outline" className="text-xs">
                                  {instrument}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {filteredDatasets.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <Database className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-semibold mb-2">No datasets found</h3>
            <p className="text-muted-foreground mb-4">Try adjusting your search criteria or filters</p>
            <Button variant="outline" onClick={clearFilters}>
              Clear All Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
