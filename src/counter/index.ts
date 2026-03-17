import * as fs from "fs";
import * as readline from "readline";
import { FileStats, Language, LanguageStats } from "../types/index.js";
import { isWhitespace } from "../utils/index.js";

/**
 * CountLines counts the lines in a file and categorizes them.
 */
export async function CountLines(filePath: string, lang: Language) {
  let fileStream: fs.ReadStream | undefined;

  try {
    fileStream = fs.createReadStream(filePath, { encoding: "utf8" });
  } catch (err) {
    throw err;
  }

  const stats: FileStats = {
    FilePath: filePath,
    Language: lang.Name,
    Extension: "",
    BlankLines: 0,
    CommentLines: 0,
    CodeLines: 0,
    TotalLines: 0
  };

  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  let insideMultiLine = false;
  let multiLineLevel = 0;
  let insideString = false;
  let stringEnd = "";

  try {
    for await (const line of rl) {
      stats.TotalLines++;

      let lineHasCode = false;
      let lineHasComment = false;

      for (let i = 0; i < line.length; ) {
        if (insideString) {
          lineHasCode = true;

          if (line.startsWith(stringEnd, i)) {
            let escaped = false;

            if (i > 0 && line[i - 1] === "\\") {
              let backslashCount = 0;
              for (let j = i - 1; j >= 0 && line[j] === "\\"; j--) {
                backslashCount++;
              }
              if (backslashCount % 2 === 1) {
                escaped = true;
              }
            }

            if (!escaped) {
              insideString = false;
              i += stringEnd.length;
            } else {
              i++;
            }
          } else {
            i++;
          }
          continue;
        }

        if (insideMultiLine) {
          lineHasComment = true;

          if (
            lang.NestedComments &&
            lang.MultiLineStart !== "" &&
            line.startsWith(lang.MultiLineStart, i)
          ) {
            multiLineLevel++;
            i += lang.MultiLineStart.length;
            continue;
          }

          if (
            lang.MultiLineEnd !== "" &&
            line.startsWith(lang.MultiLineEnd, i)
          ) {
            if (multiLineLevel > 0) {
              multiLineLevel--;
              i += lang.MultiLineEnd.length;
            } else {
              insideMultiLine = false;
              i += lang.MultiLineEnd.length;
            }
          } else {
            i++;
          }
          continue;
        }

        // Not in string or multi-line comment

        if (
          lang.SingleLineComment !== "" &&
          line.startsWith(lang.SingleLineComment, i)
        ) {
          lineHasComment = true;
          break;
        }

        if (
          lang.MultiLineStart !== "" &&
          line.startsWith(lang.MultiLineStart, i)
        ) {
          insideMultiLine = true;
          lineHasComment = true;
          i += lang.MultiLineStart.length;
          continue;
        }

        let foundString = false;
        for (const delim of lang.StringDelimiters) {
          if (line.startsWith(delim, i)) {
            insideString = true;
            stringEnd = delim;
            lineHasCode = true;
            i += delim.length;
            foundString = true;
            break;
          }
        }

        if (foundString) {
          continue;
        }

        if (!isWhitespace(line.charCodeAt(i))) {
          lineHasCode = true;
        }

        i++;
      }

      if (lineHasCode) {
        stats.CodeLines++;
      } else if (lineHasComment) {
        stats.CommentLines++;
      } else if (stats.TotalLines > 0) {
        stats.BlankLines++;
      }
    }
  } catch (err) {
    throw err;
  } finally {
    rl.close();
    fileStream.close();
  }

  return stats;
}

/**
 * CountLinesGeneric counts lines for files without specific language support.
 *
 * - Streams the file line-by-line
 * - Counts total, blank, and code lines
 * - Does not attempt comment detection
 * - Treats all non-empty lines as code
 */
export async function CountLinesGeneric(filePath: string): Promise<FileStats> {
  let fileStream: fs.ReadStream | undefined;

  try {
    fileStream = fs.createReadStream(filePath, {
      encoding: "utf8"
    });
  } catch (err) {
    throw err;
  }

  const statistics: FileStats = {
    FilePath: filePath,
    Language: "Unknown",
    Extension: "",
    BlankLines: 0,
    CommentLines: 0,
    CodeLines: 0,
    TotalLines: 0
  };

  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  try {
    for await (const line of rl) {
      const trimmedLine = line.trim();
      statistics.TotalLines++;

      if (trimmedLine === "") {
        statistics.BlankLines++;
      } else {
        statistics.CodeLines++;
      }
    }
  } catch (err) {
    throw err;
  } finally {
    rl.close();
    fileStream.close();
  }

  return statistics;
}

/**
 * AggregateStats aggregates file statistics by language.

 * - Skips null/undefined entries
 * - Groups by language
 * - Lazily initializes per-language aggregates
 * - Mutates aggregate counters in place
 */
export function AggregateStats(
  fileStats: Array<FileStats | null | undefined>
): Record<string, LanguageStats> {
  const langStats: Record<string, LanguageStats> = {};

  for (const fs of fileStats) {
    if (fs === null || fs === undefined) {
      continue;
    }

    const lang = fs.Language;

    if (langStats[lang] === undefined) {
      langStats[lang] = {
        Language: lang,
        FileCount: 0,
        BlankLines: 0,
        CommentLines: 0,
        CodeLines: 0,
        TotalLines: 0
      };
    }

    langStats[lang].FileCount++;
    langStats[lang].BlankLines += fs.BlankLines;
    langStats[lang].CommentLines += fs.CommentLines;
    langStats[lang].CodeLines += fs.CodeLines;
    langStats[lang].TotalLines += fs.TotalLines;
  }

  return langStats;
}

/**
 * TotalStats calculates the total statistics across all languages.
 *
 * - Creates a "Total" aggregate
 * - Iterates over all language stats
 * - Sums counters imperatively
 */
export function TotalStats(
  langStats: Record<string, LanguageStats>
): LanguageStats {
  const total: LanguageStats = {
    Language: "Total",
    FileCount: 0,
    BlankLines: 0,
    CommentLines: 0,
    CodeLines: 0,
    TotalLines: 0
  };

  for (const ls of Object.values(langStats)) {
    total.FileCount += ls.FileCount;
    total.BlankLines += ls.BlankLines;
    total.CommentLines += ls.CommentLines;
    total.CodeLines += ls.CodeLines;
    total.TotalLines += ls.TotalLines;
  }

  return total;
}
