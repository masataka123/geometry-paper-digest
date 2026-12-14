---
layout: paper
title: Cusp formation and Tian-Yau bubbles for Cheng-Yau metrics
title_ja: Cheng–Yau計量のカスプ形成とTian–Yau計量の出現
authors: Mingyang Li, Hongyi Liu, Jeff Viaclovsky
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
- math.CV
arxiv_abstract: Let $M$ be a Fano manifold of complex dimension $n\geq 2$ with a smooth anticanonical divisor $E$. For a suitable Hermitian metric $h$ on $K_M^{-1}$ and a defining section $\sigma\in H^0(M,K_M^{-1})$ of $E$, the domains $M_R=\{-\log|\sigma|_h^2<R\}\subset M\setminus E$ are strictly pseudoconvex for regular values $R$. By the theorem of Cheng-Yau, for sufficiently large such $R$, these domains carry complete negative K\"ahler-Einstein metrics $g_{\rm{CY},R}$. The geometry of these metrics near infinity is asymptotically complex hyperbolic (ACH). By a result of Tian-Yau, the manifold $M \setminus E$ admits a complete Calabi-Yau metric $g_{\rm{TY}}$, which is asymptotic to a natural Ricci-flat Calabi ansatz metric. A priori, there is no relation between the Tian-Yau metric and the Cheng-Yau metrics. However, we show that, as $R\to\infty$, an ACH Calabi cusp forms, a Tian-Yau metric bubbles off in a compact region, and the intermediate region collapses to one dimension.
topic: differential-geometry
tags:
- kahler-einstein-metrics
- noncompact-kahler-geometry
- calabi-yau-geometry
- metric-limits
- fano-varieties
arxiv_id: 2612.16761v1
arxiv_url: https://arxiv.org/abs/2612.16761
arxiv_submitted: '2026-12-10'
arxiv_updated: '2026-12-10'
summary: Fano多様体から滑らかな反標準因子を除いた空間を強擬凸領域で近似し、各領域の完備な負のKähler–Einstein計量を調べる。内部を拡大するとTian–Yau計量が現れ、境界に向かう途中では一次元への崩壊が起こる。
abstract_en: ''
summary_en: Two complete metrics arise on different domains of the same open manifold. Li, Liu and Viaclovsky determine the rescaling that recovers a Ricci-flat metric from the negatively curved Einstein metrics of an exhaustion. Moving the base point toward the boundary reveals a sequence of distinct pointed limits.
abstract_ja: 領域を広げると、固定したコンパクト集合の幾何と境界付近の幾何は異なる尺度をもつ。内部のRicci平坦な極限、直線や半直線への崩壊、Calabiカスプ、複素双曲空間という各極限を、基点の位置と拡大率で記述する。
abstract_source_url: https://arxiv.org/abs/2612.16761
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.16761v1](https://arxiv.org/abs/2612.16761)
- **著者:** Mingyang Li, Hongyi Liu, Jeff Viaclovsky
- **初回投稿日:** 2026-12-10
- **最終更新日:** 2026-12-10
- **主分類・副分類:** math.DG（主分類）; math.CV
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

複素次元 $n\ge2$ のFano多様体 $M$ と滑らかな反標準因子 $E$ をとる。$X=M\setminus E$ 上には完備Ricci平坦なTian–Yau計量がある。一方、$X$ の中の強擬凸領域には完備な負のKähler–Einstein計量を入れることができる。

$E$ の定義切断 $\sigma\in H^0(M,K\_M^{-1})$ と適切なHermite計量 $h$ に対し、$\tau=-\log|\sigma|\_h^2$ とおく。十分大きな正則値 $R$ について $M\_R=\lbrace \tau<R\rbrace $ 上のCheng–Yau計量を $\operatorname{Ric}(\omega\_{\mathrm{CY},R})=-(n+1)\omega\_{\mathrm{CY},R}$ と規格化する。

$R$ を大きくするだけでは、内部のリッチ平坦な幾何は縮んでしまう。著者らはその部分を拡大する倍率を求め、拡大しない計量についても基点を動かしたときの極限を決定する。

## 主結果

### 内部の拡大極限（Theorem 1.4(i)）

任意の $R\_i\to\infty$ に対して $\Lambda\_{R\_i}\asymp R\_i^{(n+1)/n}$ を選ぶと、自然な包含のもとで
$$
\Lambda\_{R\_i}g\_{\mathrm{CY},R\_i}\longrightarrow g\_{\mathrm{TY}}
$$
が $X$ の各コンパクト集合上で滑らかに成り立つ。極限のKähler類は $[\omega\_{\mathrm{TY}}]=0\in H^2(X,\mathbb R)$ を満たす。Remark 1.5によれば、曲面ではこの条件が極限を実際に制限し得る。

### 中間領域と境界（Theorem 1.4(ii)–(iv)）

$p\_i\in M\_{R\_i}$ をとる。$R\_i-\tau(p\_i)\to\infty$ のとき、$\tau(p\_i)/R\_i\to1$ なら基点付きGromov–Hausdorff極限は直線、比が $[0,1)$ 内の値に収束すれば半直線となる。

一方、$0<b<R\_i-\tau(p\_i)<a$ を固定した $a,b$ について満たすとき、部分列の基点付き滑らかな極限はCalabiのカスプである。差が零に近づくときは複素双曲空間が現れる。

## 証明の見取り図

内部のTian–Yau計量と境界側のCalabiモデルを貼り合わせ、近似計量のまわりでMonge–Ampère方程式を解く。動径方向と平均零の部分に異なる重みを与えて線形化作用素を調べる。動径方向の一次元の障害はRicciポテンシャルの加法定数を選んで取り除く。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.16761)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.16761v1) — §1, pp. 1–6
- **Introduction中で言及された主要結果:** Theorem 1.4, Remark 1.5
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.16761v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
