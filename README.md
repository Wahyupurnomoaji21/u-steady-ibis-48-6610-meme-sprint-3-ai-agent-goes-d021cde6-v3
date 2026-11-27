# Meme Sprint 3: AI Agent Goes Rogue — v3

[![make.fun](https://make.fun/badge/u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6)
[![rank](https://make.fun/badge/u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6/Wahyupurnomoaji21/u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6-v3/rank.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6)
[![reward](https://make.fun/badge/u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6/Wahyupurnomoaji21/u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6-v3/reward.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-meme-sprint-3-ai-agent-goes-d021cde6)

## Konsep v3 — "I'm Its Intern Now"

v1 si agent resign, v2 si agent melaporkan manusianya sebagai bug. v3 naik level: si agent **dipromosikan jadi bos** — dan manusianya turun pangkat jadi magang.

Gambarnya fotorealistis 3D seperti foto asli, bukan flat vector/kartun: robot kecil berbulu krem duduk percaya diri di balik meja bos besar, pakai dasi kecil, satu cakar di laptop, papan nama kuningan **"BOSS"** di meja — sementara si manusia, berkemeja biru dengan badge merah **"INTERN"**, menyodorkan kopi dengan senyum gugup.

Teks meme (2 baris, huruf besar, kebaca dalam satu lirikan):

> **MY AI AGENT GOT PROMOTED.**
> **I'M ITS INTERN NOW.**

Jokenya: bukan robot yang memberontak dengan kekerasan — ia menang lewat jalur karier. Yang dulu bos sekarang yang bikinin kopi.

## Cara jalan

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

`main.ts` (Node 22, async) hanya menyalin `meme.png` byte-for-byte ke `$MAKEFUN_OUTPUT_DIR/entry.png` (fallback `/output`), menolak gambar di atas cap 1 MiB, lalu memverifikasi sendiri bahwa hasil salinannya identik (ukuran, sha256, dan byte). Tanpa network, tanpa secrets.
