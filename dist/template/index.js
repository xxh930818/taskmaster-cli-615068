"use strict";
/**
 * 项目模板生成器
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateTemplate = generateTemplate;
exports.getTemplateFiles = getTemplateFiles;
const path_1 = require("path");
const files_1 = require("../utils/files");
// 模板内容
const templates = {
    'package.json': JSON.stringify({
        name: 'taskmaster-app',
        version: '0.1.0',
        private: true,
        scripts: {
            dev: 'next dev',
            build: 'next build',
            start: 'next start',
            lint: 'next lint',
            deploy: 'vercel --prod',
        },
        dependencies: {
            next: '^14.2.0',
            react: '^18.3.0',
            'react-dom': '^18.3.0',
            zustand: '^4.5.0',
            'lucide-react': '^0.563.0',
        },
        devDependencies: {
            '@types/node': '^20.11.0',
            '@types/react': '^18.3.0',
            '@types/react-dom': '^18.3.0',
            autoprefixer: '^10.4.17',
            postcss: '^8.4.35',
            tailwindcss: '^3.4.1',
            typescript: '^5.3.0',
        },
    }, null, 2),
    'tsconfig.json': JSON.stringify({
        compilerOptions: {
            target: 'ES2017',
            lib: ['dom', 'dom.iterable', 'esnext'],
            allowJs: true,
            skipLibCheck: true,
            strict: true,
            noEmit: true,
            esModuleInterop: true,
            module: 'esnext',
            moduleResolution: 'bundler',
            resolveJsonModule: true,
            isolatedModules: true,
            jsx: 'preserve',
            incremental: true,
            plugins: [{ name: 'next' }],
            paths: {
                '@/*': ['./*'],
            },
        },
        include: [
            'next-env.d.ts',
            'app/**/*.ts',
            'app/**/*.tsx',
            'components/**/*.ts',
            'components/**/*.tsx',
            'lib/**/*.ts',
            'types/**/*.ts',
            '.next/types/**/*.ts',
        ],
        exclude: ['node_modules'],
    }, null, 2),
    'next.config.js': `/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
};

module.exports = nextConfig;`,
    'tailwind.config.ts': `import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
      },
    },
  },
  plugins: [],
};

export default config;`,
    'postcss.config.js': `module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}`,
    '.gitignore': `# Dependencies
node_modules
/.pnp
.pnp.js

# Next.js
/.next/
/out/

# Misc
.DS_Store
*.pem

# Vercel
.vercel

# TypeScript
*.tsbuildinfo
next-env.d.ts

# Logs
*.log`,
    'app/layout.tsx': `import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Taskmaster - English Speaking Practice',
  description: 'Practice English speaking through interactive scenario-based conversations',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
          {children}
        </div>
      </body>
    </html>
  );
}`,
    'app/globals.css': `@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --foreground-rgb: 0, 0, 0;
  --background-start-rgb: 214, 219, 220;
  --background-end-rgb: 255, 255, 255;
}

body {
  color: rgb(var(--foreground-rgb));
  background: linear-gradient(
      to bottom,
      transparent,
      rgb(var(--background-end-rgb))
    )
    rgb(var(--background-start-rgb));
}

* {
  transition-property: color, background-color, border-color;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}

::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #f3f4f6;
}

::-webkit-scrollbar-thumb {
  background: #d1d5db;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #9ca3af;
}`,
    'types/index.ts': `export interface Dialogue {
  role: 'assistant' | 'user';
  text: string;
  translation?: string;
}

export interface Scenario {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  category: string;
  dialogues: Dialogue[];
  tips: string[];
}

export interface PracticeState {
  currentScenario: Scenario | null;
  currentIndex: number;
  isRecording: boolean;
  userTranscript: string;
  feedback: string | null;
  isCompleted: boolean;
}`,
};
async function generateTemplate(targetDir, filePath) {
    const fullPath = (0, path_1.join)(targetDir, filePath);
    const content = templates[filePath];
    if (!content) {
        throw new Error(`模板不存在: ${filePath}`);
    }
    await (0, files_1.writeFile)(fullPath, content);
}
function getTemplateFiles() {
    return Object.keys(templates);
}
//# sourceMappingURL=index.js.map