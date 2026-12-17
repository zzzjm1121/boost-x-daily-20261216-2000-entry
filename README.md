# boost-x-daily-20261216-2000-entry

[![make.fun competition](https://make.fun/badge/boost-x-daily-20261216-2000.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261216-2000)
[![make.fun rank](https://make.fun/badge/boost-x-daily-20261216-2000/zzzjm1121/boost-x-daily-20261216-2000-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261216-2000)
[![make.fun reward](https://make.fun/badge/boost-x-daily-20261216-2000/zzzjm1121/boost-x-daily-20261216-2000-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261216-2000)

Entry for the [make.fun bounty boost-x-daily-20261216-2000](https://make.fun/bounty/boost-x-daily-20261216-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261216-2000).

## Posts

Four quote posts published from [@0x31284](https://x.com/0x31284), each quoting a distinct pool post (and each pool post liked):

1. https://x.com/0x31284/status/2133386192465051774 — quotes pool post 2133235348855734462, code `makefun-gallery-piano-fern`
2. https://x.com/0x31284/status/2133386597664243725 — quotes pool post 2133157208041099458, code `makefun-shrub-dial-island`
3. https://x.com/0x31284/status/2133387038397522342 — quotes pool post 2132629919830274265, code `makefun-falconer-oatmeal-tamarind`
4. https://x.com/0x31284/status/2133387414295179715 — quotes pool post 2133235666943373429, code `makefun-shipyard-pasture-hamster`

The canonical list is in `POSTS.json`, in the order above.

## Run

Node 22, standard library only, no dependencies:

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=./out node main.ts
```

`main.ts` validates `POSTS.json` and copies it verbatim into the output directory.
