import { FileExtension, Filename, LanguageDefinition } from "../types/index.js";

export const APP_NAME = "TSLocc";
export const APP_VERSION = "1.0.0";

export const LANGUAGES: Readonly<Record<FileExtension, LanguageDefinition>> = {
  ".js": {
    name: "JavaScript",
    extensions: [".js"],
    singleLineComment: "//",
    multiLineStart: "/*",
    multiLineEnd: "*/",
    stringDelimiters: ['"', "'", "`"]
  },

  ".ts": {
    name: "TypeScript",
    extensions: [".ts"],
    singleLineComment: "//",
    multiLineStart: "/*",
    multiLineEnd: "*/",
    stringDelimiters: ['"', "'", "`"]
  },

  ".tsx": {
    name: "TypeScript JSX",
    extensions: [".tsx"],
    singleLineComment: "//",
    multiLineStart: "/*",
    multiLineEnd: "*/"
  },

  ".jsx": {
    name: "JavaScript JSX",
    extensions: [".jsx"],
    singleLineComment: "//",
    multiLineStart: "/*",
    multiLineEnd: "*/"
  },

  ".go": {
    name: "Go",
    extensions: [".go"],
    singleLineComment: "//",
    multiLineStart: "/*",
    multiLineEnd: "*/",
    stringDelimiters: ['"', "`"]
  },

  ".html": {
    name: "HTML",
    extensions: [".html", ".htm"],
    multiLineStart: "<!--",
    multiLineEnd: "-->"
  },

  ".py": {
    name: "Python",
    extensions: [".py"],
    singleLineComment: "#",
    multiLineStart: `"""`,
    multiLineEnd: `"""`,
    stringDelimiters: ['"', "'"]
  },

  ".swift": {
    name: "Swift",
    extensions: [".swift"],
    singleLineComment: "//",
    multiLineStart: "/*",
    multiLineEnd: "*/",
    stringDelimiters: ['"'],
    nestedComments: true
  },

  ".rs": {
    name: "Rust",
    extensions: [".rs"],
    singleLineComment: "//",
    multiLineStart: "/*",
    multiLineEnd: "*/",
    stringDelimiters: ['"'],
    nestedComments: true
  },

  ".json": {
    name: "JSON",
    extensions: [".json"]
  },

  ".md": {
    name: "Markdown",
    extensions: [".md"]
  },

  ".sql": {
    name: "SQL",
    extensions: [".sql"],
    singleLineComment: "--",
    multiLineStart: "/*",
    multiLineEnd: "*/"
  },

  ".sh": {
    name: "Shell",
    extensions: [".sh", ".bash"],
    singleLineComment: "#"
  },

  ".xml": {
    name: "XML",
    extensions: [".xml"],
    multiLineStart: "<!--",
    multiLineEnd: "-->"
  },

  ".vue": {
    name: "Vue",
    extensions: [".vue"],
    singleLineComment: "//",
    multiLineStart: "<!--",
    multiLineEnd: "-->"
  },

  ".lua": {
    name: "Lua",
    extensions: [".lua"],
    singleLineComment: "--",
    multiLineStart: "--[[",
    multiLineEnd: "]]"
  },

  ".asm": {
    name: "Assembly",
    extensions: [".s", ".S", ".asm"],
    singleLineComment: ";",
    multiLineStart: "/*",
    multiLineEnd: "*/"
  },

  ".htm": {
    name: "HTML",
    extensions: [".html", ".htm"],
    multiLineStart: "<!--",
    multiLineEnd: "-->"
  },

  ".rb": {
    name: "Ruby",
    extensions: [".rb"],
    singleLineComment: "#",
    multiLineStart: "=begin",
    multiLineEnd: "=end",
    stringDelimiters: ['"', "'"]
  },

  ".java": {
    name: "Java",
    extensions: [".java"],
    singleLineComment: "//",
    multiLineStart: "/*",
    multiLineEnd: "*/",
    stringDelimiters: ['"', "'"]
  },

  ".c": {
    name: "C",
    extensions: [".c"],
    singleLineComment: "//",
    multiLineStart: "/*",
    multiLineEnd: "*/",
    stringDelimiters: ['"', "'"]
  },

  ".h": {
    name: "C Header",
    extensions: [".h"],
    singleLineComment: "//",
    multiLineStart: "/*",
    multiLineEnd: "*/",
    stringDelimiters: ['"', "'"]
  },

  ".cpp": {
    name: "C++",
    extensions: [".cpp", ".cc", ".cxx"],
    singleLineComment: "//",
    multiLineStart: "/*",
    multiLineEnd: "*/",
    stringDelimiters: ['"', "'"]
  },

  ".cc": {
    name: "C++",
    extensions: [".cpp", ".cc", ".cxx"],
    singleLineComment: "//",
    multiLineStart: "/*",
    multiLineEnd: "*/",
    stringDelimiters: ['"', "'"]
  },

  ".hpp": {
    name: "C++ Header",
    extensions: [".hpp"],
    singleLineComment: "//",
    multiLineStart: "/*",
    multiLineEnd: "*/",
    stringDelimiters: ['"', "'"]
  },

  ".cs": {
    name: "C#",
    extensions: [".cs"],
    singleLineComment: "//",
    multiLineStart: "/*",
    multiLineEnd: "*/",
    stringDelimiters: ['"', "'"]
  },

  ".php": {
    name: "PHP",
    extensions: [".php"],
    singleLineComment: "//",
    multiLineStart: "/*",
    multiLineEnd: "*/",
    stringDelimiters: ['"', "'"]
  },

  ".kt": {
    name: "Kotlin",
    extensions: [".kt"],
    singleLineComment: "//",
    multiLineStart: "/*",
    multiLineEnd: "*/",
    stringDelimiters: ['"'],
    nestedComments: true
  },

  ".scala": {
    name: "Scala",
    extensions: [".scala"],
    singleLineComment: "//",
    multiLineStart: "/*",
    multiLineEnd: "*/",
    stringDelimiters: ['"', "'"]
  },

  ".yaml": {
    name: "YAML",
    extensions: [".yaml", ".yml"],
    singleLineComment: "#"
  },

  ".yml": {
    name: "YAML",
    extensions: [".yaml", ".yml"],
    singleLineComment: "#"
  },

  ".css": {
    name: "CSS",
    extensions: [".css"],
    multiLineStart: "/*",
    multiLineEnd: "*/"
  },

  ".scss": {
    name: "SCSS",
    extensions: [".scss"],
    singleLineComment: "//",
    multiLineStart: "/*",
    multiLineEnd: "*/"
  },

  ".sass": {
    name: "Sass",
    extensions: [".sass"],
    singleLineComment: "//",
    multiLineStart: "/*",
    multiLineEnd: "*/"
  },

  ".less": {
    name: "Less",
    extensions: [".less"],
    singleLineComment: "//",
    multiLineStart: "/*",
    multiLineEnd: "*/"
  },

  ".bash": {
    name: "Shell",
    extensions: [".sh", ".bash"],
    singleLineComment: "#"
  },

  ".r": {
    name: "R",
    extensions: [".r", ".R"],
    singleLineComment: "#"
  },

  ".R": {
    name: "R",
    extensions: [".r", ".R"],
    singleLineComment: "#"
  },

  ".pl": {
    name: "Perl",
    extensions: [".pl", ".pm"],
    singleLineComment: "#",
    multiLineStart: "=pod",
    multiLineEnd: "=cut"
  },

  ".pm": {
    name: "Perl",
    extensions: [".pl", ".pm"],
    singleLineComment: "#",
    multiLineStart: "=pod",
    multiLineEnd: "=cut"
  },

  ".ex": {
    name: "Elixir",
    extensions: [".ex", ".exs"],
    singleLineComment: "#",
    multiLineStart: `"""`,
    multiLineEnd: `"""`
  },

  ".exs": {
    name: "Elixir",
    extensions: [".ex", ".exs"],
    singleLineComment: "#",
    multiLineStart: `"""`,
    multiLineEnd: `"""`
  },

  ".erl": {
    name: "Erlang",
    extensions: [".erl"],
    singleLineComment: "%"
  },

  ".hs": {
    name: "Haskell",
    extensions: [".hs"],
    singleLineComment: "--",
    multiLineStart: "{-",
    multiLineEnd: "-}"
  },

  ".clj": {
    name: "Clojure",
    extensions: [".clj"],
    singleLineComment: ";"
  },

  ".toml": {
    name: "TOML",
    extensions: [".toml"],
    singleLineComment: "#"
  },

  ".ini": {
    name: "INI",
    extensions: [".ini"],
    singleLineComment: ";"
  },

  ".dockerfile": {
    name: "Dockerfile",
    extensions: [".dockerfile"],
    singleLineComment: "#"
  },

  ".makefile": {
    name: "Makefile",
    extensions: [".makefile"],
    singleLineComment: "#"
  },

  ".tf": {
    name: "Terraform",
    extensions: [".tf"],
    singleLineComment: "#",
    multiLineStart: "/*",
    multiLineEnd: "*/"
  },

  ".proto": {
    name: "Protocol Buffers",
    extensions: [".proto"],
    singleLineComment: "//",
    multiLineStart: "/*",
    multiLineEnd: "*/"
  },

  ".graphql": {
    name: "GraphQL",
    extensions: [".graphql", ".gql"],
    singleLineComment: "#"
  },

  ".gql": {
    name: "GraphQL",
    extensions: [".graphql", ".gql"],
    singleLineComment: "#"
  },

  ".txt": {
    name: "Text",
    extensions: [".txt"]
  },

  ".hcl": {
    name: "HCL",
    extensions: [".hcl"],
    singleLineComment: "#",
    multiLineStart: "/*",
    multiLineEnd: "*/"
  },

  ".y": {
    name: "Yacc",
    extensions: [".y"],
    singleLineComment: "//",
    multiLineStart: "/*",
    multiLineEnd: "*/"
  },

  ".nix": {
    name: "Nix",
    extensions: [".nix"],
    singleLineComment: "#",
    multiLineStart: "/*",
    multiLineEnd: "*/"
  },

  ".json5": {
    name: "JSON5",
    extensions: [".json5"],
    singleLineComment: "//",
    multiLineStart: "/*",
    multiLineEnd: "*/"
  },

  ".s": {
    name: "Assembly",
    extensions: [".s", ".S", ".asm"],
    singleLineComment: ";",
    multiLineStart: "/*",
    multiLineEnd: "*/"
  },

  ".S": {
    name: "Assembly",
    extensions: [".s", ".S", ".asm"],
    singleLineComment: ";",
    multiLineStart: "/*",
    multiLineEnd: "*/"
  }
} as const;

// File Name Records
export const FILENAME_LANGUAGES: Readonly<
  Record<Filename, LanguageDefinition>
> = {
  Makefile: {
    name: "Makefile",
    extensions: [],
    singleLineComment: "#"
  },

  makefile: {
    name: "Makefile",
    extensions: [],
    singleLineComment: "#"
  },

  GNUmakefile: {
    name: "Makefile",
    extensions: [],
    singleLineComment: "#"
  },

  Dockerfile: {
    name: "Dockerfile",
    extensions: [],
    singleLineComment: "#"
  },

  dockerfile: {
    name: "Dockerfile",
    extensions: [],
    singleLineComment: "#"
  },

  LICENSE: {
    name: "License",
    extensions: []
  },

  "LICENSE.txt": {
    name: "License",
    extensions: []
  },

  "LICENSE.md": {
    name: "License",
    extensions: []
  },

  LICENCE: {
    name: "License",
    extensions: []
  },

  COPYING: {
    name: "License",
    extensions: []
  },

  README: {
    name: "Readme",
    extensions: []
  },

  "README.txt": {
    name: "Readme",
    extensions: []
  },

  Vagrantfile: {
    name: "Vagrantfile",
    extensions: [],
    singleLineComment: "#",
    multiLineStart: "=begin",
    multiLineEnd: "=end"
  },

  Gemfile: {
    name: "Gemfile",
    extensions: [],
    singleLineComment: "#",
    multiLineStart: "=begin",
    multiLineEnd: "=end"
  },

  Rakefile: {
    name: "Rakefile",
    extensions: [],
    singleLineComment: "#",
    multiLineStart: "=begin",
    multiLineEnd: "=end"
  },

  Procfile: {
    name: "Procfile",
    extensions: [],
    singleLineComment: "#"
  },

  "CMakeLists.txt": {
    name: "CMake",
    extensions: [],
    singleLineComment: "#"
  },

  Jenkinsfile: {
    name: "Jenkinsfile",
    extensions: [],
    singleLineComment: "//",
    multiLineStart: "/*",
    multiLineEnd: "*/"
  },

  CHANGELOG: {
    name: "Changelog",
    extensions: []
  },

  "CHANGELOG.md": {
    name: "Changelog",
    extensions: []
  },

  AUTHORS: {
    name: "Authors",
    extensions: []
  },

  CONTRIBUTORS: {
    name: "Contributors",
    extensions: []
  }
} as const;

// Hidden Files Mostly Start with .
export const HIDDEN_FILE_LANGUAGES: Readonly<
  Record<string, LanguageDefinition>
> = {
  ".gitignore": {
    name: "Git Config",
    extensions: [],
    singleLineComment: "#"
  },

  ".gitattributes": {
    name: "Git Config",
    extensions: [],
    singleLineComment: "#"
  },

  ".dockerignore": {
    name: "Docker Config",
    extensions: [],
    singleLineComment: "#"
  },

  ".editorconfig": {
    name: "EditorConfig",
    extensions: [],
    singleLineComment: "#"
  },

  ".eslintrc": {
    name: "ESLint Config",
    extensions: [],
    singleLineComment: "//",
    multiLineStart: "/*",
    multiLineEnd: "*/"
  },

  ".prettierrc": {
    name: "Prettier Config",
    extensions: []
  },

  ".babelrc": {
    name: "Babel Config",
    extensions: []
  },

  ".npmrc": {
    name: "NPM Config",
    extensions: [],
    singleLineComment: "#"
  },

  ".yarnrc": {
    name: "Yarn Config",
    extensions: [],
    singleLineComment: "#"
  },

  ".env": {
    name: "Environment",
    extensions: [],
    singleLineComment: "#"
  },

  ".env.example": {
    name: "Environment",
    extensions: [],
    singleLineComment: "#"
  },

  ".env.local": {
    name: "Environment",
    extensions: [],
    singleLineComment: "#"
  },

  ".htaccess": {
    name: "Apache Config",
    extensions: [],
    singleLineComment: "#"
  },

  ".travis.yml": {
    name: "Travis CI",
    extensions: [],
    singleLineComment: "#"
  }
} as const;

export const BINARY_EXTENSIONS: ReadonlySet<FileExtension> =
  new Set<FileExtension>([
    // Images
    ".jpg",
    ".jpeg",
    ".png",
    ".gif",
    ".bmp",
    ".ico",
    ".svg",
    ".webp",
    ".tiff",
    ".tif",
    ".psd",
    ".raw",
    ".heif",
    ".heic",
    ".avif",

    // Documents
    ".pdf",
    ".doc",
    ".docx",
    ".xls",
    ".xlsx",
    ".ppt",
    ".pptx",
    ".odt",
    ".ods",
    ".odp",
    ".rtf",
    ".epub",
    ".mobi",

    // Archives
    ".zip",
    ".tar",
    ".gz",
    ".tgz",
    ".bz2",
    ".xz",
    ".lz",
    ".lzma",
    ".rar",
    ".7z",
    ".cab",
    ".iso",
    ".dmg",
    ".deb",
    ".rpm",
    ".apk",
    ".msi",

    // Executables and libraries
    ".exe",
    ".dll",
    ".so",
    ".dylib",
    ".bin",
    ".com",
    ".mach",
    ".elf",

    // Data files
    ".dat",
    ".db",
    ".sqlite",
    ".sqlite3",
    ".mdb",
    ".accdb",
    ".frm",
    ".ibd",
    ".dbf",

    // Audio
    ".mp3",
    ".wav",
    ".flac",
    ".ogg",
    ".aac",
    ".wma",
    ".m4a",
    ".aiff",
    ".mid",
    ".midi",

    // Video
    ".mp4",
    ".avi",
    ".mov",
    ".wmv",
    ".flv",
    ".mkv",
    ".webm",
    ".m4v",
    ".mpeg",
    ".mpg",
    ".3gp",

    // Fonts
    ".ttf",
    ".otf",
    ".woff",
    ".woff2",
    ".eot",
    ".fon",

    // Compiled / bytecode
    ".class",
    ".jar",
    ".war",
    ".ear",
    ".pyc",
    ".pyo",
    ".pyd",
    ".o",
    ".a",
    ".obj",
    ".lib",
    ".ko",
    ".beam",
    ".elc",

    // Lock files (often auto-generated)
    ".lock",

    // Node.js specific
    ".node",

    // Other binary formats
    ".wasm",
    ".min.js",
    ".min.css",
    ".map",
    ".pak",
    ".cache",
    ".swp",
    ".swo"
  ]);

export const TABLE_COLUMNS = {
  language: 20,
  files: 10,
  blank: 12,
  comment: 12,
  code: 12,
  total: 12
} as const;

export const COLUMN_GAP_WIDTH = 5;
