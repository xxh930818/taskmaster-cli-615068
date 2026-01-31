"use strict";
/**
 * init 命令 - 创建新的 Taskmaster 项目
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.initCommand = initCommand;
const path_1 = __importDefault(require("path"));
const files_1 = require("../utils/files");
const logger_1 = require("../utils/logger");
const shell_1 = require("../utils/shell");
const template_1 = require("../template");
const fs = __importStar(require("fs-extra"));
async function initCommand(name, options) {
    logger_1.logger.header('创建 Taskmaster 项目');
    const projectName = name || 'taskmaster-app';
    const targetDir = path_1.default.resolve(options.dir, projectName);
    // 检查目录
    if (await fs.pathExists(targetDir)) {
        const files = await fs.readdir(targetDir);
        if (files.length > 0) {
            logger_1.logger.error(`目录不为空: ${targetDir}`);
            logger_1.logger.info('请使用空目录或指定其他目录');
            process.exit(1);
        }
    }
    // 创建目录结构
    const spinner = logger_1.logger.start('创建目录结构...');
    const dirs = [
        'app/practice/[id]',
        'components',
        'lib',
        'types',
        'public/audio',
    ];
    for (const dir of dirs) {
        await (0, files_1.ensureDir)(path_1.default.join(targetDir, dir));
    }
    spinner.succeed('目录结构创建完成');
    // 复制模板文件
    spinner.text = '生成项目文件...';
    const templateDir = path_1.default.join(__dirname, '../../template');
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
    for (const file of (0, template_1.getTemplateFiles)()) {
        await (0, template_1.generateTemplate)(targetDir, file);
    }
    // 复制源文件（如果从 CLI 包运行）
    for (const file of sourceFiles) {
        const srcPath = path_1.default.join(templateDir, file);
        const destPath = path_1.default.join(targetDir, file);
        if (await fs.pathExists(srcPath)) {
            await fs.copy(srcPath, destPath);
            await (0, files_1.ensureDir)(path_1.default.dirname(destPath));
        }
    }
    spinner.succeed('项目文件生成完成');
    // 更新 package.json 中的项目名
    const pkgPath = path_1.default.join(targetDir, 'package.json');
    const pkg = await fs.readJson(pkgPath);
    pkg.name = projectName;
    await fs.writeJson(pkgPath, pkg, { spaces: 2 });
    // 初始化 Git
    spinner.text = '初始化 Git 仓库...';
    try {
        await shell_1.git.init(targetDir);
        await shell_1.git.add('.', targetDir);
        await shell_1.git.commit('Initial commit: Taskmaster App', targetDir);
        spinner.succeed('Git 仓库初始化完成');
    }
    catch {
        spinner.warn('Git 初始化跳过（可能未安装 Git）');
    }
    // 安装依赖
    spinner.text = '安装依赖...';
    try {
        await shell_1.npm.install(targetDir);
        spinner.succeed('依赖安装完成');
    }
    catch (error) {
        spinner.fail('依赖安装失败');
        throw error;
    }
    // 构建项目
    spinner.text = '构建项目...';
    try {
        await shell_1.npm.build(targetDir);
        spinner.succeed('项目构建完成');
    }
    catch (error) {
        spinner.fail('项目构建失败');
        throw error;
    }
    // 部署（如果指定）
    if (options.deploy !== false) {
        const { deployCommand } = await Promise.resolve().then(() => __importStar(require('./deploy')));
        logger_1.logger.info('\n开始部署...');
        await deployCommand({ cwd: targetDir });
    }
    // 完成
    logger_1.logger.footer();
    console.log(`\n  📁 项目位置: ${targetDir}`);
    console.log(`  🚀 进入目录: cd ${projectName}`);
    console.log(`  ▶️  启动开发: npm run dev\n`);
}
//# sourceMappingURL=init.js.map