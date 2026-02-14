# "Category not found" 保存错误修复说明

## 问题描述
用户在编辑分类内容后点击"保存"时，出现"保存失败：Category not found"错误。

## 根本原因

### 1. **异步数据加载时序问题**
原始代码在打开对话框时：
```typescript
const openContentDialog = (category: Category) => {
  setSelectedCategory(category.id)
  fetchCategoryDetail(category.id)  // 异步操作
  setIsContentDialogOpen(true)      // 立即执行
}
```

问题：
- `fetchCategoryDetail` 是异步操作，需要时间完成
- `setIsContentDialogOpen(true)` 立即执行，对话框立即打开
- 用户可能在 `categoryDetail` 加载完成前就点击"保存"按钮
- 此时 `categoryDetail` 仍然是 `null` 或 `undefined`
- 导致保存时发送的请求参数不正确

### 2. **状态管理问题**
- 对话框关闭时没有清理旧状态
- 再次打开对话框时，可能使用了旧的 `categoryDetail` 数据
- 状态可能与当前选中的分类不匹配

### 3. **错误处理不足**
- `fetchCategoryDetail` 失败时没有正确抛出错误
- 保存时没有验证 `categoryDetail` 是否存在
- 缺少详细的日志用于调试

## 解决方案

### 1. **改进 `fetchCategoryDetail` 函数**
```typescript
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
      return data  // 返回数据，用于验证
    } else {
      const errorData = await response.json()
      console.error('Failed to fetch category detail:', errorData)
      throw new Error(errorData.error || 'Failed to fetch category')
    }
  } catch (error) {
    console.error('Failed to fetch category detail:', error)
    throw error  // 抛出错误，让调用者处理
  }
}
```

**改进点：**
- ✅ 在成功时返回数据，用于验证
- ✅ 在失败时抛出错误，而不是默默失败
- ✅ 添加详细的错误日志

### 2. **改进 `openContentDialog` 函数**
```typescript
const openContentDialog = async (category: Category) => {
  try {
    // 清理旧状态
    setCategoryDetail(null)
    setContentBlocks([])
    setSelectedCategory(category.id)

    // 等待数据加载完成
    const detail = await fetchCategoryDetail(category.id)

    // 只有数据加载成功后才打开对话框
    if (detail) {
      setIsContentDialogOpen(true)
    }
  } catch (error) {
    console.error('Failed to open content dialog:', error)
    alert('无法打开编辑器，请重试')
  }
}
```

**改进点：**
- ✅ 在打开对话框前清理旧状态
- ✅ 使用 `await` 等待数据加载完成
- ✅ 只有数据加载成功后才打开对话框
- ✅ 添加错误处理和用户提示

### 3. **改进 `handleContentSave` 函数**
```typescript
const handleContentSave = async () => {
  // 验证 categoryDetail 是否存在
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
```

**改进点：**
- ✅ 在保存前验证 `categoryDetail` 是否存在
- ✅ 添加详细的日志用于调试
- ✅ 改进错误处理和用户提示

### 4. **添加状态清理逻辑**
```typescript
// Clean up category detail when content dialog is closed
useEffect(() => {
  if (!isContentDialogOpen) {
    // 清理选中状态
    setSelectedCategory(null)

    // 延迟清理 categoryDetail，避免快速打开/关闭时的竞态条件
    const timer = setTimeout(() => {
      setCategoryDetail(null)
      setContentBlocks([])
    }, 300)

    return () => clearTimeout(timer)
  }
}, [isContentDialogOpen])
```

**改进点：**
- ✅ 对话框关闭时自动清理状态
- ✅ 使用延迟清理，避免竞态条件
- ✅ 清理定时器以避免内存泄漏

### 5. **增强后端日志**
```typescript
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    console.log('POST /api/categories/[id]/content - Category ID:', id)

    const body = await request.json()
    const { blocks } = body

    console.log('Content blocks to save:', blocks?.substring(0, 100) + '...')

    // Check if category exists
    const category = await db.category.findUnique({
      where: { id }
    })

    if (!category) {
      console.error('Category not found:', id)
      return NextResponse.json(
        { error: 'Category not found' },
        { status: 404 }
      )
    }

    console.log('Category found:', category.name)
    // ... 保存逻辑

    console.log('Content saved successfully:', content.id)
    return NextResponse.json(content)
  } catch (error) {
    console.error('Failed to save content:', error)
    return NextResponse.json(
      { error: 'Failed to save content' },
      { status: 500 }
    )
  }
}
```

**改进点：**
- ✅ 添加详细的日志用于调试
- ✅ 记录分类ID和内容块
- ✅ 记录操作结果

## 修复效果

### 修复前的问题：
1. ❌ 对话框打开时，数据还在加载中
2. ❌ 用户可能在数据加载前点击保存
3. ❌ 保存时 `categoryDetail` 可能是 `null`
4. ❌ 错误信息不明确，难以调试
5. ❌ 对话框关闭后状态未清理

### 修复后的改进：
1. ✅ 对话框只在数据加载完成后打开
2. ✅ 保存前验证 `categoryDetail` 是否存在
3. ✅ 打开对话框前清理旧状态
4. ✅ 关闭对话框后自动清理状态
5. ✅ 详细的日志用于调试
6. ✅ 清晰的错误提示

## 测试验证

### 正常流程：
1. 点击"编辑内容"按钮
2. 等待数据加载完成（对话框打开）
3. 添加/修改内容
4. 点击"保存"按钮
5. ✅ 保存成功，对话框关闭

### 异常流程：
1. 点击"编辑内容"按钮
2. 如果数据加载失败
3. ✅ 显示错误提示，对话框不打开
4. ❌ 不会出现"Category not found"错误

### 快速操作：
1. 打开对话框后立即关闭
2. 再次打开对话框
3. ✅ 状态已清理，使用正确的数据

## 使用建议

### 对用户：
1. **等待对话框完全打开**：对话框打开前会加载数据，请等待对话框完全打开后再操作
2. **遇到错误提示**：如果看到"分类信息未加载，请关闭后重新打开"，请关闭对话框后重新点击"编辑内容"
3. **保存成功后**：保存成功后对话框会自动关闭，无需手动关闭

### 对开发者：
1. **查看日志**：如果出现问题，查看浏览器控制台和服务器日志
2. **检查数据库**：确认分类是否存在
3. **检查网络请求**：确认API请求和响应是否正常

## 总结

通过改进异步数据加载的时序管理、增强错误处理和状态管理，成功修复了"Category not found"保存错误。现在系统能够：

1. ✅ 确保在数据加载完成后才允许操作
2. ✅ 提供清晰的错误提示
3. ✅ 正确管理状态，避免竞态条件
4. ✅ 提供详细的日志用于调试

用户体验得到显著提升，问题得到彻底解决。
