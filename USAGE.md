# Taskmaster CLI - 分发指南

## 已创建的 CLI 工具

```
taskmaster-cli/
├── src/                    # 源代码
│   ├── commands/          # 命令实现
│   │   ├── init.ts        # 初始化命令
│   │   └── deploy.ts      # 部署命令
│   ├── utils/             # 工具函数
│   ├── template/          # 模板生成
│   └── index.ts           # CLI 入口
├── template/              # 项目模板文件
├── dist/                  # 编译输出（运行 npm run build 后）
├── README.md              # 使用文档
├── PUBLISH.md             # 发布指南
└── package.json
```

## 🚀 使用方式

### 方式 1: 本地测试（当前可用）

```bash
# 进入 CLI 目录
cd taskmaster-cli

# 构建并链接
npm run build
npm link

# 使用 CLI
taskmaster init test-app
taskmaster --help
```

### 方式 2: 发布到 npm（推荐给其他用户使用）

#### 步骤 1: 修改 package.json

```json
{
  "name": "@你的npm用户名/taskmaster-cli",
  "author": "你的名字",
  "repository": {
    "url": "https://github.com/你的用户名/taskmaster-cli.git"
  }
}
```

#### 步骤 2: 发布

```bash
# 登录 npm
npm login

# 发布
npm publish --access public
```

#### 步骤 3: 其他人安装使用

```bash
# 全局安装
npm install -g @你的npm用户名/taskmaster-cli

# 创建项目
taskmaster init my-app

# 部署
cd my-app
taskmaster deploy
```

### 方式 3: 创建 GitHub 模板仓库

```bash
# 推送到 GitHub
gh repo create taskmaster-cli --public --source=. --remote=origin
git push -u origin main

# 设置为模板（在 GitHub 网页操作）
# Settings -> 勾选 "Template repository"
```

其他人使用：

```bash
# 使用 degit
npx degit 你的用户名/taskmaster-cli my-cli
cd my-cli
npm install
npm run build
npm link
```

### 方式 4: 创建 npx 包（create-*）

创建单独的包 `create-taskmaster-app`：

```bash
mkdir create-taskmaster-app
cd create-taskmaster-app

# package.json
{
  "name": "create-taskmaster-app",
  "bin": "index.js",
  "files": ["*"]
}
```

使用：

```bash
npx create-taskmaster-app my-app
```

---

## 📦 快速分享脚本

创建一个简单的安装脚本 `install.sh`：

```bash
#!/bin/bash
echo "🚀 安装 Taskmaster CLI..."

# 检查 Node.js
if ! command -v node &> /dev/null; then
    echo "❌ 请先安装 Node.js: https://nodejs.org/"
    exit 1
fi

# 方式 1: 如果已发布到 npm
# npm install -g @你的用户名/taskmaster-cli

# 方式 2: 从 GitHub 安装
echo "从 GitHub 克隆..."
git clone https://github.com/你的用户名/taskmaster-cli.git ~/.taskmaster-cli
cd ~/.taskmaster-cli
npm install
npm run build
npm link

echo "✅ 安装完成！"
echo "   使用: taskmaster init <项目名>"
```

使用：

```bash
curl -sSL https://raw.githubusercontent.com/你的用户名/taskmaster-cli/main/install.sh | bash
```

---

## 🎯 推荐方案总结

| 方案 | 适用场景 | 难度 |
|------|----------|------|
| **npm 发布** | 公开使用，任何人都可以安装 | ⭐⭐ |
| **GitHub 模板** | 团队内部使用，需要可定制化 | ⭐ |
| **npx create-* | 与 Next.js、Vue 等类似的使用体验 | ⭐⭐⭐ |
| **安装脚本** | 快速分享给小团队 | ⭐ |

### 我的建议

1. **先发布到 GitHub** 作为模板仓库
2. **然后发布到 npm** 作为 `@你的用户名/taskmaster-cli`
3. **创建 `create-taskmaster-app`** 包提供更好的用户体验

---

## 📝 使用示例

### 安装后

```bash
# 创建新项目
taskmaster init my-english-app

# 输出:
# ══════════════════════════════════════════════════
#   创建 Taskmaster 项目
# ══════════════════════════════════════════════════
#
# ✓ 创建目录结构
# ✓ 生成项目文件
# ✓ 初始化 Git 仓库
# ✓ 安装依赖
# ✓ 构建项目
# ✓ 部署到 Vercel
#
# ══════════════════════════════════════════════════
#   ✅ 完成！
# ══════════════════════════════════════════════════
#
# 📁 项目位置: /path/to/my-english-app
# 🚀 进入目录: cd my-english-app
# ▶️  启动开发: npm run dev
```

### 部署现有项目

```bash
cd existing-project
taskmaster deploy
```

---

## 🔧 常见问题

### Q: npm publish 失败，提示 403？

A: 包名可能被占用，尝试：
1. 使用 scoped 名称：`@你的用户名/taskmaster-cli`
2. 添加 `--access public` 参数

### Q: Windows 上安装失败？

A: 确保以管理员身份运行 PowerShell：
```powershell
npm install -g @你的用户名/taskmaster-cli
```

### Q: 如何更新 CLI？

A:
```bash
# 全局安装的包
npm update -g @你的用户名/taskmaster-cli

# 或重新安装
npm install -g @你的用户名/taskmaster-cli@latest
```

---

## 📚 相关链接

- [npm 发布文档](https://docs.npmjs.com/cli/v9/commands/npm-publish)
- [GitHub 模板仓库](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-template-repository)
- [npx 使用指南](https://docs.npmjs.com/cli/v9/commands/npx)

---

需要帮助？请查看 `PUBLISH.md` 获取详细的发布步骤。
