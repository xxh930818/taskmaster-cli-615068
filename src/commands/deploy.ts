/**
 * deploy 命令 - 部署到 Vercel
 */

import path from 'path';
import { logger } from '../utils/logger';
import { npm, vercel, commandExists } from '../utils/shell';
import * as fs from 'fs-extra';

export interface DeployOptions {
  cwd?: string;
  prod?: boolean;
  preview?: boolean;
}

export async function deployCommand(options: DeployOptions = {}) {
  const cwd = options.cwd || process.cwd();

  // 检查是否是有效的项目
  const pkgPath = path.join(cwd, 'package.json');
  if (!(await fs.pathExists(pkgPath))) {
    logger.error('未找到 package.json，请确保在项目根目录运行');
    process.exit(1);
  }

  logger.header('部署到 Vercel');

  // 检查 Vercel CLI
  const spinner = logger.start('检查 Vercel CLI...');
  const hasVercel = await commandExists('vercel');

  if (!hasVercel) {
    spinner.text = '安装 Vercel CLI...';
    try {
      await npm.globalAdd('vercel');
      spinner.succeed('Vercel CLI 安装完成');
    } catch {
      spinner.fail('Vercel CLI 安装失败');
      logger.info('请手动安装: npm install -g vercel');
      process.exit(1);
    }
  } else {
    spinner.succeed('Vercel CLI 已安装');
  }

  // 检查是否已登录
  spinner.text = '检查 Vercel 登录状态...';
  // 注意：实际检查需要调用 vercel whoami，这里简化处理

  // 部署
  const isProd = options.prod !== false && !options.preview;
  spinner.text = isProd ? '部署到生产环境...' : '部署到预览环境...';

  try {
    const result = await vercel.deploy(isProd, cwd);

    // 提取 URL
    const urlMatch = result.stdout.match(/https?:\/\/[^\s]+\.vercel\.app/);
    if (urlMatch) {
      spinner.succeed('部署成功！');
      console.log('\n' + '  '.repeat(20));
      console.log(`  🌐 访问地址: ${urlMatch[0]}`);
      console.log('  '.repeat(20) + '\n');
    } else {
      spinner.succeed('部署完成！');
    }
  } catch (error: any) {
    spinner.fail('部署失败');
    logger.error(error.message);

    // 检查是否是登录问题
    if (error.message.includes('auth') || error.message.includes('token')) {
      logger.info('请先登录 Vercel: vercel login');
    }

    process.exit(1);
  }

  logger.footer();
}
