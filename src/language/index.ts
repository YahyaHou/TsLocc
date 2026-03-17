import {
  BINARY_EXTENSIONS,
  FILENAME_LANGUAGES,
  HIDDEN_FILE_LANGUAGES,
  LANGUAGES
} from "../constants/index.js";
import { FileExtension, LanguageDefinition } from "../types/index.js";

export function getLanguage(ext: string): LanguageDefinition | undefined {
  return LANGUAGES[ext as FileExtension];
}
export function getLanguageByFilename(
  filename: string
): LanguageDefinition | undefined {
  return FILENAME_LANGUAGES[filename] ?? HIDDEN_FILE_LANGUAGES[filename];
}

export function isBinaryExtension(ext: string): boolean {
  return BINARY_EXTENSIONS.has(ext.toLowerCase() as FileExtension);
}
