// NASA API integration utilities
export interface NASAImage {
  id: string
  title: string
  description: string
  url: string
  thumbnailUrl: string
  date: string
  center: string
  keywords: string[]
  mediaType: "image" | "video"
}

export interface MarsRoverImage {
  id: number
  sol: number
  camera: {
    id: number
    name: string
    rover_id: number
    full_name: string
  }
  img_src: string
  earth_date: string
  rover: {
    id: number
    name: string
    landing_date: string
    launch_date: string
    status: string
  }
}

export interface EarthImageryParams {
  lat: number
  lon: number
  date?: string
  dim?: number
  api_key?: string
}

// NASA Image and Video Library API
export async function searchNASAImages(
  query: string,
  page = 1,
): Promise<{
  items: NASAImage[]
  total: number
}> {
  try {
    const response = await fetch(
      `https://images-api.nasa.gov/search?q=${encodeURIComponent(query)}&page=${page}&media_type=image`,
    )

    if (!response.ok) {
      throw new Error("Failed to fetch NASA images")
    }

    const data = await response.json()

    const items: NASAImage[] = data.collection.items.map((item: any) => ({
      id: item.data[0].nasa_id,
      title: item.data[0].title,
      description: item.data[0].description || "",
      url: item.links?.[0]?.href || "",
      thumbnailUrl: item.links?.[0]?.href || "",
      date: item.data[0].date_created,
      center: item.data[0].center || "",
      keywords: item.data[0].keywords || [],
      mediaType: item.data[0].media_type,
    }))

    return {
      items,
      total: data.collection.metadata.total_hits,
    }
  } catch (error) {
    console.error("Error fetching NASA images:", error)
    return { items: [], total: 0 }
  }
}

// Mars Rover Photos API
export async function getMarsRoverPhotos(
  rover: "curiosity" | "opportunity" | "spirit" = "curiosity",
  sol = 1000,
  camera?: string,
): Promise<MarsRoverImage[]> {
  try {
    let url = `https://api.nasa.gov/mars-photos/api/v1/rovers/${rover}/photos?sol=${sol}&api_key=DEMO_KEY`
    if (camera) {
      url += `&camera=${camera}`
    }

    const response = await fetch(url)

    if (!response.ok) {
      throw new Error("Failed to fetch Mars rover photos")
    }

    const data = await response.json()
    return data.photos || []
  } catch (error) {
    console.error("Error fetching Mars rover photos:", error)
    return []
  }
}

// Earth Imagery API
export async function getEarthImagery(params: EarthImageryParams): Promise<string | null> {
  try {
    const { lat, lon, date, dim = 0.15, api_key = "DEMO_KEY" } = params
    let url = `https://api.nasa.gov/planetary/earth/imagery?lon=${lon}&lat=${lat}&dim=${dim}&api_key=${api_key}`

    if (date) {
      url += `&date=${date}`
    }

    const response = await fetch(url)

    if (!response.ok) {
      throw new Error("Failed to fetch Earth imagery")
    }

    return response.url
  } catch (error) {
    console.error("Error fetching Earth imagery:", error)
    return null
  }
}

// Astronomy Picture of the Day API
export async function getAPOD(date?: string): Promise<{
  title: string
  explanation: string
  url: string
  hdurl?: string
  date: string
  media_type: string
} | null> {
  try {
    let url = "https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY"
    if (date) {
      url += `&date=${date}`
    }

    const response = await fetch(url)

    if (!response.ok) {
      throw new Error("Failed to fetch APOD")
    }

    return await response.json()
  } catch (error) {
    console.error("Error fetching APOD:", error)
    return null
  }
}

// Featured datasets for the platform
export const FEATURED_DATASETS = [
  {
    id: "earth-imagery",
    name: "Earth Imagery",
    description: "High-resolution satellite imagery of Earth from Landsat",
    category: "Earth",
    apiFunction: "getEarthImagery",
  },
  {
    id: "mars-rovers",
    name: "Mars Rover Photos",
    description: "Images from Curiosity, Opportunity, and Spirit rovers",
    category: "Mars",
    apiFunction: "getMarsRoverPhotos",
  },
  {
    id: "nasa-library",
    name: "NASA Image Library",
    description: "Comprehensive collection of NASA images and videos",
    category: "General",
    apiFunction: "searchNASAImages",
  },
  {
    id: "apod",
    name: "Astronomy Picture of the Day",
    description: "Daily featured astronomical images with explanations",
    category: "Astronomy",
    apiFunction: "getAPOD",
  },
]
