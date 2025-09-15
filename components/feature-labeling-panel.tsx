"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tag, Star, Globe, Rocket, Telescope, Trash2, Edit, Save, X } from "lucide-react"
import { cn } from "@/lib/utils"

export interface FeatureLabel {
  id: string
  x: number
  y: number
  label: string
  category: string
  description?: string
  confidence?: number
  color: string
  createdAt: Date
  createdBy?: string
}

interface FeatureLabelingPanelProps {
  labels: FeatureLabel[]
  onLabelAdd: (label: Omit<FeatureLabel, "id" | "createdAt">) => void
  onLabelUpdate: (id: string, updates: Partial<FeatureLabel>) => void
  onLabelDelete: (id: string) => void
  isLabelMode: boolean
  onLabelModeToggle: () => void
}

const FEATURE_CATEGORIES = [
  { id: "star", name: "Star", icon: Star, color: "bg-yellow-500" },
  { id: "galaxy", name: "Galaxy", icon: Telescope, color: "bg-purple-500" },
  { id: "nebula", name: "Nebula", icon: Globe, color: "bg-pink-500" },
  { id: "planet", name: "Planet", icon: Globe, color: "bg-blue-500" },
  { id: "asteroid", name: "Asteroid", icon: Rocket, color: "bg-gray-500" },
  { id: "comet", name: "Comet", icon: Rocket, color: "bg-green-500" },
  { id: "crater", name: "Crater", icon: Globe, color: "bg-orange-500" },
  { id: "terrain", name: "Terrain", icon: Globe, color: "bg-amber-500" },
  { id: "atmospheric", name: "Atmospheric", icon: Globe, color: "bg-cyan-500" },
  { id: "unknown", name: "Unknown", icon: Tag, color: "bg-gray-400" },
]

export function FeatureLabelingPanel({
  labels,
  onLabelAdd,
  onLabelUpdate,
  onLabelDelete,
  isLabelMode,
  onLabelModeToggle,
}: FeatureLabelingPanelProps) {
  const [selectedCategory, setSelectedCategory] = useState("star")
  const [newLabelName, setNewLabelName] = useState("")
  const [newLabelDescription, setNewLabelDescription] = useState("")
  const [editingLabel, setEditingLabel] = useState<string | null>(null)
  const [editForm, setEditForm] = useState<Partial<FeatureLabel>>({})

  const getCategoryInfo = (categoryId: string) => {
    return FEATURE_CATEGORIES.find((cat) => cat.id === categoryId) || FEATURE_CATEGORIES[0]
  }

  const handleQuickLabel = (category: string) => {
    const categoryInfo = getCategoryInfo(category)
    onLabelAdd({
      label: categoryInfo.name,
      category,
      color: categoryInfo.color,
      confidence: 0.8,
    })
  }

  const handleCustomLabel = () => {
    if (!newLabelName.trim()) return

    const categoryInfo = getCategoryInfo(selectedCategory)
    onLabelAdd({
      label: newLabelName.trim(),
      category: selectedCategory,
      description: newLabelDescription.trim() || undefined,
      color: categoryInfo.color,
      confidence: 0.9,
    })

    setNewLabelName("")
    setNewLabelDescription("")
  }

  const startEditing = (label: FeatureLabel) => {
    setEditingLabel(label.id)
    setEditForm({
      label: label.label,
      category: label.category,
      description: label.description,
      confidence: label.confidence,
    })
  }

  const saveEdit = () => {
    if (!editingLabel) return
    onLabelUpdate(editingLabel, editForm)
    setEditingLabel(null)
    setEditForm({})
  }

  const cancelEdit = () => {
    setEditingLabel(null)
    setEditForm({})
  }

  const groupedLabels = labels.reduce(
    (acc, label) => {
      if (!acc[label.category]) {
        acc[label.category] = []
      }
      acc[label.category].push(label)
      return acc
    },
    {} as Record<string, FeatureLabel[]>,
  )

  return (
    <Card className="w-80 h-full flex flex-col">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg flex items-center gap-2">
              <Tag className="h-5 w-5" />
              Feature Labels
            </CardTitle>
            <CardDescription>Identify and categorize celestial features</CardDescription>
          </div>
          <Button variant={isLabelMode ? "default" : "outline"} size="sm" onClick={onLabelModeToggle}>
            {isLabelMode ? "Exit" : "Label"}
          </Button>
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col gap-4 p-4 pt-0">
        {/* Quick Label Categories */}
        {isLabelMode && (
          <div>
            <Label className="text-sm font-medium mb-2 block">Quick Labels</Label>
            <div className="grid grid-cols-2 gap-2">
              {FEATURE_CATEGORIES.slice(0, 6).map((category) => {
                const Icon = category.icon
                return (
                  <Button
                    key={category.id}
                    variant="outline"
                    size="sm"
                    className="h-auto p-2 flex flex-col items-center gap-1 bg-transparent"
                    onClick={() => handleQuickLabel(category.id)}
                  >
                    <div className={cn("w-3 h-3 rounded-full", category.color)} />
                    <span className="text-xs">{category.name}</span>
                  </Button>
                )
              })}
            </div>
          </div>
        )}

        {/* Custom Label Form */}
        {isLabelMode && (
          <div className="space-y-3">
            <Separator />
            <Label className="text-sm font-medium">Custom Label</Label>
            <div className="space-y-2">
              <Input
                placeholder="Feature name..."
                value={newLabelName}
                onChange={(e) => setNewLabelName(e.target.value)}
                className="text-sm"
              />
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {FEATURE_CATEGORIES.map((category) => {
                    const Icon = category.icon
                    return (
                      <SelectItem key={category.id} value={category.id}>
                        <div className="flex items-center gap-2">
                          <div className={cn("w-3 h-3 rounded-full", category.color)} />
                          {category.name}
                        </div>
                      </SelectItem>
                    )
                  })}
                </SelectContent>
              </Select>
              <Textarea
                placeholder="Description (optional)..."
                value={newLabelDescription}
                onChange={(e) => setNewLabelDescription(e.target.value)}
                className="text-sm resize-none"
                rows={2}
              />
              <Button size="sm" onClick={handleCustomLabel} disabled={!newLabelName.trim()} className="w-full">
                <Save className="h-3 w-3 mr-1" />
                Add Label
              </Button>
            </div>
          </div>
        )}

        <Separator />

        {/* Labels List */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-3">
            <Label className="text-sm font-medium">Current Labels ({labels.length})</Label>
            {labels.length > 0 && (
              <Badge variant="secondary" className="text-xs">
                {Object.keys(groupedLabels).length} categories
              </Badge>
            )}
          </div>

          <ScrollArea className="h-full">
            {labels.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Tag className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No labels yet</p>
                <p className="text-xs">Click on the image to add labels</p>
              </div>
            ) : (
              <div className="space-y-4">
                {Object.entries(groupedLabels).map(([categoryId, categoryLabels]) => {
                  const categoryInfo = getCategoryInfo(categoryId)
                  const Icon = categoryInfo.icon

                  return (
                    <div key={categoryId}>
                      <div className="flex items-center gap-2 mb-2">
                        <div className={cn("w-3 h-3 rounded-full", categoryInfo.color)} />
                        <span className="text-sm font-medium">{categoryInfo.name}</span>
                        <Badge variant="outline" className="text-xs">
                          {categoryLabels.length}
                        </Badge>
                      </div>

                      <div className="space-y-2 ml-5">
                        {categoryLabels.map((label) => (
                          <div key={label.id} className="group">
                            {editingLabel === label.id ? (
                              <div className="space-y-2 p-2 border rounded-lg bg-muted/50">
                                <Input
                                  value={editForm.label || ""}
                                  onChange={(e) => setEditForm({ ...editForm, label: e.target.value })}
                                  className="text-sm"
                                />
                                <Select
                                  value={editForm.category || label.category}
                                  onValueChange={(value) => setEditForm({ ...editForm, category: value })}
                                >
                                  <SelectTrigger className="text-sm">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {FEATURE_CATEGORIES.map((cat) => (
                                      <SelectItem key={cat.id} value={cat.id}>
                                        <div className="flex items-center gap-2">
                                          <div className={cn("w-3 h-3 rounded-full", cat.color)} />
                                          {cat.name}
                                        </div>
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                                <div className="flex gap-1">
                                  <Button size="sm" variant="default" onClick={saveEdit} className="flex-1">
                                    <Save className="h-3 w-3" />
                                  </Button>
                                  <Button size="sm" variant="outline" onClick={cancelEdit}>
                                    <X className="h-3 w-3" />
                                  </Button>
                                </div>
                              </div>
                            ) : (
                              <div className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 transition-colors">
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-medium truncate">{label.label}</p>
                                  {label.description && (
                                    <p className="text-xs text-muted-foreground truncate">{label.description}</p>
                                  )}
                                  {label.confidence && (
                                    <div className="flex items-center gap-1 mt-1">
                                      <div className="w-12 h-1 bg-muted rounded-full overflow-hidden">
                                        <div
                                          className="h-full bg-primary rounded-full"
                                          style={{ width: `${label.confidence * 100}%` }}
                                        />
                                      </div>
                                      <span className="text-xs text-muted-foreground">
                                        {Math.round(label.confidence * 100)}%
                                      </span>
                                    </div>
                                  )}
                                </div>
                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                  <Button size="sm" variant="ghost" onClick={() => startEditing(label)}>
                                    <Edit className="h-3 w-3" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => onLabelDelete(label.id)}
                                    className="text-destructive hover:text-destructive"
                                  >
                                    <Trash2 className="h-3 w-3" />
                                  </Button>
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </ScrollArea>
        </div>

        {/* Export/Import Actions */}
        {labels.length > 0 && (
          <div className="pt-4 border-t">
            <div className="flex gap-2">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                    Export Labels
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Export Labels</DialogTitle>
                    <DialogDescription>Copy the JSON data below to save your labels</DialogDescription>
                  </DialogHeader>
                  <Textarea value={JSON.stringify(labels, null, 2)} readOnly className="font-mono text-xs" rows={10} />
                </DialogContent>
              </Dialog>
              <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                Share
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
