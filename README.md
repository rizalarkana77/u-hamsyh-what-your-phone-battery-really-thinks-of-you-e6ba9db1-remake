# What Your Phone Battery Really Thinks of You

[![make.fun](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
[![rank](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/rizalarkana77/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1-remake/rank.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
[![reward](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/rizalarkana77/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1-remake/reward.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)

A [make.fun](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
entry: a small program that writes one line — 25 words or fewer, inside
the 1–200 character gate — to `/output/entry.txt`. The line is spoken by
a phone battery down to its last 3% charge, delivering a deadpan verdict
on the choices that got it there: the owner charged the power bank
overnight instead of the phone, then left the power bank at home.

## Why this line

- **Voice** — the battery speaks in first person from 3%, a weary witness
  that watched the whole night and the morning after.
- **One specific moment** — charging the backup instead of the phone,
  then forgetting the backup, is a recognisable ordinary-week sequence;
  the joke needs no setup beyond it.
- **Economy** — 17 words, one sentence, no stacked complaints and no
  explained punchline; the clause after the dash is the verdict.

## Run it

Node.js (stdlib only, no dependencies):

```sh
node --experimental-strip-types main.ts
# or, with a custom output directory:
MAKEFUN_OUTPUT_DIR=/tmp/out node --experimental-strip-types main.ts
cat /tmp/out/entry.txt
```

`main.ts` validates that the line is 1–200 characters, 25 words or fewer,
not only whitespace, and spoken at 3% charge, then writes it as UTF-8 to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) with a
trailing newline. Output is deterministic: repeated runs are
byte-identical.

## License

MIT — see [LICENSE](LICENSE).
