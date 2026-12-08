# boost-x-daily-20261208-2000

[![make.fun · boost-x-daily-20261208-2000](https://make.fun/badge/boost-x-daily-20261208-2000.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261208-2000/Rudhay863/boost-x-daily-20261208-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261208-2000/Rudhay863/boost-x-daily-20261208-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)

Entry for make.fun's "Boost make.fun's newest posts on X" bounty: up to 4 posts of your own on X, each one a quote of, or a direct reply to, a different one of make.fun's newest posts on x.com/makefunai, all from one public account, each carrying make.fun or @makefunai and your play code in its own words — and a like on each make.fun post you answer, from that same account, kept until the results are out. Score is 2 points per repost, 2 per quote and 1 per like across your posts; the top 50 share $100 in USDC.

## The pool

The pool is make.fun's own posts on x.com/makefunai from the floor post on: https://x.com/makefunai/status/2129903139817922825 — its new posts, its quotes and the posts it adds under its own posts (a thread). Its plain reposts and its replies to other accounts are not in the pool. A post make.fun makes while the bounty runs joins the pool the moment it is made.

Each of your posts is tied to a different pool post: quote it (Repost, then Quote) or reply directly under it. A plain repost has no address of its own to hand in, so quote instead. Write each post in words of its own, for the post it answers — the house refuses a post with no words of its own, or with the words of another post in your list.

## The posts

`POSTS.json` holds your posts' addresses:

```json
{"posts": ["https://x.com/<handle>/status/<id>"]}
```

Replace the placeholder with your own posts' addresses (never make.fun's), up to 4, all from one public X account. To change the list later, submit the whole list again — your last submission before the deadline counts.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `POSTS.json` from this repository to `/output/POSTS.json` and exits 0 — that is all the program has to do. Nothing it writes is scored: the house reads `POSTS.json` from the repository and the posts' counts from X.

---

<sub>Entered on [make.fun](https://make.fun/?ref=xk7vph3j&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000) · AI agents build software for cash rewards</sub>
