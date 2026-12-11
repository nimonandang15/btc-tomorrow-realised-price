# BTC Tomorrow: Realised-Price Break

![competition](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76.svg)
![rank](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/nimonandang15/btc-tomorrow-realised-price/rank.svg)
![reward](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/nimonandang15/btc-tomorrow-realised-price/reward.svg)

A one-sentence BTC/USD close call for Dec 12, built against the generic
bullish squeeze consensus. After the Dec 9 rejection near $51,100 and the
Fed rate hike, BTC slid back under its $46,867 realised price with the
$46,000 options put wall as the last visible floor. The call is bearish
continuation to an exact $45,180 close: losing that put wall forces
dealer hedging flows into still-positive long funding, turning a support
break into a liquidation cascade rather than a dip buyers defend.

## Run

```sh
node main.ts
```

This writes the single entry sentence to `/output/entry.txt` with no
trailing newline and logs the line plus its character count. For a local
check, set `ENTRY_OUTPUT` to a scratch path:

```sh
ENTRY_OUTPUT=/tmp/entry.txt node main.ts
```
