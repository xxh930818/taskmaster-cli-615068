"use strict";
/**
 * 日志工具
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.logger = exports.Logger = void 0;
const chalk_1 = __importDefault(require("chalk"));
const ora_1 = __importDefault(require("ora"));
class Logger {
    constructor() {
        this.spinner = null;
    }
    info(message) {
        console.log(chalk_1.default.cyan(`[INFO] ${message}`));
    }
    success(message) {
        console.log(chalk_1.default.green(`[SUCCESS] ${message}`));
    }
    warning(message) {
        console.log(chalk_1.default.yellow(`[WARNING] ${message}`));
    }
    error(message) {
        console.log(chalk_1.default.red(`[ERROR] ${message}`));
    }
    start(text) {
        this.spinner = (0, ora_1.default)({
            text,
            color: 'cyan',
        }).start();
        return this.spinner;
    }
    stop(message, symbol) {
        if (this.spinner) {
            if (message) {
                this.spinner.succeed(message);
            }
            else {
                this.spinner.stop();
            }
            this.spinner = null;
        }
    }
    fail(message) {
        if (this.spinner) {
            this.spinner.fail(message);
            this.spinner = null;
        }
    }
    header(title) {
        console.log('\n' + chalk_1.default.cyan('═'.repeat(50)));
        console.log(chalk_1.default.cyan(`  ${title}`));
        console.log(chalk_1.default.cyan('═'.repeat(50)) + '\n');
    }
    footer() {
        console.log('\n' + chalk_1.default.green('═'.repeat(50)));
        console.log(chalk_1.default.green('  ✅ 完成！'));
        console.log(chalk_1.default.green('═'.repeat(50)) + '\n');
    }
}
exports.Logger = Logger;
exports.logger = new Logger();
//# sourceMappingURL=logger.js.map