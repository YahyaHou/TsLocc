# TSLocc

`TsLocc` is Lines of Code Counter tool written in Nodejs + Typescript. It provides detailed stats about your code, comments, and empty lines across bunch of programming / scripting languages.

## Features

- **Very Fast**: Uses Promises | Asynchronous operations to process files.
- **Accurate**: Advanced character-by-character scanner.
- **Detailed Stats**: Categorizes lines into Code, Comments, and Empty lines.
- **Language Support**: Supports over 30+ programming languages.
- **Support Nested Comments**: Correctly handles nested multi-line comments for supported languages (e.g., Rust, Swift).
- **Flexible Exclusions**: Exclude directories by name or files/directories by patterns.
- **Single File Support**: Analyze individual files or entire directories.
- **Multiple Output Formats**: Supports default table, JSON, compact summary, and formatted table outputs.
- **Hidden File Support**: Include hidden files and directories in the count if required.
- **Colored Results**: Returns Colored Results based on language.

## Installation

To install `TsLocc`, you need to have npm and Nodjes installed on your system.

Then clone the repository and start using the tool by doing the Following:

```bash
git clone <repo>
cd <project>
yarn add or npm install
yarn build or npm run build if using npm
```

## Usage

```bash
node dist/index.js [options] [path]
```

### Options

- `-p, --path <path>`: Path to the directory or file to analyze (defaulted: cwd (Current Working Directory)).
- `-w, --workers <n>`: Number of workers (default: number of CPUs).
- `-H, --hidden`: Include hidden files and directories.
- `-f, --format <format>`: Output format: `default`, `json`, `compact`, `formatted`.
- `-x, --exclude <dirs>`: Comma-separated list of directories to exclude.
- `-i, --ignore <patterns>`: Comma-separated list of patterns to exclude files (e.g., `"*_test.ts`).
- `-e, --errors`: Show detailed error messages.
- `-v, --verbose`: Enable verbose output.
- `-q, --quiet`: Suppress non-essential output.
- `-V, --version`: Print version information.
- `-h, --help`: Print help message.

### Examples

```bash

# For the sake of testing purposes you can check the demo folder and apply different options
node dist/index.js /src/demo

# Count Loc in current directory
node dist/index.js

# Count Loc in specified directory
node dist/index.js /path/to/project ie node dist/indexjs /Home/Projects/src

# Count Loc for a single file
node dist/index.js main.ts

# Output results in JSON format
node dist/index.js main.ts -f json .

# Use 8 workers and include hidden files
node dist/index.js main.ts -w 8 -H .

# Exclude test and docs directories
node dist/index.js -x "test,docs" .

## Supported Languages

`TsLocc` supports a wide range of languages, including:

Typescript, JavaScript, Kotlin, Rust, Java,Python,Go, C, C++, C#, Ruby, PHP, Swift, Scala, HTML, CSS, SCSS, SQL, Shell, YAML, JSON, Markdown, XML, Vue, Svelte, Lua, R, Perl, Elixir, Erlang, Haskell, Clojure, TOML, INI, Terraform, GraphQL, Assembly, and many more.
```
