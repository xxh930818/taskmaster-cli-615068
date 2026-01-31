# Taskmaster CLI

Taskmaster 英语口语练习应用的快速创建和部署工具。

## 安装

### 全局安装（推荐）

```bash
npm install -g @yourorg/taskmaster-cli
```

### 本地安装

```bash
npm install @yourorg/taskmaster-cli
```

## 使用方法

### 创建新项目

```bash
# 创建新项目并自动部署
taskmaster init my-app

# 只创建项目，不部署
taskmaster init my-app --no-deploy

# 在指定目录创建
taskmaster init my-app --dir ./projects
```

### 部署现有项目

```bash
# 进入项目目录
cd my-app

# 部署到生产环境
taskmaster deploy

# 部署到预览环境
taskmaster deploy --preview
```

## 命令

| 命令 | 说明 |
|------|------|
| `taskmaster init [name]` | 创建新项目 |
| `taskmaster deploy` | 部署当前项目 |
| `taskmaster --help` | 显示帮助 |

## 创建的项目结构

```
taskmaster-app/
├── app/
│   ├── layout.tsx           # 根布局
│   ├── page.tsx             # 首页
│   ├── practice/
│   │   └── [id]/page.tsx    # 练习页面
│   └── globals.css
├── components/
│   ├── ScenarioCard.tsx
│   ├── DialogueBox.tsx
│   ├── VoiceRecorder.tsx
│   └── Feedback.tsx
├── lib/
│   ├── speech.ts            # Web Speech API
│   └── scenarios.ts         # 场景数据
├── types/
│   └── index.ts
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## 开发

```bash
# 克隆仓库
git clone https://github.com/yourorg/taskmaster-cli.git

# 安装依赖
cd taskmaster-cli
npm install

# 构建
npm run build

# 链接到本地（用于测试）
npm link

# 测试
taskmaster init test-app
```

## 发布

```bash
# 构建
npm run build

# 发布到 npm
npm publish
```

## 配置

### 环境变量

- `VERCEL_TOKEN` - Vercel API Token（可选，用于 CI/CD）
- `GITHUB_TOKEN` - GitHub Token（可选，用于创建仓库）

### 自定义模板

你可以修改 `src/template/index.ts` 来自定义生成的项目文件。

## 常见问题

### Vercel 登录失败

```bash
vercel login
```

### 权限错误

```bash
# Linux/Mac
sudo npm install -g @yourorg/taskmaster-cli

# Windows（以管理员身份运行 PowerShell）
npm install -g @yourorg/taskmaster-cli
```

### 端口被占用

```bash
# 查看占用端口的进程
lsof -i :3000

# 杀死进程
kill -9 <PID>
```

## 许可证

MIT

## 贡献

欢迎提交 Issue 和 Pull Request！
