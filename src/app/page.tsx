'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { Plus, Edit, Trash2, Home, Settings, ChevronLeft, Image as ImageIcon } from 'lucide-react'

type ContentBlock = {
  id: string
  type: 'text' | 'image'
  content: string
}

type Category = {
  id: string
  name: string
  code: string
  remark: string | null
  createdAt: string
  updatedAt: string
}

type CategoryWithContent = Category & {
  content?: {
    id: string
    blocks: string
  } | null
}

export default function App() {
  const [activeTab, setActiveTab] = useState<'manage' | 'view'>('manage')
  const [categories, setCategories] = useState<Category[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [categoryDetail, setCategoryDetail] = useState<CategoryWithContent | null>(null)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isContentDialogOpen, setIsContentDialogOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState<Partial<Category> | null>(null)
  const [contentBlocks, setContentBlocks] = useState<ContentBlock[]>([])
  const [viewMode, setViewMode] = useState<'list' | 'detail'>('list')

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    remark: ''
  })

  // Fetch categories
  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/categories')
      if (response.ok) {
        const data = await response.json()
        setCategories(data)
      }
    } catch (error) {
      console.error('Failed to fetch categories:', error)
    }
  }

  // Fetch category detail with content
  const fetchCategoryDetail = async (categoryId: string) => {
    try {
      const response = await fetch(`/api/categories/${categoryId}/content`)
      if (response.ok) {
        const data = await response.json()
        setCategoryDetail(data)
        if (data.content) {
          setContentBlocks(JSON.parse(data.content.blocks))
        } else {
          setContentBlocks([])
        }
        return data
      } else {
        const errorData = await response.json()
        console.error('Failed to fetch category detail:', errorData)
        throw new Error(errorData.error || 'Failed to fetch category')
      }
    } catch (error) {
      console.error('Failed to fetch category detail:', error)
      throw error
    }
  }

  useEffect(() => {
    const loadCategories = async () => {
      await fetchCategories()
    }
    loadCategories()
  }, [])

  // Clean up category detail when content dialog is closed
  useEffect(() => {
    if (!isContentDialogOpen) {
      // Clear selected category when dialog is closed
      setSelectedCategory(null)
      // Optionally clear categoryDetail after a short delay
      // to prevent issues with rapid open/close
      const timer = setTimeout(() => {
        setCategoryDetail(null)
        setContentBlocks([])
      }, 300)

      return () => clearTimeout(timer)
    }
  }, [isContentDialogOpen])

  // Handle category form submit
  const handleCategorySubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const url = editingCategory?.id
        ? `/api/categories/${editingCategory.id}`
        : '/api/categories'
      const method = editingCategory?.id ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        setIsEditDialogOpen(false)
        setEditingCategory(null)
        setFormData({ name: '', code: '', remark: '' })
        fetchCategories()
      }
    } catch (error) {
      console.error('Failed to save category:', error)
    }
  }

  // Handle category delete
  const handleDeleteCategory = async (id: string) => {
    try {
      const response = await fetch(`/api/categories/${id}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        fetchCategories()
        if (selectedCategory === id) {
          setSelectedCategory(null)
          setCategoryDetail(null)
        }
      }
    } catch (error) {
      console.error('Failed to delete category:', error)
    }
  }

  // Handle content save
  const handleContentSave = async () => {
    if (!categoryDetail || !categoryDetail.id) {
      console.error('Category detail not available', { categoryDetail })
      alert('分类信息未加载，请关闭后重新打开')
      return
    }

    try {
      console.log('Saving content for category:', categoryDetail.id)
      console.log('Content blocks:', contentBlocks)

      const response = await fetch(`/api/categories/${categoryDetail.id}/content`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ blocks: JSON.stringify(contentBlocks) })
      })

      if (response.ok) {
        const result = await response.json()
        console.log('Content saved successfully:', result)
        setIsContentDialogOpen(false)
        fetchCategoryDetail(categoryDetail.id)
      } else {
        const errorData = await response.json()
        console.error('Failed to save content:', errorData)
        alert('保存失败：' + (errorData.error || '未知错误'))
      }
    } catch (error) {
      console.error('Failed to save content:', error)
      alert('保存失败，请重试')
    }
  }

  // Handle image upload
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const formData = new FormData()
    formData.append('file', file)

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData
      })

      if (response.ok) {
        const data = await response.json()
        setContentBlocks([...contentBlocks, {
          id: Date.now().toString(),
          type: 'image',
          content: data.url
        }])
      } else {
        const errorData = await response.json()
        console.error('Failed to upload image:', errorData)
        alert('图片上传失败：' + (errorData.error || '未知错误'))
      }
    } catch (error) {
      console.error('Failed to upload image:', error)
      alert('图片上传失败，请重试')
    }
  }

  // Open edit dialog
  const openEditDialog = (category?: Category) => {
    if (category) {
      setEditingCategory(category)
      setFormData({
        name: category.name,
        code: category.code,
        remark: category.remark || ''
      })
    } else {
      setEditingCategory(null)
      setFormData({ name: '', code: '', remark: '' })
    }
    setIsEditDialogOpen(true)
  }

  // Open content edit dialog
  const openContentDialog = async (category: Category) => {
    try {
      // Clear previous state before loading new data
      setCategoryDetail(null)
      setContentBlocks([])
      setSelectedCategory(category.id)

      const detail = await fetchCategoryDetail(category.id)
      if (detail) {
        setIsContentDialogOpen(true)
      }
    } catch (error) {
      console.error('Failed to open content dialog:', error)
      alert('无法打开编辑器，请重试')
    }
  }

  // Add text block
  const addTextBlock = () => {
    setContentBlocks([...contentBlocks, {
      id: Date.now().toString(),
      type: 'text',
      content: ''
    }])
  }

  // Update block content
  const updateBlock = (id: string, content: string) => {
    setContentBlocks(contentBlocks.map(block =>
      block.id === id ? { ...block, content } : block
    ))
  }

  // Remove block
  const removeBlock = (id: string) => {
    setContentBlocks(contentBlocks.filter(block => block.id !== id))
  }

  // Reorder blocks
  const moveBlock = (index: number, direction: 'up' | 'down') => {
    const newBlocks = [...contentBlocks]
    if (direction === 'up' && index > 0) {
      [newBlocks[index], newBlocks[index - 1]] = [newBlocks[index - 1], newBlocks[index]]
    } else if (direction === 'down' && index < newBlocks.length - 1) {
      [newBlocks[index], newBlocks[index + 1]] = [newBlocks[index + 1], newBlocks[index]]
    }
    setContentBlocks(newBlocks)
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Settings className="h-6 w-6 text-gray-700" />
              <h1 className="text-xl font-semibold text-gray-900">内容管理平台</h1>
            </div>
            <Tabs value={activeTab} onValueChange={(v) => {
              setActiveTab(v as 'manage' | 'view')
              setViewMode('list')
              setSelectedCategory(null)
            }}>
              <TabsList>
                <TabsTrigger value="manage">管理后台</TabsTrigger>
                <TabsTrigger value="view">前端展示</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'manage' ? (
          /* Management Backend */
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">分类管理</h2>
              <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                <DialogTrigger asChild>
                  <Button onClick={() => openEditDialog()} className="gap-2">
                    <Plus className="h-4 w-4" />
                    新增分类
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{editingCategory?.id ? '编辑分类' : '新增分类'}</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleCategorySubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="name">分类名称 *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="请输入分类名称"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="code">分类编码 *</Label>
                      <Input
                        id="code"
                        value={formData.code}
                        onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                        placeholder="请输入分类编码"
                        required
                        disabled={!!editingCategory?.id}
                      />
                    </div>
                    <div>
                      <Label htmlFor="remark">分类备注</Label>
                      <Textarea
                        id="remark"
                        value={formData.remark}
                        onChange={(e) => setFormData({ ...formData, remark: e.target.value })}
                        placeholder="请输入分类备注"
                        rows={3}
                      />
                    </div>
                    <DialogFooter>
                      <Button type="submit">保存</Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => (
                <Card key={category.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-lg">{category.name}</CardTitle>
                    <p className="text-sm text-gray-500">编码: {category.code}</p>
                  </CardHeader>
                  <CardContent>
                    {category.remark && (
                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">{category.remark}</p>
                    )}
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openContentDialog(category)}
                        className="flex-1 gap-2"
                      >
                        <Edit className="h-4 w-4" />
                        编辑内容
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openEditDialog(category)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="outline" size="sm">
                            <Trash2 className="h-4 w-4 text-red-500" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>确认删除</AlertDialogTitle>
                            <AlertDialogDescription>
                              确定要删除分类"{category.name}"吗？此操作将同时删除该分类下的所有内容。
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>取消</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDeleteCategory(category.id)}>
                              删除
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </CardContent>
                </Card>
              ))}
              {categories.length === 0 && (
                <div className="col-span-full text-center py-12 text-gray-500">
                  <p>暂无分类，点击上方"新增分类"按钮创建</p>
                </div>
              )}
            </div>

            {/* Content Edit Dialog */}
            <Dialog open={isContentDialogOpen} onOpenChange={setIsContentDialogOpen}>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>编辑图文内容</DialogTitle>
                  <p className="text-sm text-gray-500">为"{categoryDetail?.name}"添加图片和文字</p>
                </DialogHeader>
                <div className="space-y-4">
                  {/* Add Block Buttons */}
                  <div className="flex gap-2">
                    <Button onClick={addTextBlock} variant="outline" className="flex-1 gap-2">
                      <Plus className="h-4 w-4" />
                      添加文字
                    </Button>
                    <Label htmlFor="image-upload" className="flex-1">
                      <Button variant="outline" className="w-full gap-2" asChild>
                        <span>
                          <ImageIcon className="h-4 w-4" />
                          上传图片
                        </span>
                      </Button>
                    </Label>
                    <input
                      id="image-upload"
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </div>

                  {/* Content Blocks */}
                  <div className="space-y-3">
                    {contentBlocks.length === 0 && (
                      <div className="text-center py-8 text-gray-500 border-2 border-dashed rounded-lg">
                        <p>暂无内容，请添加文字或上传图片</p>
                      </div>
                    )}
                    {contentBlocks.map((block, index) => (
                      <Card key={block.id} className="p-4">
                        <div className="flex items-start gap-2 mb-2">
                          <div className="flex gap-1 ml-auto">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => moveBlock(index, 'up')}
                              disabled={index === 0}
                            >
                              ↑
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => moveBlock(index, 'down')}
                              disabled={index === contentBlocks.length - 1}
                            >
                              ↓
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeBlock(block.id)}
                            >
                              <Trash2 className="h-4 w-4 text-red-500" />
                            </Button>
                          </div>
                        </div>
                        {block.type === 'text' ? (
                          <Textarea
                            value={block.content}
                            onChange={(e) => updateBlock(block.id, e.target.value)}
                            placeholder="请输入文字内容..."
                            rows={3}
                          />
                        ) : (
                          <div className="my-0">
                            <img
                              src={block.content}
                              alt="Uploaded content"
                              className="w-full block"
                            />
                          </div>
                        )}
                      </Card>
                    ))}
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={handleContentSave}>保存内容</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        ) : (
          /* Frontend View */
          <div className="space-y-6">
            {viewMode === 'list' ? (
              <>
                <h2 className="text-2xl font-bold text-gray-900 text-center">内容展示</h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {categories.map((category) => (
                    <Card
                      key={category.id}
                      className="cursor-pointer hover:shadow-lg transition-shadow"
                      onClick={() => {
                        setSelectedCategory(category.id)
                        fetchCategoryDetail(category.id)
                        setViewMode('detail')
                      }}
                    >
                      <CardHeader>
                        <CardTitle className="text-lg">{category.name}</CardTitle>
                        {category.remark && (
                          <p className="text-sm text-gray-600 line-clamp-2">{category.remark}</p>
                        )}
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center text-sm text-gray-500">
                          <span className="bg-gray-100 px-2 py-1 rounded">{category.code}</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  {categories.length === 0 && (
                    <div className="col-span-full text-center py-12 text-gray-500">
                      <p>暂无内容展示</p>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Button
                  variant="ghost"
                  onClick={() => setViewMode('list')}
                  className="mb-4 gap-2"
                >
                  <ChevronLeft className="h-4 w-4" />
                  返回列表
                </Button>
                {categoryDetail && (
                  <Card className="max-w-2xl mx-auto">
                    <CardHeader>
                      <CardTitle className="text-xl">{categoryDetail.name}</CardTitle>
                      {categoryDetail.remark && (
                        <p className="text-gray-600">{categoryDetail.remark}</p>
                      )}
                    </CardHeader>
                    <CardContent>
                      {contentBlocks.length > 0 ? (
                        <div className="space-y-4">
                          {contentBlocks.map((block, index) => (
                            <div
                              key={block.id}
                              className={block.type === 'image' ? 'my-0' : 'my-2'}
                            >
                              {block.type === 'text' ? (
                                <p className="text-gray-800 whitespace-pre-wrap leading-relaxed">
                                  {block.content}
                                </p>
                              ) : (
                                <img
                                  src={block.content}
                                  alt="Content"
                                  className="w-full block"
                                />
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-center text-gray-500 py-8">暂无内容</p>
                      )}
                    </CardContent>
                  </Card>
                )}
              </>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-center text-sm text-gray-500">
            © 2024 内容管理平台. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
