import os from "os";
import fs from "fs";
import pathModule from "path";

import {
  CountResult,
  FileJob,
  FileStats,
  Language,
  LanguageDefinition,
  Walker
} from "../types/index.js";
import { CountLines } from "../counter/index.js";
import { logDebug } from "../logger/index.js";
import {
  getLanguage,
  getLanguageByFilename,
  isBinaryExtension
} from "../language/index.js";

export function NewWalker(rootPath: string, numWorkers: number): Walker {
  if (numWorkers <= 0) {
    numWorkers = os.cpus().length;
  }

  return {
    rootPath,
    numWorkers,
    excludeDirs: {
      ".git": true,
      ".svn": true,
      ".hg": true,
      node_modules: true,
      vendor: true,
      ".idea": true,
      ".vscode": true,
      __pycache__: true,
      ".cache": true,
      dist: true,
      build: true,
      target: true,
      ".next": true,
      ".nuxt": true,
      coverage: true,
      ".nyc_output": true
    },
    includeHidden: false,
    excludePatterns: [],
    results: [],
    errors: [],
    processedFiles: 0,
    skippedFiles: 0
  };
}

export function setExcludeDirs(w: Walker, dirs: string[]) {
  w.excludeDirs = {};
  for (const dir of dirs) {
    w.excludeDirs[dir] = true;
  }
  return w;
}

export function AddExcludeDir(w: Walker, dir: string) {
  w.excludeDirs[dir] = true;
  return w;
}

export function SetExcludePatterns(w: Walker, patterns: string[]) {
  w.excludePatterns = patterns;
  return w;
}

export function AddExcludePattern(w: Walker, pattern: string) {
  w.excludePatterns.push(pattern);
  return w;
}

export function SetIncludeHidden(w: Walker, include: boolean) {
  w.includeHidden = include;
  return w;
}

export function GetProcessedCount(w: Walker): number {
  return w.processedFiles;
}

export function GetSkippedCount(w: Walker): number {
  return w.skippedFiles;
}

export function GetErrorCount(w: Walker): number {
  return w.errors.length;
}

async function collectResults(w: Walker, results: CountResult[]) {
  for await (const result of results) {
    if (result.Error) {
      w.errors.push(result.Error);
    } else if (result.Stats) {
      w.results.push(result.Stats);
      w.processedFiles++;
    }
  }
}

export async function Walk(w: Walker): Promise<[FileStats[], Error[]]> {
  const jobs: FileJob[] = [];
  const results: CountResult[] = [];

  let done = false;

  const walkDir = async (path: string) => {
    try {
      const stat = await fs.promises.stat(path);

      if (stat.isDirectory()) {
        const dirName = pathModule.basename(path);
        if (w.excludeDirs[dirName]) {
          logDebug("Skipping excluded directory: %s", path);
          return;
        }

        if (!w.includeHidden && dirName.startsWith(".") && dirName !== ".") {
          logDebug("Skipping hidden directory: %s", path);
          return;
        }

        for (const pattern of w.excludePatterns) {
          const match = pattern === dirName;
          if (match) {
            logDebug(
              "Skipping directory matching pattern %s: %s",
              pattern,
              path
            );
            return;
          }
        }

        const entries = await fs.promises.readdir(path);
        for (const entry of entries) {
          const fullPath = pathModule.join(path, entry);
          await walkDir(fullPath);
        }
      } else {
        const fileName = pathModule.basename(path);
        const ext = "." + (fileName.split(".").pop()?.toLowerCase() || "");

        for (const pattern of w.excludePatterns) {
          const match = pattern === fileName;
          if (match) {
            logDebug("Skipping file matching pattern %s: %s", pattern, path);
            w.skippedFiles++;
            return;
          }
        }

        if (isBinaryExtension(ext)) {
          logDebug("Skipping binary file: %s", path);
          w.skippedFiles++;
          return;
        }

        if (fileName.startsWith(".")) {
          const langDef = getLanguageByFilename(fileName);

          if (langDef != null) {
            const lang: Language = {
              Name: langDef.name,
              Extensions: langDef.extensions,
              SingleLineComment: langDef.singleLineComment || "",
              MultiLineStart: langDef.multiLineStart || "",
              MultiLineEnd: langDef.multiLineEnd || "",
              StringDelimiters: langDef.stringDelimiters || [],
              NestedComments: langDef.nestedComments || false
            };

            jobs.push({
              Path: path,
              Extension: ext,
              Language: lang
            });
            return;
          }

          if (!w.includeHidden) {
            logDebug("Skipping unknown hidden file: %s", path);
            w.skippedFiles++;
            return;
          }
        }

        let langResult = getLanguage(ext);
        let langDef: LanguageDefinition | undefined;
        if (typeof langResult === "string") {
          logDebug("Skipping file due to language error: %s", path);
          w.skippedFiles++;
          return;
        } else {
          langDef = langResult;
        }

        if (langDef == null) {
          langResult = getLanguage(path.split(".").pop() || "");
          if (typeof langResult === "string") {
            logDebug("Skipping file due to language error: %s", path);
            w.skippedFiles++;
            return;
          } else {
            langDef = langResult;
          }
        }

        if (langDef == null) {
          langDef = getLanguageByFilename(fileName);
        }

        if (langDef == null) {
          logDebug("Skipping unsupported file: %s", path);
          w.skippedFiles++;
          return;
        }

        const lang: Language = {
          Name: langDef.name,
          Extensions: langDef.extensions,
          SingleLineComment: langDef.singleLineComment || "",
          MultiLineStart: langDef.multiLineStart || "",
          MultiLineEnd: langDef.multiLineEnd || "",
          StringDelimiters: langDef.stringDelimiters || [],
          NestedComments: langDef.nestedComments || false
        };

        jobs.push({ Path: path, Extension: ext, Language: lang });
        logDebug("Added job for file: %s", path);
      }
    } catch (err) {
      logDebug("Error accessing path %s: %v", path, err);
      w.errors.push(err as Error);
    }
  };

  const rootPath = pathModule.resolve(w.rootPath);

  const workerPromises = [];
  for (let i = 0; i < w.numWorkers; i++) {
    workerPromises.push(
      (async function workerLoop() {
        while (!done || jobs.length > 0) {
          const job = jobs.shift();
          if (!job) {
            await new Promise((r) => setTimeout(r, 1)); // tiny wait to avoid busy loop
            continue;
          }
          try {
            const stats = await CountLines(job.Path, job.Language);
            if (stats) stats.Extension = job.Extension;

            results.push({
              Stats: stats,
              Error: stats
                ? null
                : new Error(`Failed to count lines for ${job.Path}`)
            });
          } catch (err) {
            results.push({
              Stats: {
                FilePath: "",
                Language: "",
                Extension: "",
                BlankLines: 0,
                CommentLines: 0,
                CodeLines: 0,
                TotalLines: 0
              },
              Error: err as Error
            });
          }
        }
      })()
    );
  }

  await walkDir(rootPath);

  done = true;

  await Promise.all(workerPromises);

  await collectResults(w, results);

  return [w.results, w.errors];
}
