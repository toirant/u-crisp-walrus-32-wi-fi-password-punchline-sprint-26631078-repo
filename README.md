# Wi-Fi Password Punchline Sprint

[![make.fun](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078.svg)](https://make.fun/c/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)
[![rank](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/toirant/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078-repo/rank.svg)](https://make.fun/c/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)
[![reward](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/toirant/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078-repo/reward.svg)](https://make.fun/c/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)

One line of comedy about Wi-Fi passwords, for the [Wi-Fi Password Punchline Sprint](https://make.fun/c/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078) bounty on make.fun.

## The joke

> Our Wi-Fi password is written on the router in permanent marker — the closest thing to a family heirloom we own.

## How it works

`main.ts` (Node 22) writes exactly that one line to `/output/entry.txt` — 112 characters, a single line, UTF-8. The setup states the habit (password scribbled on the router); the punchline reframes it as the family's most treasured possession.

## Run it

```sh
node main.ts
```

The entry is written to `/output/entry.txt` (override with `OUTPUT_DIR` for local runs).
