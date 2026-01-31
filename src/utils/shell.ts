/**
 * Shell 命令执行工具
 */

import { spawn } from 'child_process';
import { logger } from './logger';

export interface ExecOptions {
  cwd?: string;
  silent?: boolean;
  env?: Record<string, string>;
}

export async function exec(
  command: string,
  args: string[] = [],
  options: ExecOptions = {}
): Promise<{ stdout: string; stderr: string }> {
  const { cwd = process.cwd(), silent = false, env = {} } = options;

  return new Promise((resolve, reject) => {
    if (!silent) {
      logger.info(`执行: ${command} ${args.join(' ')}`);
    }

    const child = spawn(command, args, {
      cwd,
      shell: true,
      env: { ...process.env, ...env },
    });

    let stdout = '';
    let stderr = '';

    child.stdout?.on('data', (data) => {
      const text = data.toString();
      stdout += text;
      if (!silent) process.stdout.write(text);
    });

    child.stderr?.on('data', (data) => {
      const text = data.toString();
      stderr += text;
      if (!silent) process.stderr.write(text);
    });

    child.on('close', (code) => {
      if (code === 0) {
        resolve({ stdout, stderr });
      } else {
        reject(new Error(`命令执行失败，退出码: ${code}\n${stderr}`));
      }
    });

    child.on('error', (error) => {
      reject(error);
    });
  });
}

export async function execSilent(
  command: string,
  args: string[] = [],
  cwd?: string
): Promise<string> {
  try {
    const result = await exec(command, args, { cwd, silent: true });
    return result.stdout.trim();
  } catch {
    return '';
  }
}

export async function commandExists(command: string): Promise<boolean> {
  try {
    await execSilent('which', [command]);
    return true;
  } catch {
    return false;
  }
}

// 便捷命令
export const npm = {
  install: (cwd?: string) => exec('npm', ['install', '--silent'], { cwd }),
  build: (cwd?: string) => exec('npm', ['run', 'build'], { cwd }),
  run: (script: string, cwd?: string) => exec('npm', ['run', script], { cwd }),
  globalAdd: (pkg: string) => exec('npm', ['install', '-g', pkg]),
};

export const git = {
  init: (cwd?: string) => execSilent('git', ['init'], cwd),
  add: (files: string, cwd?: string) => execSilent('git', ['add', files], cwd),
  commit: (message: string, cwd?: string) =>
    execSilent('git', ['commit', '-m', message], cwd),
};

export const vercel = {
  deploy: (prod: boolean = true, cwd?: string) =>
    exec('vercel', prod ? ['--prod', '--yes'] : ['--yes'], { cwd }),
  login: () => exec('vercel', ['login']),
};
