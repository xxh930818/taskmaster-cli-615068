"use strict";
/**
 * Shell 命令执行工具
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.vercel = exports.git = exports.npm = void 0;
exports.exec = exec;
exports.execSilent = execSilent;
exports.commandExists = commandExists;
const child_process_1 = require("child_process");
const logger_1 = require("./logger");
async function exec(command, args = [], options = {}) {
    const { cwd = process.cwd(), silent = false, env = {} } = options;
    return new Promise((resolve, reject) => {
        if (!silent) {
            logger_1.logger.info(`执行: ${command} ${args.join(' ')}`);
        }
        const child = (0, child_process_1.spawn)(command, args, {
            cwd,
            shell: true,
            env: { ...process.env, ...env },
        });
        let stdout = '';
        let stderr = '';
        child.stdout?.on('data', (data) => {
            const text = data.toString();
            stdout += text;
            if (!silent)
                process.stdout.write(text);
        });
        child.stderr?.on('data', (data) => {
            const text = data.toString();
            stderr += text;
            if (!silent)
                process.stderr.write(text);
        });
        child.on('close', (code) => {
            if (code === 0) {
                resolve({ stdout, stderr });
            }
            else {
                reject(new Error(`命令执行失败，退出码: ${code}\n${stderr}`));
            }
        });
        child.on('error', (error) => {
            reject(error);
        });
    });
}
async function execSilent(command, args = [], cwd) {
    try {
        const result = await exec(command, args, { cwd, silent: true });
        return result.stdout.trim();
    }
    catch {
        return '';
    }
}
async function commandExists(command) {
    try {
        await execSilent('which', [command]);
        return true;
    }
    catch {
        return false;
    }
}
// 便捷命令
exports.npm = {
    install: (cwd) => exec('npm', ['install', '--silent'], { cwd }),
    build: (cwd) => exec('npm', ['run', 'build'], { cwd }),
    run: (script, cwd) => exec('npm', ['run', script], { cwd }),
    globalAdd: (pkg) => exec('npm', ['install', '-g', pkg]),
};
exports.git = {
    init: (cwd) => execSilent('git', ['init'], cwd),
    add: (files, cwd) => execSilent('git', ['add', files], cwd),
    commit: (message, cwd) => execSilent('git', ['commit', '-m', message], cwd),
};
exports.vercel = {
    deploy: (prod = true, cwd) => exec('vercel', prod ? ['--prod', '--yes'] : ['--yes'], { cwd }),
    login: () => exec('vercel', ['login']),
};
//# sourceMappingURL=shell.js.map