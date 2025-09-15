"use client"

import { useState, useEffect } from "react"
import { ImageViewer } from "@/components/image-viewer"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { searchNASAImages, getMarsRoverPhotos, getAPOD, type NASAImage, type MarsRoverImage } from "@/lib/nasa-api"
import { Search, Loader2, Calendar, Globe, Rocket } from "lucide-react"

interface Label {
  id: string
  x: number
  y: number
  label: string
  color?: string
}

export default function ExplorePage() {
  const [selectedImage, setSelectedImage] = useState<any>(null)
  const [nasaImages, setNasaImages] = useState<NASAImage[]>([])
  const [marsImages, setMarsImages] = useState<MarsRoverImage[]>([])
  const [apodImage, setApodImage] = useState<any>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [activeTab, setActiveTab] = useState("nasa-library")

  // Load initial data
  useEffect(() => {
    loadInitialData()
  }, [])

  const loadInitialData = async () => {
    setIsLoading(true)
    try {
      // Load featured NASA images
      const nasaData = await searchNASAImages("nebula galaxy stars", 1)
      setNasaImages(nasaData.items.slice(0, 12))

      // Load Mars rover images
      const marsData = await getMarsRoverPhotos("curiosity", 1000)
      setMarsImages(marsData.slice(0, 12))

      // Load today's APOD
      const apodData = await getAPOD()
      setApodImage(apodData)
    } catch (error) {
      console.error("Error loading initial data:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSearch = async () => {
    if (!searchQuery.trim()) return

    setIsLoading(true)
    try {
      const data = await searchNASAImages(searchQuery, 1)
      setNasaImages(data.items)
    } catch (error) {
      console.error("Error searching images:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleImageSelect = (image: any, type: "nasa" | "mars" | "apod") => {
    let formattedImage

    switch (type) {
      case "nasa":
        formattedImage = {
          src: image.url,
          alt: image.title,
          title: image.title,
          description: image.description,
          metadata: {
            date: new Date(image.date).toLocaleDateString(),
            location: image.center,
            instrument: "Various NASA Instruments",
            resolution: "High Resolution",
          },
        }
        break
      case "mars":
        formattedImage = {
          src: image.img_src,
          alt: `Mars image from ${image.rover.name}`,
          title: `${image.rover.name} - Sol ${image.sol}`,
          description: `Image captured by ${image.camera.full_name} on Mars`,
          metadata: {
            date: image.earth_date,
            location: "Mars",
            instrument: image.camera.full_name,
            resolution: "High Resolution",
          },
        }
        break
      case "apod":
        formattedImage = {
          src: image.hdurl || image.url,
          alt: image.title,
          title: image.title,
          description: image.explanation,
          metadata: {
            date: image.date,
            location: "Space",
            instrument: "Various Telescopes",
            resolution: "Ultra High Resolution",
          },
        }
        break
    }

    setSelectedImage(formattedImage)
  }

  if (selectedImage) {
    return (
      <div className="h-screen flex flex-col">
        <div className="p-4 bg-background border-b">
          <Button variant="outline" onClick={() => setSelectedImage(null)} className="mb-2">
            ← Back to Gallery
          </Button>
        </div>
        <div className="flex-1">
          <ImageViewer {...selectedImage} />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">Explore NASA Image Collections</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Browse high-resolution space imagery from NASA's missions and discover the wonders of the universe
          </p>
        </div>

        {/* Search */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="flex gap-2">
            <Input
              placeholder="Search for galaxies, nebulae, planets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSearch()}
              className="flex-1"
            />
            <Button onClick={handleSearch} disabled={isLoading}>
              {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto mb-8">
            <TabsTrigger value="nasa-library" className="flex items-center gap-2">
              <Globe className="h-4 w-4" />
              NASA Library
            </TabsTrigger>
            <TabsTrigger value="mars-rovers" className="flex items-center gap-2">
              <Rocket className="h-4 w-4" />
              Mars Rovers
            </TabsTrigger>
            <TabsTrigger value="apod" className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              APOD
            </TabsTrigger>
          </TabsList>

          <TabsContent value="nasa-library">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {nasaImages.map((image) => (
                <Card
                  key={image.id}
                  className="group cursor-pointer hover:shadow-lg transition-all"
                  onClick={() => handleImageSelect(image, "nasa")}
                >
                  <div className="aspect-square relative overflow-hidden rounded-t-lg">
                    <img
                      src={image.thumbnailUrl || "/placeholder.svg"}
                      alt={image.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Badge variant="secondary" className="text-xs">
                        Click to explore
                      </Badge>
                    </div>
                  </div>
                  <CardHeader className="p-4">
                    <CardTitle className="text-sm line-clamp-2">{image.title}</CardTitle>
                    <CardDescription className="text-xs line-clamp-2">{image.description}</CardDescription>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="outline" className="text-xs">
                        {new Date(image.date).getFullYear()}
                      </Badge>
                      {image.center && (
                        <Badge variant="outline" className="text-xs">
                          {image.center}
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="mars-rovers">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {marsImages.map((image) => (
                <Card
                  key={image.id}
                  className="group cursor-pointer hover:shadow-lg transition-all"
                  onClick={() => handleImageSelect(image, "mars")}
                >
                  <div className="aspect-square relative overflow-hidden rounded-t-lg">
                    <img
                      src={image.img_src || "/placeholder.svg"}
                      alt={`Mars Sol ${image.sol}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Badge variant="secondary" className="text-xs">
                        Click to explore
                      </Badge>
                    </div>
                  </div>
                  <CardHeader className="p-4">
                    <CardTitle className="text-sm">
                      {image.rover.name} - Sol {image.sol}
                    </CardTitle>
                    <CardDescription className="text-xs">{image.camera.full_name}</CardDescription>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="outline" className="text-xs">
                        {image.earth_date}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {image.rover.status}
                      </Badge>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="apod">
            {apodImage && (
              <div className="max-w-4xl mx-auto">
                <Card
                  className="group cursor-pointer hover:shadow-lg transition-all"
                  onClick={() => handleImageSelect(apodImage, "apod")}
                >
                  <div className="aspect-video relative overflow-hidden rounded-t-lg">
                    <img
                      src={apodImage.url || "/placeholder.svg"}
                      alt={apodImage.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Badge variant="secondary" className="mb-2">
                        Click to explore in full resolution
                      </Badge>
                    </div>
                  </div>
                  <CardHeader className="p-6">
                    <CardTitle className="text-xl">{apodImage.title}</CardTitle>
                    <CardDescription className="text-sm leading-relaxed">{apodImage.explanation}</CardDescription>
                    <div className="flex items-center gap-2 mt-4">
                      <Badge variant="outline">{apodImage.date}</Badge>
                      <Badge variant="outline">Astronomy Picture of the Day</Badge>
                    </div>
                  </CardHeader>
                </Card>
              </div>
            )}
          </TabsContent>
        </Tabs>

        {isLoading && (
          <div className="text-center py-12">
            <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
            <p className="text-muted-foreground">Loading space imagery...</p>
          </div>
        )}
      </div>
    </div>
  )
}
