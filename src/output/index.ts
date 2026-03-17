import { COLUMN_GAP_WIDTH, TABLE_COLUMNS } from "../constants/index.js";
import { LanguageStats } from "../types/index.js";
import { coloredLanguage } from "../utils/index.js";

function computeTotalTableWidth(
  columns: Readonly<Record<string, number>>,
  gapWidth: number
): number {
  let width = 0;
  for (const value of Object.values(columns)) {
    if (!Number.isFinite(value) || value < 0) {
      throw new RangeError(`Invalid column width: ${value}`);
    }
    width += value;
  }

  return width + gapWidth;
}

function printSeparator() {
  const totalWidth = computeTotalTableWidth(TABLE_COLUMNS, COLUMN_GAP_WIDTH);
  console.log("-".repeat(totalWidth));
  return;
}

function printHeader() {
  console.log("\n");

  printSeparator();

  console.log(
    "Language".padEnd(TABLE_COLUMNS.language, " ") +
      " " +
      "Files".padStart(TABLE_COLUMNS.files, " ") +
      " " +
      "Blank".padStart(TABLE_COLUMNS.blank, " ") +
      " " +
      "Comment".padStart(TABLE_COLUMNS.comment, " ") +
      " " +
      "Code".padStart(TABLE_COLUMNS.code, " ") +
      " " +
      "Total".padStart(TABLE_COLUMNS.total, " ")
  );

  printSeparator();
}

export function printRow(
  language: string,
  files: number,
  blank: number,
  comment: number,
  code: number,
  total: number
): void {
  let displayLang = language;
  if (displayLang.length > TABLE_COLUMNS.language) {
    displayLang = displayLang.slice(0, TABLE_COLUMNS.language - 3) + "...";
  }
  const paddedLang = displayLang.padEnd(TABLE_COLUMNS.language, " ");
  const coloredOutput = coloredLanguage(paddedLang);

  console.log(
    coloredOutput +
      " " +
      String(files).padStart(TABLE_COLUMNS.files, " ") +
      " " +
      String(blank).padStart(TABLE_COLUMNS.blank, " ") +
      " " +
      String(comment).padStart(TABLE_COLUMNS.comment, " ") +
      " " +
      String(code).padStart(TABLE_COLUMNS.code, " ") +
      " " +
      String(total).padStart(TABLE_COLUMNS.total, " ")
  );
}

function printFooter(
  processedFiles: number,
  skippedFiles: number,
  errorCount: number
) {
  printSeparator();

  console.log("\n");

  console.log("Summary:");
  console.log(`Files processed: ${processedFiles}`);
  console.log(`Files skipped: ${skippedFiles}`);

  if (errorCount > 0) {
    console.log(`Errors:      ${errorCount}`);
  }
  console.log("\n");
}

export function sortLanguagesByCode(
  langStats: Record<string, LanguageStats>
): string[] {
  const langs: string[] = [];

  for (const lang in langStats) {
    langs.push(lang);
  }

  langs.sort((a, b) => {
    return langStats[b]!.CodeLines - langStats[a]!.CodeLines;
  });

  return langs;
}

export function printErrors(errors: Error[]) {
  if (errors.length === 0) {
    return 0;
  }

  console.log("\nErrors encountered:");

  for (let i = 0; i < errors.length; i++) {
    if (i >= 10) {
      console.log(`  ... and ${errors.length - 10} more errors`);
      break;
    }
    console.log(`  - ${String(errors[i])}`);
  }

  console.log("\n");
}

export function printCompact(total: LanguageStats) {
  console.log(
    `Files: ${total.FileCount} | ` +
      `Blank: ${total.BlankLines} | ` +
      `Comment: ${total.CommentLines} | ` +
      `Code: ${total.CodeLines} | ` +
      `Total: ${total.TotalLines}`
  );
}

function formatNumber(n: number): string {
  return new Intl.NumberFormat("en-US").format(n);
}

export function printResults(
  langStats: Record<string, LanguageStats>,
  total: LanguageStats,
  processedFiles: number,
  skippedFiles: number,
  errorCount: number
) {
  printHeader();

  const sortedLangs = sortLanguagesByCode(langStats);

  for (const lang of sortedLangs) {
    const stats = langStats[lang]!;
    printRow(
      stats.Language,
      stats.FileCount,
      stats.BlankLines,
      stats.CommentLines,
      stats.CodeLines,
      stats.TotalLines
    );
  }

  printSeparator();

  printRow(
    "Total",
    total.FileCount,
    total.BlankLines,
    total.CommentLines,
    total.CodeLines,
    total.TotalLines
  );

  printFooter(processedFiles, skippedFiles, errorCount);
}

export function printJSON(
  langStats: Record<string, LanguageStats>,
  total: LanguageStats
) {
  console.log("{");
  console.log('  "languages": {');

  const sortedLangs = sortLanguagesByCode(langStats);

  sortedLangs.forEach((lang, i) => {
    const stats = langStats[lang]!;
    const comma = i === sortedLangs.length - 1 ? "" : ",";
    console.log(
      `  "${coloredLanguage(stats.Language)}": {` +
        `"files": ${stats.FileCount}, ` +
        `"blank": ${stats.BlankLines}, ` +
        `"comment": ${stats.CommentLines}, ` +
        `"code": ${stats.CodeLines}, ` +
        `"total": ${stats.TotalLines}` +
        `}${comma}`
    );
  });

  console.log("  },");
  console.log(
    `  "total": {` +
      `"files": ${total.FileCount}, ` +
      `"blank": ${total.BlankLines}, ` +
      `"comment": ${total.CommentLines}, ` +
      `"code": ${total.CodeLines}, ` +
      `"total": ${total.TotalLines}` +
      `}`
  );
  console.log("}");
}

export function printByFiles(
  langStats: Record<string, LanguageStats>,
  total: LanguageStats,
  processedFiles: number,
  skippedFiles: number,
  errorCount: number
) {
  printHeader();

  const langs: string[] = [];
  for (const lang in langStats) {
    langs.push(lang);
  }

  langs.sort((a, b) => {
    return langStats[b]!.FileCount - langStats[a]!.FileCount;
  });

  for (const lang of langs) {
    const stats = langStats[lang]!;
    printRow(
      coloredLanguage(stats.Language),
      stats.FileCount,
      stats.BlankLines,
      stats.CommentLines,
      stats.CodeLines,
      stats.TotalLines
    );
  }

  printSeparator();

  printRow(
    "Total",
    total.FileCount,
    total.BlankLines,
    total.CommentLines,
    total.CodeLines,
    total.TotalLines
  );

  printFooter(processedFiles, skippedFiles, errorCount);
}

export function printResultsFormatted(
  langStats: Record<string, LanguageStats>,
  total: LanguageStats,
  processedFiles: number,
  skippedFiles: number,
  errorCount: number
) {
  console.log("\n");
  printSeparator();

  console.log(
    `${"Language".padEnd(TABLE_COLUMNS.language, " ")} ` +
      `${"Files".padStart(TABLE_COLUMNS.files, " ")} ` +
      `${"Blank".padStart(TABLE_COLUMNS.blank, " ")} ` +
      `${"Comment".padStart(TABLE_COLUMNS.comment, " ")} ` +
      `${"Code".padStart(TABLE_COLUMNS.code, " ")} ` +
      `${"Total".padStart(TABLE_COLUMNS.total, " ")}`
  );

  printSeparator();

  const sortedLangs = sortLanguagesByCode(langStats);

  for (const lang of sortedLangs) {
    const stats = langStats[lang]!;
    let displayLang = stats.Language;

    if (displayLang.length > TABLE_COLUMNS.language) {
      displayLang = displayLang.slice(0, TABLE_COLUMNS.language - 3) + "...";
    }
    const paddedLang = displayLang.padEnd(TABLE_COLUMNS.language, " ");
    const coloredOutput = coloredLanguage(paddedLang);

    console.log(
      coloredOutput +
        `${formatNumber(stats.FileCount).padStart(TABLE_COLUMNS.files, " ")} ` +
        `${formatNumber(stats.BlankLines).padStart(
          TABLE_COLUMNS.blank,
          " "
        )} ` +
        `${formatNumber(stats.CommentLines).padStart(
          TABLE_COLUMNS.comment,
          " "
        )} ` +
        `${formatNumber(stats.CodeLines).padStart(TABLE_COLUMNS.code, " ")} ` +
        `${formatNumber(stats.TotalLines).padStart(TABLE_COLUMNS.total, " ")}`
    );
  }

  printSeparator();

  console.log(
    `${"Total".padEnd(TABLE_COLUMNS.language, " ")} ` +
      `${formatNumber(total.FileCount).padStart(TABLE_COLUMNS.files, " ")} ` +
      `${formatNumber(total.BlankLines).padStart(TABLE_COLUMNS.blank, " ")} ` +
      `${formatNumber(total.CommentLines).padStart(
        TABLE_COLUMNS.comment,
        " "
      )} ` +
      `${formatNumber(total.CodeLines).padStart(TABLE_COLUMNS.code, " ")} ` +
      `${formatNumber(total.TotalLines).padStart(TABLE_COLUMNS.total, " ")}`
  );

  printFooter(processedFiles, skippedFiles, errorCount);
}
