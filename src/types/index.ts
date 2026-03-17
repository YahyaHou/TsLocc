export interface Config {
  Path: string;
  Workers: number;
  IncludeHidden: boolean;
  ExcludeDirs: string[];
  ExcludePatterns: string[];
  OutputFormat: string;
  ShowErrors: boolean;
  Verbose: boolean;
  Quiet: boolean;
}

export interface Language {
  Name: string;
  Extensions: string[];
  SingleLineComment: string;
  MultiLineStart: string;
  MultiLineEnd: string;
  StringDelimiters: string[];
  NestedComments: boolean;
}

export interface LanguageDefinition {
  name: string;
  extensions: string[];

  singleLineComment?: string;
  multiLineStart?: string;
  multiLineEnd?: string;

  stringDelimiters?: string[];

  /**
   * Whether the language supports nested block comments
   * Example: Swift, Kotlin, Rust
   */
  nestedComments?: boolean;
}

export type FileExtension = `.${string}`;

export type Filename = string;

export enum LogLevel {
  Debug, // 0
  Info, // 1
  Warn, // 2
  Error, // 3
  Silent // 4
}

export interface FileError {
  FilePath: string;
  Err: Error;
}

export interface DirectoryError {
  DirPath: string;
  Err: Error;
}

export interface PermissionError {
  Path: string;
  Err: Error;
}

export interface FileStats {
  FilePath: string;
  Language: string;
  Extension: string;
  BlankLines: number;
  CommentLines: number;
  CodeLines: number;
  TotalLines: number;
}

export interface LanguageStats {
  Language: string;
  FileCount: number;
  BlankLines: number;
  CommentLines: number;
  CodeLines: number;
  TotalLines: number;
}

export interface CountResult {
  Stats: FileStats;
  Error: Error | null;
}

export interface FileJob {
  Path: string;
  Extension: string;
  Language: Language;
}

export interface Walker {
  rootPath: string;
  numWorkers: number;
  excludeDirs: Record<string, boolean>;
  excludePatterns: string[];
  includeHidden: boolean;
  results: FileStats[];
  errors: Error[];
  processedFiles: number;
  skippedFiles: number;
}
