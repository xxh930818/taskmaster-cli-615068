# Taskmaster CLI 发布指南

本文档说明如何将 Taskmaster CLI 发布到 npm，供其他项目使用。

## 方式一：发布到 npm（推荐）

### 1. 准备工作

```bash
# 进入 CLI 目录
cd taskmaster-cli

# 如果还没安装依赖
npm install
```

### 2. 配置 package.json

更新以下字段：

```json
{
  "name": "@你的用户名/taskmaster-cli",  // 改成你的 npm 用户名
  "version": "1.0.0",
  "author": "你的名字",
  "repository": {
    "type": "git",
    "url": "https://github.com/你的用户名/taskmaster-cli.git"
  }
}
```

### 3. 构建

```bash
npm run build
```

### 4. 测试（可选）

```bash
# 链接到本地
npm link

# 测试命令
taskmaster init test-app
taskmaster --help

# 取消链接
npm unlink
```

### 5. 登录 npm

```bash
npm login
```

### 6. 发布

```bash
# 首次发布
npm publish --access public

# 更新版本后发布
npm version patch  # 或 minor / major
npm publish
```

### 7. 使用

其他人可以安装使用：

```bash
# 全局安装
npm install -g @你的用户名/taskmaster-cli

# 创建项目
taskmaster init my-app
```

---

## 方式二：创建 GitHub 模板仓库

### 1. 创建仓库

```bash
# 创建 GitHub 仓库
gh repo create taskmaster-template --public --description "Taskmaster 英语口语练习应用模板"

# 推送代码
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/你的用户名/taskmaster-template.git
git push -u origin main
```

### 2. 设置为模板

在 GitHub 仓库页面：
1. 点击 Settings
2. 勾选 "Template repository"

### 3. 使用方式

其他人可以通过以下方式使用：

```bash
# 使用 GitHub CLI
gh repo create my-app --template 你的用户名/taskmaster-template

# 或使用 degit
npx degit 你的用户名/taskmaster-template my-app
cd my-app
npm install
```

---

## 方式三：一键安装脚本

创建一个 curl 安装脚本：

```bash
#!/bin/bash
# install-taskmaster.sh

echo "🚀 安装 Taskmaster CLI..."

# 检查 Node.js
if ! command -v node &> /dev/null; then
    echo "❌ 请先安装 Node.js"
    exit 1
fi

# 创建项目
echo "📦 创建项目..."
npx create-taskmaster-app $1

echo "✅ 完成！"
echo "   cd $1"
echo "   npm run dev"
```

发布到 gist 或作为单独的脚本仓库。

---

## 方式四：创建 npm init 包

创建一个 `create-taskmaster-app` 包：

```bash
mkdir create-taskmaster-app
cd create-taskmaster-app
npm init -y
```

`package.json`:

```json
{
  "name": "create-taskmaster-app",
  "version": "1.0.0",
  "bin": {
    "create-taskmaster-app": "./index.js"
  },
  "files": ["*"],
  "keywords": ["create-taskmaster-app"]
}
```

使用：

```bash
npx create-taskmaster-app my-app
```

---

## 更新发布流程

### 1. 更新版本

```bash
npm version patch  # 1.0.0 -> 1.0.1
npm version minor  # 1.0.1 -> 1.1.0
npm version major  # 1.1.0 -> 2.0.0
```

### 2. 构建并发布

```bash
npm run build
npm publish
```

### 3. 创建 Git Tag

```bash
git tag v1.0.1
git push --tags
```

---

## CI/CD 自动化

### GitHub Actions 示例

`.github/workflows/publish.yml`:

```yaml
name: Publish to npm

on:
  push:
    tags:
      - 'v*'

jobs:
  publish:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - uses: actions/setup-node@v3
        with:
          node-version: 20
          registry-url: 'https://registry.npmjs.org'

      - run: npm ci
      - run: npm run build

      - run: npm publish
        env:
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}
```

---

## 推荐方案

对于你的情况，我推荐：

### 快速方案：GitHub 模板仓库
1. 将当前项目推送到 GitHub
2. 设置为模板仓库
3. 其他人可以用 `gh repo create --template` 使用

### 正式方案：发布 npm 包
1. 完成 CLI 工具开发
2. 发布到 `@你的用户名/taskmaster-cli`
3. 其他人用 `npm install -g @你的用户名/taskmaster-cli`

选择哪种方案取决于你的使用场景：
- **模板仓库**：适合需要自定义代码的场景
- **npm CLI**：适合快速创建标准项目的场景
