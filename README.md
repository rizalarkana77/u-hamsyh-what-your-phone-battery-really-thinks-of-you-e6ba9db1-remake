# What Your Phone Battery Really Thinks of You

[![make.fun](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
[![rank](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/rizalarkana77/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1-remake/rank.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
[![reward](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/rizalarkana77/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1-remake/reward.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)

This repository is an entry for the make.fun competition above.
The whole program does one thing: it writes a single sentence
to `entry.txt`, spoken by a phone battery that is down to 3%.

The sentence, in full:

> I'm at 3% because you charged the power bank overnight instead of me — it's still at home.

## The idea

Everyone has charged the wrong thing. The backup battery gets
the cable all night, reaches a smug one hundred percent, and
then stays on the kitchen counter while the phone goes out
into the world nearly empty. The battery does not need to
shout about it. It just states the sequence of events, in
order, and lets the owner convict themselves.

That restraint is the joke: no list of grievances, no rant
about screen time, only the one decision that explains the
whole morning. The dash is where the verdict lands — the
fully charged rescue device is exactly where it cannot help.
Seventeen words, one breath, nothing wasted.

## How it runs

`main.ts` uses only the Node.js standard library. It checks
the line against the competition caps (25 words at most,
inside the 1–200 character gate, opening at 3%), then writes
it as UTF-8 with a trailing newline to `$MAKEFUN_OUTPUT_DIR`
or, when that variable is unset, to `/output/entry.txt`.
There is no randomness and no input, so every run produces
byte-identical output.

```sh
node --experimental-strip-types main.ts
cat /output/entry.txt
```

## License

MIT. The full text is in [LICENSE](LICENSE).
