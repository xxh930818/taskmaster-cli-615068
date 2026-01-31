/**
 * init 命令 - 创建新的 Taskmaster 项目
 */

import path from 'path';
import { ensureDir } from '../utils/files';
import { logger } from '../utils/logger';
import { exec, npm, git, commandExists } from '../utils/shell';
import { generateTemplate, getTemplateFiles } from '../template';
import * as fs from 'fs-extra';

export interface InitOptions {
  dir: string;
  deploy?: boolean;
}

export async function initCommand(name: string | undefined, options: InitOptions) {
  logger.header('创建 Taskmaster 项目');

  const projectName = name || 'taskmaster-app';
  const targetDir = path.resolve(options.dir, projectName);

  // 检查目录
  if (await fs.pathExists(targetDir)) {
    const files = await fs.readdir(targetDir);
    if (files.length > 0) {
      logger.error(`目录不为空: ${targetDir}`);
      logger.info('请使用空目录或指定其他目录');
      process.exit(1);
    }
  }

  // 创建目录结构
  const spinner = logger.start('创建目录结构...');
  const dirs = [
    'app/practice/[id]',
    'components',
    'lib',
    'types',
    'public/audio',
  ];

  for (const dir of dirs) {
    await ensureDir(path.join(targetDir, dir));
  }
  spinner.succeed('目录结构创建完成');

  // 复制模板文件
  spinner.text = '生成项目文件...';
  const templateDir = path.join(__dirname, '../../template');
  const sourceFiles = [
    'lib/speech.ts',
    'lib/scenarios.ts',
    'components/ScenarioCard.tsx',
    'components/DialogueBox.tsx',
    'components/VoiceRecorder.tsx',
    'components/Feedback.tsx',
    'app/page.tsx',
    'app/practice/[id]/page.tsx',
  ];

  // 生成配置文件
  for (const file of getTemplateFiles()) {
    await generateTemplate(targetDir, file);
  }

  // 复制源文件（如果从 CLI 包运行）
  for (const file of sourceFiles) {
    const srcPath = path.join(templateDir, file);
    const destPath = path.join(targetDir, file);

    if (await fs.pathExists(srcPath)) {
      await fs.copy(srcPath, destPath);
      await ensureDir(path.dirname(destPath));
    }
  }

  spinner.succeed('项目文件生成完成');

  // 更新 package.json 中的项目名
  const pkgPath = path.join(targetDir, 'package.json');
  const pkg = await fs.readJson(pkgPath);
  pkg.name = projectName;
  await fs.writeJson(pkgPath, pkg, { spaces: 2 });

  // 初始化 Git
  spinner.text = '初始化 Git 仓库...';
  try {
    await git.init(targetDir);
    await git.add('.', targetDir);
    await git.commit('Initial commit: Taskmaster App', targetDir);
    spinner.succeed('Git 仓库初始化完成');
  } catch {
    spinner.warn('Git 初始化跳过（可能未安装 Git）');
  }

  // 安装依赖
  spinner.text = '安装依赖...';
  try {
    await npm.install(targetDir);
    spinner.succeed('依赖安装完成');
  } catch (error) {
    spinner.fail('依赖安装失败');
    throw error;
  }

  // 构建项目
  spinner.text = '构建项目...';
  try {
    await npm.build(targetDir);
    spinner.succeed('项目构建完成');
  } catch (error) {
    spinner.fail('项目构建失败');
    throw error;
  }

  // 部署（如果指定）
  if (options.deploy !== false) {
    const { deployCommand } = await import('./deploy');
    logger.info('\n开始部署...');
    await deployCommand({ cwd: targetDir });
  }

  // 完成
  logger.footer();

  console.log(`\n  📁 项目位置: ${targetDir}`);
  console.log(`  🚀 进入目录: cd ${projectName}`);
  console.log(`  ▶️  启动开发: npm run dev\n`);
}
