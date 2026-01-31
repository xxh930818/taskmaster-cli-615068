#!/usr/bin/env node
"use strict";
/**
 * Taskmaster CLI - 主入口
 *
 * 用法:
 *   taskmaster init [项目名]     # 创建新项目
 *   taskmaster deploy            # 部署当前项目
 *   taskmaster --help            # 显示帮助
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const chalk_1 = __importDefault(require("chalk"));
const init_1 = require("./commands/init");
const deploy_1 = require("./commands/deploy");
const program = new commander_1.Command();
// CLI 信息
program
    .name('taskmaster')
    .description('Taskmaster 英语口语练习应用 - 快速创建和部署工具')
    .version('1.0.0');
// 初始化命令
program
    .command('init [name]')
    .description('创建新的 Taskmaster 项目')
    .option('-d, --dir <path>', '目标目录', '.')
    .option('--no-deploy', '只创建项目，不部署')
    .action(init_1.initCommand);
// 部署命令
program
    .command('deploy')
    .description('部署当前项目到 Vercel')
    .option('--prod', '部署到生产环境（默认）')
    .option('--preview', '部署到预览环境')
    .action(deploy_1.deployCommand);
// 解析参数
program.parse(process.argv);
// 默认显示帮助（如果没有命令）
if (!process.argv.slice(2).length) {
    program.outputHelp();
}
// 欢迎信息
console.log(chalk_1.default.cyan('\n🎤 Taskmaster CLI - 英语口语练习应用\n'));
//# sourceMappingURL=index.js.map