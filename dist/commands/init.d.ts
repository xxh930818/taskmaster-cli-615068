/**
 * init 命令 - 创建新的 Taskmaster 项目
 */
export interface InitOptions {
    dir: string;
    deploy?: boolean;
}
export declare function initCommand(name: string | undefined, options: InitOptions): Promise<void>;
//# sourceMappingURL=init.d.ts.map