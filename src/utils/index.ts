import os from "os";
import { APP_NAME, APP_VERSION } from "../constants/index.js";
import { Config } from "../types/index.js";
import chalk from "chalk";
import * as langColors from "../helpers/colors.json" with { type: "json" };

export function printUsage() {
  console.log(`
${APP_NAME} - A Fast Lines Of Code counter

Usage:
  ${APP_NAME} [options] [path]

Options:
  -p, --path <path>       Path to the directory to analyze (default: current directory)
  -w, --workers <n>       Number of worker threads (default: number of CPUs)
  -H, --hidden            Include hidden files and directories
  -f, --format <format>   Output format: default, json, compact, formatted
  -x, --exclude <dirs>    Comma-separated list of directories to exclude
  -i, --ignore <patterns> Comma-separated list of patterns to exclude files
  -e, --errors            Show detailed error messages
  -v, --verbose           Enable verbose output
  -q, --quiet             Suppress non-essential output
  -V, --version           Print version information
  -h, --help              Print this help message

Examples:
  ${APP_NAME}                      Count LOC in current directory
  ${APP_NAME} /path/to/project     Count LOC in specified directory
  ${APP_NAME} -f json .            Output results in JSON format
  ${APP_NAME} -w 8 -H .            Use 8 workers and include hidden files
  ${APP_NAME} -x "test,docs" .     Exclude test and docs directories
  ${APP_NAME} -i "users_*.ts,*log" . Exclude files matching patterns

Supported Languages:
  Typescript, JavaScript,Rust, Python,Go, Java, C, C++, C#, Ruby, PHP,
  Swift, Kotlin, Scala, HTML, CSS, SCSS, SQL, Shell, YAML,
  JSON, Markdown, XML, Vue, Svelte, Lua, R, Perl, Elixir, Erlang,
  Haskell, Clojure, TOML, INI, Terraform, Protocol Buffers, GraphQL,
  Assembly
`);
}

export function trimSpace(s: string): string {
  let start = 0;
  let end = s.length;

  // Trim leading spaces and tabs
  while (start < end && (s[start] === " " || s[start] === "\t")) {
    start++;
  }

  // Trim trailing spaces and tabs
  while (end > start && (s[end - 1] === " " || s[end - 1] === "\t")) {
    end--;
  }

  return s.slice(start, end);
}

export function splitAndTrim(s: string, sep: string): string[] {
  if (s === "") {
    return [];
  }

  const parts: string[] = [];
  let start = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === sep) {
      const part = trimSpace(s.slice(start, i));
      if (part !== "") {
        parts.push(part);
      }
      start = i + 1;
    }
  }

  const part = trimSpace(s.slice(start));
  if (part !== "") {
    parts.push(part);
  }

  return parts;
}

function getFlagValue(flag: string, shortFlag: string): string | undefined {
  const argv = process.argv;

  for (let i = argv.length - 1; i >= 0; i--) {
    const arg = argv[i];

    if (arg === flag || arg === shortFlag) {
      const next = argv[i + 1];
      if (next && !next.startsWith("-")) {
        return next;
      }
    }
  }
  return undefined;
}

function hasFlag(flag: string, shortFlag: string): boolean {
  return process.argv.includes(flag) || process.argv.includes(shortFlag);
}

function getPositionalArgs(): string[] {
  const args = process.argv.slice(2);
  const positional: string[] = [];

  for (let i = 0; i < args.length; i++) {
    const current = args[i];
    const prev = args[i - 1];
    if (current) {
      if (!current.startsWith("-")) {
        if (!prev || prev.startsWith("-")) {
          positional.push(current);
        }
      }
    }
  }

  return positional;
}

export function parseFlags(): Config {
  const config: Config = {
    Path: ".",
    Workers: os.cpus().length,
    IncludeHidden: false,
    ExcludeDirs: [],
    ExcludePatterns: [],
    OutputFormat: "default",
    ShowErrors: false,
    Verbose: false,
    Quiet: false
  };

  if (hasFlag("--version", "-V")) {
    console.log(`${APP_NAME} version ${APP_VERSION}`);
    process.exit(0);
  }

  if (hasFlag("--help", "-h")) {
    printUsage();
    process.exit(0);
  }

  const path = getFlagValue("--path", "-p");
  if (path) config.Path = path;

  const workers = getFlagValue("--workers", "-w");
  if (workers) config.Workers = parseInt(workers, 10);

  const format = getFlagValue("--format", "-f");
  if (format) config.OutputFormat = format;

  const excludeDirs = getFlagValue("--exclude", "-x");
  if (excludeDirs) {
    config.ExcludeDirs = splitAndTrim(excludeDirs, ",");
  }

  const excludePatterns = getFlagValue("--ignore", "-i");
  if (excludePatterns) {
    config.ExcludePatterns = splitAndTrim(excludePatterns, ",");
  }

  config.IncludeHidden = hasFlag("--hidden", "-H");
  config.ShowErrors = hasFlag("--errors", "-e");
  config.Verbose = hasFlag("--verbose", "-v");
  config.Quiet = hasFlag("--quiet", "-q");

  const positional = getPositionalArgs();
  const firstPositional = positional[0];
  if (firstPositional !== undefined) {
    config.Path = firstPositional;
  }
  return config;
}

export enum LogLevel {
  Debug,
  Silent,
  Default
}

export function setLogLevel(level: LogLevel): void {
  switch (level) {
    case LogLevel.Debug:
      console.debug = (...args: any[]) => console.log("[DEBUG]", ...args);
      break;
    case LogLevel.Silent:
      console.log = () => {};
      break;
    default:
      console.debug = console.log;
  }
}

export function isWhitespace(c: number): boolean {
  return c === 32 || c === 9 || c === 10 || c === 13;
}

const colors = (langColors as any).default || langColors;

export function coloredLanguage(lang: string) {
  const trimmedLang = lang.trim();
  const hexColor = colors[trimmedLang];
  if (hexColor) return chalk.hex(hexColor).bold(lang);
  return lang;
}
