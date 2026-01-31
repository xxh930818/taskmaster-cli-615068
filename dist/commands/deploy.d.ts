/**
 * deploy 命令 - 部署到 Vercel
 */
export interface DeployOptions {
    cwd?: string;
    prod?: boolean;
    preview?: boolean;
}
export declare function deployCommand(options?: DeployOptions): Promise<void>;
//# sourceMappingURL=deploy.d.ts.map