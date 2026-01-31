/**
 * Shell 命令执行工具
 */
export interface ExecOptions {
    cwd?: string;
    silent?: boolean;
    env?: Record<string, string>;
}
export declare function exec(command: string, args?: string[], options?: ExecOptions): Promise<{
    stdout: string;
    stderr: string;
}>;
export declare function execSilent(command: string, args?: string[], cwd?: string): Promise<string>;
export declare function commandExists(command: string): Promise<boolean>;
export declare const npm: {
    install: (cwd?: string) => Promise<{
        stdout: string;
        stderr: string;
    }>;
    build: (cwd?: string) => Promise<{
        stdout: string;
        stderr: string;
    }>;
    run: (script: string, cwd?: string) => Promise<{
        stdout: string;
        stderr: string;
    }>;
    globalAdd: (pkg: string) => Promise<{
        stdout: string;
        stderr: string;
    }>;
};
export declare const git: {
    init: (cwd?: string) => Promise<string>;
    add: (files: string, cwd?: string) => Promise<string>;
    commit: (message: string, cwd?: string) => Promise<string>;
};
export declare const vercel: {
    deploy: (prod?: boolean, cwd?: string) => Promise<{
        stdout: string;
        stderr: string;
    }>;
    login: () => Promise<{
        stdout: string;
        stderr: string;
    }>;
};
//# sourceMappingURL=shell.d.ts.map