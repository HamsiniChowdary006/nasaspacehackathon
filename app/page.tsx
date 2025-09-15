import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Telescope, Globe, Rocket, Camera, Zap, Search, Tag, TrendingUp, Database, Brain } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/20">
        <div className="absolute inset-0 bg-[url('/deep-space-stars-nebula.jpg')] bg-cover bg-center opacity-5" />
        <div className="relative container mx-auto px-4 py-24">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Telescope className="h-8 w-8 text-primary" />
              <Badge variant="secondary" className="text-sm font-medium">
                2025 NASA Space Apps Challenge
              </Badge>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-balance mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Embiggen Your Eyes!
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground text-balance mb-8 leading-relaxed">
              Explore NASA's massive space image datasets with billions of pixels. Zoom into cosmic wonders, label
              celestial features, and discover new patterns in the universe.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8 py-6" asChild>
                <Link href="/explore">
                  <Search className="mr-2 h-5 w-5" />
                  Start Exploring
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 bg-transparent" asChild>
                <Link href="/datasets">
                  <Database className="mr-2 h-5 w-5" />
                  Browse Datasets
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 bg-transparent" asChild>
                <Link href="/patterns">
                  <Brain className="mr-2 h-5 w-5" />
                  AI Patterns
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Powerful Tools for Space Exploration</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Advanced features designed for researchers, educators, and space enthusiasts
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Ultra-High Resolution Zoom</CardTitle>
                <CardDescription>
                  Navigate through images with billions of pixels using smooth, responsive zoom controls
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="h-12 w-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                  <Tag className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle>Feature Labeling System</CardTitle>
                <CardDescription>
                  Identify and label known celestial features, contributing to scientific research
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="h-12 w-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-accent" />
                </div>
                <CardTitle>Pattern Discovery</CardTitle>
                <CardDescription>
                  Use AI-powered tools to discover new patterns and anomalies in space imagery
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Datasets Preview */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Explore NASA's Image Collections</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Access high-resolution imagery from Earth, Mars, and deep space missions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="group hover:shadow-lg transition-all cursor-pointer">
              <div className="aspect-square bg-gradient-to-br from-blue-500/20 to-green-500/20 relative overflow-hidden rounded-t-lg">
                <div className="absolute inset-0 bg-[url('/earth-from-space-satellite-view.jpg')] bg-cover bg-center" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <Globe className="h-8 w-8 text-white" />
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-lg">Earth Imagery</CardTitle>
                <CardDescription>Landsat satellite imagery with global coverage</CardDescription>
              </CardHeader>
            </Card>

            <Card className="group hover:shadow-lg transition-all cursor-pointer">
              <div className="aspect-square bg-gradient-to-br from-red-500/20 to-orange-500/20 relative overflow-hidden rounded-t-lg">
                <div className="absolute inset-0 bg-[url('/mars-surface-rover-landscape.jpg')] bg-cover bg-center" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <Rocket className="h-8 w-8 text-white" />
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-lg">Mars Rovers</CardTitle>
                <CardDescription>Photos from Curiosity, Opportunity, and Spirit</CardDescription>
              </CardHeader>
            </Card>

            <Card className="group hover:shadow-lg transition-all cursor-pointer">
              <div className="aspect-square bg-gradient-to-br from-purple-500/20 to-pink-500/20 relative overflow-hidden rounded-t-lg">
                <div className="absolute inset-0 bg-[url('/deep-space-nebula-stars-galaxy.jpg')] bg-cover bg-center" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <Telescope className="h-8 w-8 text-white" />
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-lg">Deep Space</CardTitle>
                <CardDescription>Hubble and Webb telescope observations</CardDescription>
              </CardHeader>
            </Card>

            <Card className="group hover:shadow-lg transition-all cursor-pointer">
              <div className="aspect-square bg-gradient-to-br from-yellow-500/20 to-orange-500/20 relative overflow-hidden rounded-t-lg">
                <div className="absolute inset-0 bg-[url('/astronomy-picture-cosmic-phenomena.jpg')] bg-cover bg-center" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <Camera className="h-8 w-8 text-white" />
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-lg">APOD Archive</CardTitle>
                <CardDescription>Astronomy Picture of the Day collection</CardDescription>
              </CardHeader>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button size="lg" variant="outline" asChild>
              <Link href="/datasets">
                View All Datasets
                <Database className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary/5">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Explore the Universe?</h2>
            <p className="text-xl text-muted-foreground mb-8 text-balance">
              Join thousands of researchers and space enthusiasts discovering new patterns in NASA's vast image
              collections.
            </p>
            <Button size="lg" className="text-lg px-8 py-6" asChild>
              <Link href="/explore">
                <Telescope className="mr-2 h-5 w-5" />
                Begin Your Journey
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
