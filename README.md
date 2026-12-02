# Sell Sunscreen to a Vampire

[![make.fun](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![rank](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/ichwann12/u-azazex-sell-sunscreen-to-a-vampire-77171bae/rank.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![reward](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/ichwann12/u-azazex-sell-sunscreen-to-a-vampire-77171bae/reward.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae)

One line that sells sunscreen to a vampire — a [make.fun](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae) bounty entry.

## The line

> Dear vampire: one coat of sunscreen, and the sunrise stops being your curfew and starts being your golden hour.

## How it works

`main.ts` (Node 22, standard library only) writes that single line to
`<output-dir>/entry.txt`, where the output directory is
`MAKEFUN_OUTPUT_DIR` when set, else `MAKEFUN_BOT_DIR`, else `./output`
beside the script. Before writing it checks the gate itself: the text
must be 1–199 characters, not only white space, and must name both the
sunscreen and the vampire. After writing it reads the file back and
refuses to finish on a round-trip mismatch.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
