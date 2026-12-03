---
layout: paper
title: Smooth convergence of the inverse Monge-Ampère flow on Fano manifolds
title_ja: Fano多様体上の逆モンジュ・アンペール流の滑らかな収束
authors: Yi Yao
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
- math.AP
- math.CV
arxiv_abstract: On Fano manifolds, the inverse Monge--Amp\`ere flow is the gradient flow of Ding functional. When a Fano manifold admits K\"ahler--Einstein metrics, we show that the flow converges smoothly to a K\"ahler--Einstein potential, without assumptions on holomorphic vector fields. Several equivalent convergence criteria are also given. Whether or not the flow converges, we show that the Ricci potentials $\rho_{t}$ are uniformly bounded above. Our proof is based on a new estimate of the Laplacian of $\exp\rho_{t}$.
topic: differential-geometry
tags:
- fano-varieties
- kahler-einstein-metrics
- monge-ampere-equations
arxiv_id: 2612.03687v1
arxiv_url: https://arxiv.org/abs/2612.03687
arxiv_submitted: '2026-12-02'
arxiv_updated: '2026-12-02'
summary: 逆モンジュ・アンペール流が滑らかに収束する条件をFano多様体上で与える。正則ベクトル場があっても、ケーラー・アインシュタイン計量の存在から収束が従う。
abstract_en: On Fano manifolds, the inverse Monge--Amp\`ere flow is the gradient flow of Ding functional. When a Fano manifold admits K\"ahler--Einstein metrics, we show that the flow converges smoothly to a K\"ahler--Einstein potential, without assumptions on holomorphic vector fields. Several equivalent convergence criteria are also given. Whether or not the flow converges, we show that the Ricci potentials $\rho_{t}$ are uniformly bounded above. Our proof is based on a new estimate of the Laplacian of $\exp\rho_{t}$.
summary_en: ''
abstract_ja: Ding汎関数の勾配流を、時間依存ポテンシャルの上界から解析する。計量の存在、ポテンシャルの上からの有界性、滑らかな収束が同値となり、収束が分からない場合にもRicciポテンシャルの上界が残る。
abstract_source_url: https://arxiv.org/abs/2612.03687
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.03687v1](https://arxiv.org/abs/2612.03687)
- **著者:** Yi Yao
- **初回投稿日:** 2026-12-02
- **最終更新日:** 2026-12-02
- **主分類・副分類:** math.DG（主分類）; math.AP, math.CV
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

エネルギーの減少から得られる弱い収束を、計量の曲率まで制御する収束に強められるかが問題となる。

正則自己同型が連続族をなすと、計量がその軌道に沿って動く可能性がある。著者は正則ベクトル場の消滅を仮定せず、流れ自体のポテンシャルを扱う。

証明の焦点は、Ricciポテンシャルの指数関数に対する二階の評価である。

## 背景と問題設定

$X$ をFano多様体、$\rho\_t$ を正規化したRicciポテンシャルとする。Ding汎関数の勾配流は $\partial\_t\varphi\_t=1-e^{\rho\_t}$、$\varphi\_0=0$ と書ける。ポテンシャルの正規化を固定して上界を問う点が重要である。

## 主結果

### 存在と収束の同値（Theorem 1）

ケーラー・アインシュタイン計量の存在、$\sup\_{t\ge0}\sup\_X\varphi\_t<\infty$、および $\varphi\_t$ のケーラー・アインシュタインポテンシャルへの全ての $C^k$ での収束は同値である。

### 収束を仮定しない評価（Theorem 2）

初期計量だけに依存する $C$ によって $\sup\_X\rho\_t\le C$ が全時刻で成り立つ。ポテンシャルの収束を既に知っている場合に限った評価ではない。

## 証明の見取り図

Ding汎関数の発展変分不等式から上界へ進む。逆向きには $u\_t=e^{\rho\_t}$ の評価 $\Delta\_t u\_t+\tfrac{n}{n+1}u\_t\ge-Ce^{-t}$ を体積密度の可積分性に結びつけ、Kołodziej評価、トレース評価、高階正則性の順に使う。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.03687)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.03687v1) — Introduction（式 (1.1)–(1.3) とTheorems 1, 2）。
- **Introduction中で言及された主要結果:** 存在と収束の同値（Theorem 1）、収束を仮定しない評価（Theorem 2）
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.03687v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
