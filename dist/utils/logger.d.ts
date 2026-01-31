/**
 * 日志工具
 */
import { Ora } from 'ora';
export declare class Logger {
    private spinner;
    info(message: string): void;
    success(message: string): void;
    warning(message: string): void;
    error(message: string): void;
    start(text: string): Ora;
    stop(message?: string, symbol?: string): void;
    fail(message: string): void;
    header(title: string): void;
    footer(): void;
}
export declare const logger: Logger;
//# sourceMappingURL=logger.d.ts.map