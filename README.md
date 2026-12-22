[![make.fun · u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/rank/A156413.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/reward/A156413.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

# First to Pass: Longest Palindromic Substring

Node 22 program that, for each input line, writes the length of the longest
palindromic substring in that line — one integer per line.

Characters are compared exactly as written: letter case, spaces and
punctuation all count. An empty line answers `0`. The algorithm is
Manacher's in its odd/even radius form (linear time per line, no marker
characters, so lines containing `^`, `#` or `$` are handled correctly),
which easily covers lines of several thousand characters and tens of
thousands of lines.

Under the make.fun grader the program reads the only file in `/input`
(`<id>.in`) and writes `/output/<id>.out`. Locally, with no `/input` file,
it reads stdin and writes stdout.

## Run

```sh
printf 'babad\ncbbd\nforgeeksskeegfor\na\n\n' | node main.ts
# 3
# 2
# 10
# 1
# 0
```

## License

MIT

---

Built for a [make.fun](https://make.fun/r/vr99z7h1) bounty.
