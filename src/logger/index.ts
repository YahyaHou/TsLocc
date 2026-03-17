import {
  DirectoryError,
  FileError,
  LogLevel,
  PermissionError
} from "../types/index.js";

export interface Logger {
  level: LogLevel;
  logger: Console;
  errorLog: Console;
  errorCount: number;
  warnCount: number;
}

export function NewLogger(
  level: LogLevel,
  logger: Console = console,
  errorLog: Console = console
): Logger {
  return {
    level,
    logger,
    errorLog,
    errorCount: 0,
    warnCount: 0
  };
}

export let defaultLogger: Logger = NewLogger(LogLevel.Info);

export function setLevel(l: Logger, level: LogLevel): void {
  l.level = level;
}

export function setOutput(l: Logger, out: Console): void {
  l.logger = out;
}

export function debug(l: Logger, message: string, ...args: any[]): void {
  if (l.level <= LogLevel.Debug) {
    l.logger.log(`[DEBUG] ${message}`, ...args);
  }
}

export function info(l: Logger, message: string, ...args: any[]): void {
  if (l.level <= LogLevel.Info) {
    l.logger.log(`[INFO] ${message}`, ...args);
  }
}

export function warn(l: Logger, message: string, ...args: any[]): void {
  if (l.level <= LogLevel.Warn) {
    l.warnCount++;
    l.logger.log(`[WARN] ${message}`, ...args);
  }
}

export function error(l: Logger, message: string, ...args: any[]): void {
  if (l.level <= LogLevel.Error) {
    l.errorCount++;
    l.errorLog.log(`[ERROR] ${message}`, ...args);
  }
}

export function getErrorCount(l: Logger): number {
  return l.errorCount;
}

export function getWarnCount(l: Logger): number {
  return l.warnCount;
}

export function setLogLevel(level: LogLevel): void {
  setLevel(defaultLogger, level);
}

export function setLogOutput(logger: Console): void {
  setOutput(defaultLogger, logger);
}

export function setLogErrorOutput(logger: Console): void {
  setOutput(defaultLogger, defaultLogger.logger);
  defaultLogger.errorLog = logger;
}

export function logDebug(message: string, ...args: any[]): void {
  defaultLogger.logger.debug(`[DEBUG] ${message}`, ...args);
}

export function logInfo(message: string, ...args: any[]): void {
  defaultLogger.logger.info(`[INFO] ${message}`, ...args);
}

export function logWarn(message: string, ...args: any[]): void {
  defaultLogger.warnCount++;
  defaultLogger.logger.warn(`[WARN] ${message}`, ...args);
}

export function logError(message: string, ...args: any[]): void {
  defaultLogger.errorCount++;
  defaultLogger.errorLog.error(`[ERROR] ${message}`, ...args);
}

export function getFileErrorMessage(e: FileError): string {
  return `ERROR processing file ${e.FilePath}: ${e.Err.message}`;
}

export function NewFileError(filePath: string, err: Error): FileError {
  return {
    FilePath: filePath,
    Err: err
  };
}

export function getDirectoryErrorMessage(e: DirectoryError): string {
  return `error processing directory ${e.DirPath}: ${e.Err}`;
}

export function NewDirectoryError(dirPath: string, err: Error): DirectoryError {
  return {
    DirPath: dirPath,
    Err: err
  };
}

export function getPermissionErrorMessage(e: PermissionError): string {
  return `Permission denied: ${e.Path}`;
}

export function NewPermissionError(path: string, err: Error): PermissionError {
  return {
    Path: path,
    Err: err
  };
}

export function IsPermissionError(err: Error): boolean {
  // Node.js standard permission errors usually have code 'EACCES' or 'EPERM'
  const code = (err as any).code;
  return code === "EACCES" || code === "EPERM";
}

export function LogFileError(filePath: string, err: Error): void {
  if (IsPermissionError(err)) {
    logWarn(`Permission denied: ${filePath}`);
  } else {
    logError(`Failed to process file ${filePath}: ${err.message}`);
  }
}

export function LogDirectoryError(dirPath: string, err: Error): void {
  if (IsPermissionError(err)) {
    logWarn(`Permission denied for directory: ${dirPath}`);
  } else {
    logError(`Failed to process directory ${dirPath}: ${err.message}`);
  }
}
