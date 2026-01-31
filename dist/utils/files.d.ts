/**
 * 文件操作工具
 */
export declare function ensureDir(dir: string): Promise<void>;
export declare function writeFile(filePath: string, content: string): Promise<void>;
export declare function copyFile(src: string, dest: string): Promise<void>;
export declare function copyDir(src: string, dest: string): Promise<void>;
export declare function fileExists(filePath: string): Promise<boolean>;
export declare function readJson(filePath: string): Promise<any>;
export declare function writeJson(filePath: string, data: any): Promise<void>;
//# sourceMappingURL=files.d.ts.map