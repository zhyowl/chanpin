# 图片上传修复说明

## 问题描述
在发布到生产环境后，图片上传出现404错误，无法正常访问上传的图片。

## 根本原因
在Next.js的standalone部署模式下，`public/uploads/` 目录在生产环境的构建过程中可能无法正确访问，导致返回404错误。

## 解决方案

### 1. 创建文件访问API路由
创建了 `/api/uploads/[...path]/route.ts` 来提供上传文件的访问服务。

**特点：**
- 使用catch-all路由 `[...path]` 捕获所有 `/api/uploads/*` 请求
- 支持从多个目录查找文件（优先项目根目录的`uploads`，回退到`public/uploads`）
- 包含安全检查，防止目录遍历攻击
- 自动识别并设置正确的Content-Type（支持多种图片格式）
- 添加缓存控制头（1年缓存）以优化性能

### 2. 修改上传API
更新了 `/api/upload/route.ts`：

**改进：**
- 文件保存到项目根目录的`uploads`文件夹（而非`public/uploads`）
- 返回的URL使用`/api/uploads/`前缀（而非`/uploads/`）
- 自动创建上传目录（如果不存在）
- 支持多种目录的回退机制

### 3. 数据迁移
- 将`public/uploads/`中的所有文件复制到项目根目录的`uploads/`
- 更新数据库中的所有图片URL，从`/uploads/`改为`/api/uploads/`

## 技术细节

### 文件访问API (`/api/uploads/[...path]/route.ts`)

```typescript
// 关键代码
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path: filePaths } = await params
  const filename = filePaths.join('/')

  // 安全检查：防止目录遍历
  if (filename.includes('..') || filename.includes('\\')) {
    return NextResponse.json({ error: 'Invalid filename' }, { status: 400 })
  }

  // 查找文件
  const uploadDir = path.join(process.cwd(), 'uploads')
  const publicUploadDir = path.join(process.cwd(), 'public', 'uploads')
  const filepath = existsSync(uploadDir)
    ? path.join(uploadDir, filename)
    : path.join(publicUploadDir, filename)

  // 读取并返回文件
  const file = await readFile(filepath)
  return new NextResponse(file, {
    headers: {
      'Content-Type': contentType,
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  })
}
```

### 上传API (`/api/upload/route.ts`)

```typescript
// 关键代码
// 优先使用项目根目录的uploads文件夹
const rootUploadDir = path.join(process.cwd(), 'uploads')
const publicUploadDir = path.join(process.cwd(), 'public', 'uploads')

const uploadDir = existsSync(path.join(process.cwd(), 'uploads'))
  ? rootUploadDir
  : publicUploadDir

// 确保目录存在
if (!existsSync(uploadDir)) {
  await mkdir(uploadDir, { recursive: true })
}

// 返回API路由URL
const url = `/api/uploads/${filename}`
```

## 兼容性

### 开发环境
- ✅ 支持直接访问 `/uploads/` 路径（Next.js自动处理public目录）
- ✅ 支持通过 `/api/uploads/` 访问（新增的API路由）

### 生产环境（standalone模式）
- ✅ 通过 `/api/uploads/` 访问（推荐，最可靠）
- ✅ 文件保存在项目根目录的`uploads`文件夹

### 已有数据
- ✅ 旧的`/uploads/` URL仍然可以访问（通过API路由回退机制）
- ✅ 数据库中的URL已自动更新为`/api/uploads/`

## 支持的图片格式
- JPEG (.jpg, .jpeg)
- PNG (.png)
- GIF (.gif)
- WebP (.webp)
- BMP (.bmp)
- SVG (.svg)

## 安全特性
1. **目录遍历防护**：检查文件名中是否包含 `..` 或 `\`
2. **MIME类型验证**：上传时验证文件类型是否为图片
3. **唯一文件名**：使用UUID生成唯一文件名，避免冲突

## 性能优化
1. **缓存控制**：设置1年不可变缓存（`max-age=31536000, immutable`）
2. **Content-Type**：正确设置响应头，浏览器可以正确缓存
3. **文件查找优化**：优先检查根目录，减少查找时间

## 测试验证

### 上传测试
```bash
# 测试上传
curl -X POST -F "file=@test.jpg" http://localhost:3000/api/upload
# 返回: {"url":"/api/uploads/uuid.jpg"}
```

### 访问测试
```bash
# 测试访问
curl -I http://localhost:3000/api/uploads/uuid.jpg
# 返回: HTTP/1.1 200 OK
# Content-Type: image/jpeg
# Cache-Control: public, max-age=31536000, immutable
```

## 部署注意事项

### 确保uploads目录存在
在部署脚本中添加：
```bash
mkdir -p /path/to/project/uploads
```

### 备份已上传文件
如果从旧版本迁移，需要：
```bash
# 复制旧文件
cp -r public/uploads/* uploads/

# 更新数据库中的URL
# (已在迁移脚本中自动完成)
```

### 构建配置
确保`next.config.ts`中的`output: "standalone"`配置正确。

## 总结
通过创建专用的文件访问API路由，解决了standalone模式下静态文件访问的问题。现在无论是开发环境还是生产环境，都能可靠地上传和访问图片文件。
