import fs from "fs";
import path from "path";

import { Config, FileStats, Language } from "./types/index.js";
import { LogLevel, parseFlags, setLogLevel } from "./utils/index.js";
import { getLanguage, getLanguageByFilename } from "./language/index.js";
import { AggregateStats, CountLines, TotalStats } from "./counter/index.js";
import {
  AddExcludeDir,
  AddExcludePattern,
  GetProcessedCount,
  GetSkippedCount,
  NewWalker,
  SetIncludeHidden,
  Walk
} from "./walker/index.js";
import { logDebug } from "./logger/index.js";
import {
  printCompact,
  printErrors,
  printJSON,
  printResults,
  printResultsFormatted
} from "./output/index.js";

async function Run(config: Config): Promise<Error | null> {
  if (config.Verbose) {
    setLogLevel(LogLevel.Debug);
  } else if (config.Quiet) {
    setLogLevel(LogLevel.Silent);
  }

  if (!config.Path) {
    config.Path = ".";
  }

  let info: fs.Stats;
  try {
    info = fs.statSync(config.Path);
  } catch (err) {
    return err as Error;
  }
  const startTime = process.hrtime.bigint();

  let fileStats: FileStats[] = [];
  let errors: Error[] = [];
  let processedFiles = 0;
  let skippedFiles = 0;

  if (!info.isDirectory()) {
    const ext = path.extname(config.Path).toLowerCase();
    let langDefinition = getLanguage(ext);

    if (langDefinition == null) {
      langDefinition = getLanguageByFilename(path.basename(config.Path));
    }

    if (langDefinition == null) {
      skippedFiles = 1;
    } else {
      const lang: Language = {
        Name: langDefinition.name,
        Extensions: langDefinition.extensions,
        SingleLineComment: langDefinition.singleLineComment ?? "",
        MultiLineStart: langDefinition.multiLineStart ?? "",
        MultiLineEnd: langDefinition.multiLineEnd ?? "",
        StringDelimiters: langDefinition.stringDelimiters ?? [],
        NestedComments: langDefinition.nestedComments ?? false
      };
      try {
        const stats = await CountLines(config.Path, lang);
        stats.Extension = ext;
        fileStats.push(stats);
        processedFiles = 1;
      } catch (err) {
        errors.push(err as Error);
      }
    }
  } else {
    const walker = NewWalker(config.Path, config.Workers);
    SetIncludeHidden(walker, config.IncludeHidden);
    for (const dir of config.ExcludeDirs) {
      AddExcludeDir(walker, dir);
    }

    for (const pattern of config.ExcludePatterns) {
      AddExcludePattern(walker, pattern);
    }

    if (config.Verbose) {
      logDebug("Starting TSLOC count in: %s", config.Path);
      logDebug("Using %d workers", config.Workers);
    }
    const result = await Walk(walker);
    fileStats = result[0];
    errors = result[1];
    processedFiles = GetProcessedCount(walker);
    skippedFiles = GetSkippedCount(walker);
  }

  const endTime = process.hrtime.bigint();
  const elapsedMs = Number(endTime - startTime) / 1_000_000;

  const langStats = AggregateStats(fileStats);
  const total = TotalStats(langStats);
  const errorCount = errors.length;

  switch (config.OutputFormat) {
    case "json":
      printJSON(langStats, total);
      break;
    case "compact":
      printCompact(total);
      break;
    case "formatted":
      printResultsFormatted(
        langStats,
        total,
        processedFiles,
        skippedFiles,
        errorCount
      );
      break;
    default:
      printResults(langStats, total, processedFiles, skippedFiles, errorCount);
  }

  if (config.ShowErrors && errors.length > 0) {
    printErrors(errors);
  }

  if (!config.Quiet) {
    console.log(`Time elapsed: ${Math.round(elapsedMs)}ms`);
  }

  return null;
}

function main() {
  try {
    const config = parseFlags();
    Run(config);
  } catch (err) {
    console.error(`Error: ${err}`);
    process.exit(1);
  }
}

main();
