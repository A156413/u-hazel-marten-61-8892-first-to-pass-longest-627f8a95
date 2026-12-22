// Longest palindromic substring length, one answer per input line.
//
// Grader contract (make.fun): read the only file in /input (<id>.in) and
// write answers to /output/<id>.out. For local use, when /input holds no
// file, read stdin and write stdout instead.
//
// Input is printable ASCII, every line LF-terminated (last line too).
// Empty lines are real lines (answer 0); nothing after the final LF is a
// line. Characters are compared exactly: case, spaces and punctuation all
// count.
//
// Algorithm: Manacher's algorithm in its odd/even radius form (d1/d2),
// O(n) per line over raw bytes. The classic ^/#/$ marker form is avoided
// on purpose: those characters may appear in the input itself.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

/** Length of the longest palindromic substring of buf[start..end). */
function longestPalindrome(buf: Buffer, start: number, end: number): number {
  const n = end - start;
  if (n <= 1) return n;
  let best = 1;

  // d1[i] = radius count of odd palindromes centred at i:
  // the longest spans [i-d1[i]+1, i+d1[i]-1], length 2*d1[i]-1.
  const d1 = new Int32Array(n);
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (
      i - k >= 0 &&
      i + k < n &&
      buf[start + i - k] === buf[start + i + k]
    ) {
      k++;
    }
    d1[i] = k;
    if (2 * k - 1 > best) best = 2 * k - 1;
    if (i + k - 1 > r) {
      l = i - k + 1;
      r = i + k - 1;
    }
  }

  // d2[i] = radius count of even palindromes centred between i-1 and i:
  // the longest spans [i-d2[i], i+d2[i]-1], length 2*d2[i].
  const d2 = new Int32Array(n);
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (
      i - k - 1 >= 0 &&
      i + k < n &&
      buf[start + i - k - 1] === buf[start + i + k]
    ) {
      k++;
    }
    d2[i] = k;
    if (2 * k > best) best = 2 * k;
    if (i + k - 1 > r) {
      l = i - k;
      r = i + k - 1;
    }
  }

  return best;
}

/** Solve a whole input file's bytes, returning the output text. */
function solve(data: Buffer): string {
  const answers: string[] = [];
  let lineStart = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i] === 0x0a) {
      answers.push(String(longestPalindrome(data, lineStart, i)));
      lineStart = i + 1;
    }
  }
  // Per contract the file ends with LF, so lineStart === data.length here
  // and the empty piece after the final LF is not a line. If a local file
  // lacks the final newline, treat the tail as one last line.
  if (lineStart < data.length) {
    answers.push(String(longestPalindrome(data, lineStart, data.length)));
  }
  return answers.length === 0 ? "" : answers.join("\n") + "\n";
}

function main(): void {
  let inputName: string | undefined;
  try {
    inputName = readdirSync("/input").find((name) => name.endsWith(".in"));
  } catch {
    inputName = undefined;
  }

  if (inputName !== undefined) {
    const data = readFileSync(`/input/${inputName}`);
    mkdirSync("/output", { recursive: true });
    const outputName = inputName.slice(0, -".in".length) + ".out";
    writeFileSync(`/output/${outputName}`, solve(data));
  } else {
    const data = readFileSync(0);
    process.stdout.write(solve(data));
  }
}

main();
