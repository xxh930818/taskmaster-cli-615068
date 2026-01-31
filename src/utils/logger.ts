/**
 * 日志工具
 */

import chalk from 'chalk';
import ora, { Ora } from 'ora';

export class Logger {
  private spinner: Ora | null = null;

  info(message: string) {
    console.log(chalk.cyan(`[INFO] ${message}`));
  }

  success(message: string) {
    console.log(chalk.green(`[SUCCESS] ${message}`));
  }

  warning(message: string) {
    console.log(chalk.yellow(`[WARNING] ${message}`));
  }

  error(message: string) {
    console.log(chalk.red(`[ERROR] ${message}`));
  }

  start(text: string): Ora {
    this.spinner = ora({
      text,
      color: 'cyan',
    }).start();
    return this.spinner;
  }

  stop(message?: string, symbol?: string) {
    if (this.spinner) {
      if (message) {
        this.spinner.succeed(message);
      } else {
        this.spinner.stop();
      }
      this.spinner = null;
    }
  }

  fail(message: string) {
    if (this.spinner) {
      this.spinner.fail(message);
      this.spinner = null;
    }
  }

  header(title: string) {
    console.log('\n' + chalk.cyan('═'.repeat(50)));
    console.log(chalk.cyan(`  ${title}`));
    console.log(chalk.cyan('═'.repeat(50)) + '\n');
  }

  footer() {
    console.log('\n' + chalk.green('═'.repeat(50)));
    console.log(chalk.green('  ✅ 完成！'));
    console.log(chalk.green('═'.repeat(50)) + '\n');
  }
}

export const logger = new Logger();
