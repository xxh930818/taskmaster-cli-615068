"use strict";
/**
 * deploy 命令 - 部署到 Vercel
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
exports.deployCommand = deployCommand;
const path_1 = __importDefault(require("path"));
const logger_1 = require("../utils/logger");
const shell_1 = require("../utils/shell");
const fs = __importStar(require("fs-extra"));
async function deployCommand(options = {}) {
    const cwd = options.cwd || process.cwd();
    // 检查是否是有效的项目
    const pkgPath = path_1.default.join(cwd, 'package.json');
    if (!(await fs.pathExists(pkgPath))) {
        logger_1.logger.error('未找到 package.json，请确保在项目根目录运行');
        process.exit(1);
    }
    logger_1.logger.header('部署到 Vercel');
    // 检查 Vercel CLI
    const spinner = logger_1.logger.start('检查 Vercel CLI...');
    const hasVercel = await (0, shell_1.commandExists)('vercel');
    if (!hasVercel) {
        spinner.text = '安装 Vercel CLI...';
        try {
            await shell_1.npm.globalAdd('vercel');
            spinner.succeed('Vercel CLI 安装完成');
        }
        catch {
            spinner.fail('Vercel CLI 安装失败');
            logger_1.logger.info('请手动安装: npm install -g vercel');
            process.exit(1);
        }
    }
    else {
        spinner.succeed('Vercel CLI 已安装');
    }
    // 检查是否已登录
    spinner.text = '检查 Vercel 登录状态...';
    // 注意：实际检查需要调用 vercel whoami，这里简化处理
    // 部署
    const isProd = options.prod !== false && !options.preview;
    spinner.text = isProd ? '部署到生产环境...' : '部署到预览环境...';
    try {
        const result = await shell_1.vercel.deploy(isProd, cwd);
        // 提取 URL
        const urlMatch = result.stdout.match(/https?:\/\/[^\s]+\.vercel\.app/);
        if (urlMatch) {
            spinner.succeed('部署成功！');
            console.log('\n' + '  '.repeat(20));
            console.log(`  🌐 访问地址: ${urlMatch[0]}`);
            console.log('  '.repeat(20) + '\n');
        }
        else {
            spinner.succeed('部署完成！');
        }
    }
    catch (error) {
        spinner.fail('部署失败');
        logger_1.logger.error(error.message);
        // 检查是否是登录问题
        if (error.message.includes('auth') || error.message.includes('token')) {
            logger_1.logger.info('请先登录 Vercel: vercel login');
        }
        process.exit(1);
    }
    logger_1.logger.footer();
}
//# sourceMappingURL=deploy.js.map