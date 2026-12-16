---
layout: paper
title: Higher order estimates for cscK metrics near the canonical class
title_ja: 標準類に近づくcscK計量の高階評価
authors: Wangjian Jian, Yalong Shi
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: We prove local higher order estimates for cscK metrics on compact K\"ahler manifolds with semiample canonical bundle and intermediate Kodaira dimension, when the class approaches the canonical class. On regular tubes, we obtain an asymptotic expansion relative to the base part of the metric. When the fibration is smooth, this gives a full expansion with coefficients independent of the collapsing parameter.
topic: differential-geometry
tags:
- csck-extremal-kahler-metrics
- metric-limits
- curvature
arxiv_id: 2612.21542v1
arxiv_url: https://arxiv.org/abs/2612.21542
arxiv_submitted: '2026-12-14'
arxiv_updated: '2026-12-14'
summary: 標準束が半豊富で小平次元が中間にあるとき、標準類に近づくcscK計量は特異ファイバーの外で滑らかに収束する。ファイバー方向の縮小率を組み込んで、底とファイバーの両方の微分を制御する。
abstract_en: We prove local higher order estimates for cscK metrics on compact K\"ahler manifolds with semiample canonical bundle and intermediate Kodaira dimension, when the class approaches the canonical class. On regular tubes, we obtain an asymptotic expansion relative to the base part of the metric. When the fibration is smooth, this gives a full expansion with coefficients independent of the collapsing parameter.
summary_en: ''
abstract_ja: 飯高ファイブレーションの正則部分で半Ricci平坦計量との差を任意階まで評価し、底の計量を残した漸近展開を与える。射が全域で滑らかなら、展開係数をパラメータに依存しない閉形式に選べる。
abstract_source_url: https://arxiv.org/abs/2612.21542
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.21542v1](https://arxiv.org/abs/2612.21542)
- **著者:** Wangjian Jian, Yalong Shi
- **初回投稿日:** 2026-12-14
- **最終更新日:** 2026-12-14
- **主分類・副分類:** math.DG（主分類）; 副分類なし
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

コンパクト連結Kähler多様体 $X$ の標準束が半豊富で、飯高ファイブレーション $\pi:X\to B$ が $0<\dim B<\dim X$ を満たすとする。Kähler類 $\gamma$ を固定し、$2\pi c\_1(K\_X)+t\gamma$ に属するcscK計量 $\omega\_t$ を考える。

$t\downarrow0$ でファイバーは縮む。既知の零階収束を任意階に引き上げるには、縮小方向と底方向を別の尺度で測る必要がある。

著者らは特異ファイバーの外で滑らかな収束を導き、Jian–Shi–Song予想の局所部分を解く。滑らかなファイバーが互いに双正則であることは仮定しない。

## 主結果

### 正則部分での収束（Theorem A）

底の正則部分 $B^\circ$ 上でSong–Tian計量を $\omega\_B$、各ファイバー $Y\_b$ 上のRicci平坦計量 $\sigma\_b$ を与える相対形式を $\rho\_0$ と書く。$\omega\_t^0=\pi^\ast \omega\_B+t\rho\_0$ とすると、$K\Subset B^\circ$ と $k\geq0$ に対し

$$
\Vert[\omega\_t-\omega\_t^0]\_t\Vert\_{C^k(\pi^{-1}(K))}\to0,\qquad
[T]\_t=(T\_{BB},t^{-1/2}T\_{BY},t^{-1}T\_{YY}).
$$

従って $\omega\_t\to\pi^\ast \omega\_B$、$t^{-1}\omega\_t|\_{Y\_b}\to\sigma\_b$ が滑らかに成り立つ。$\operatorname{Ric}(\omega\_t)+\pi^\ast \omega\_B$ も同じ重みで零に収束する。

### 底の計量を残した展開（Theorem B）

$\omega\_t=\pi^\ast \chi\_B+t\theta+dd^c\varphi\_t$、$\rho\_0=\theta+dd^c\psi$ と書く。ファイバー上のRicci平坦体積による平均を $\Pi$ として $h\_t=\chi\_B+dd^c\Pi(\varphi\_t-t\psi)$ とおく。正則部分の上で任意の $N,k\geq0$ に対し

$$
\omega\_t=\pi^\ast h\_t+t\rho\_0+\sum\_{j=0}^N t^{j+2}dd^cu\_j[h\_t]+O\_{C^k}(t^{N+3}).
$$

係数関数のファイバー平均は零である。ここでは $h\_t$ 自体に $t$ 依存性が残る。

### 滑らかな場合の展開（Theorem C）

底が滑らかで $\pi$ が全域で沈め込みなら、$t$ に依存しない滑らかな閉実 $(1,1)$ 形式 $\Xi\_j$ により

$$
\omega\_t=\pi^\ast \omega\_B+\sum\_{j=1}^N t^j\Xi\_j+O\_{C^k}(t^{N+1})
$$

と書ける。$[\Xi\_1]=\gamma$、$\Xi\_1|\_{Y\_b}=\sigma\_b$、$j\geq2$ では $[\Xi\_j]=0$ である。

## 証明の見取り図

関数をファイバー平均と平均零の成分に分ける。後者にはファイバーのスペクトルギャップが効く。これにより $t$ に依存しない重み付き $W^{2,p}$ 評価を得て、cscK方程式系を微分する。展開の各次数で平均零の部分にはファイバーのLaplacianを使い、滑らかな場合には底の平均方程式も同時に解く。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.21542)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.21542v1) — §1, pp. 1–5
- **Introduction中で言及された主要結果:** Theorems A–C, 式 (1.1)–(1.3)
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.21542v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
