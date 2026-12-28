---
layout: paper
title: Projectively induced Kähler--Einstein threefolds
title_ja: 射影空間から誘導される Kähler–Einstein 三次元多様体
authors: Ching-Hsien Lee
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
- math.DG
arxiv_abstract: Let $(X,g)$ be a compact connected K\"ahler--Einstein manifold of complex dimension $n \geq 1$ admitting a holomorphic isometric immersion into a finite-dimensional complex projective space. We prove that $(X,g)$ is homogeneous when $n = 3$. In arbitrary dimension $n$, let $R$ denote the anticanonical section on $X \times \overline X$ determined by $g$. For any choice of local coordinates on $X$ and $\overline X$ and any positive rational weights, the weighted order of vanishing of $R$ is at most the sum of the weights. Moreover, the metric is homogeneous if and only if the pairs $(p,q)$ at which equality holds for some choice of coordinates and weights project onto a Zariski dense subset of $\overline X$, a criterion that depends only on the $(n(n-1)+1)$-jets of $R$ for $n \geq 3$ and the $(n(n+1)-1)$-jets for $n \leq 2$.
topic: algebraic-geometry
tags:
- kahler-einstein-metrics
- fano-varieties
arxiv_id: 2612.40889v1
arxiv_url: https://arxiv.org/abs/2612.40889
arxiv_submitted: '2026-12-24'
arxiv_updated: '2026-12-24'
summary: 有限次元の射影空間に正則等長はめ込みを持つコンパクト Kähler–Einstein 三次元多様体の等質性を示す。反標準切断の重み付き消滅次数を用い、任意次元で等質性を判定する。
abstract_en: Let $(X,g)$ be a compact connected K\"ahler--Einstein manifold of complex dimension $n \geq 1$ admitting a holomorphic isometric immersion into a finite-dimensional complex projective space. We prove that $(X,g)$ is homogeneous when $n = 3$. In arbitrary dimension $n$, let $R$ denote the anticanonical section on $X \times \overline X$ determined by $g$. For any choice of local coordinates on $X$ and $\overline X$ and any positive rational weights, the weighted order of vanishing of $R$ is at most the sum of the weights. Moreover, the metric is homogeneous if and only if the pairs $(p,q)$ at which equality holds for some choice of coordinates and weights project onto a Zariski dense subset of $\overline X$, a criterion that depends only on the $(n(n-1)+1)$-jets of $R$ for $n \geq 3$ and the $(n(n+1)-1)$-jets for $n \leq 2$.
summary_en: ''
abstract_ja: 計量の行列式の逆数を偏極して得る切断の消滅次数に上界を与える。適切な座標と正の有理重みで等号に達する点対の射影が Zariski 稠密になることと等質性が同値になる。三次元ではこの条件が成立し、偏極を含む五つの模型が得られる。
abstract_source_url: https://arxiv.org/abs/2612.40889
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.40889v1](https://arxiv.org/abs/2612.40889)
- **著者:** Ching-Hsien Lee
- **初回投稿日:** 2026-12-24
- **最終更新日:** 2026-12-24
- **主分類・副分類:** math.AG（主分類）、math.DG
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

有限次元の複素射影空間の Fubini–Study 計量を引き戻して Kähler–Einstein 計量が得られるとする。正則等長変換群はどの二点の間も移し合えるだろうか。

Lee はコンパクトな複素三次元の場合に肯定的に答える。鍵は、計量から二つの変数を持つ反標準切断を作り、その Taylor 展開の最初の項を重みを変えて調べることである。

重み付き消滅次数の上界は任意次元で成り立つ。等号がどれだけ多くの点で起こるかが、局所的な式と大域的な群作用をつなぐ。

## 背景と問題設定

連結コンパクト Kähler–Einstein 多様体 $(X,g)$ に正則はめ込み $\iota\colon X\to\mathbb P^N$ があり、$N<\infty$、$g=\iota^\ast g\_{\mathrm{FS}}$ とする。$\det(g\_{i\bar j})^{-1}$ を偏極すると $X\times\overline X$ 上の $(-K\_X)\boxtimes(-K\_{\overline X})$ の切断 $R$ を得る。その局所表示 $f$ について、偏極した Einstein 方程式は $f\det(\partial\_{x\_i}\partial\_{q\_j}\log f)$ が正則な単元であることをいう。

## 主結果

### 三次元の等質性（Theorem 1.1）

$\dim\_{\mathbb C}X=3$ なら正則等長変換群が $X$ 上推移的に作用する。これは Di Scala–Sombra の予想の三次元の場合を与える。

### 等号による判定（Theorem 1.2）

複素次元 $n\ge1$ で、任意の $(p,q)\in X\times\overline X$ を中心とする各因子の座標 $z,u$ と正の有理重み $a,b$ に対して

$$
\min\_{[z^Iu^J]f\ne0}(a\cdot I+b\cdot J)\le\sum\_{i=1}^n(a\_i+b\_i)
$$

が成り立つ。ある $p$、座標、重みで等号が成立する $q$ 全体が $\overline X$ で Zariski 稠密となることが等質性の必要十分条件である。

### 余次元二の中心（Theorem 1.3）

$\partial\_q\log f$ から作る有理写像 (1.3) のグラフを解消し、無限遠超平面を支配する素因子の $X\times\overline X$ での像を $S$ とする。$n\ge2$ で $S$ の余次元が二なら、$S$ は $\operatorname{div}R$ の重複度二以上の成分に含まれ、$3\le\operatorname{ord}\_S f\le n+2$ となる。上端に達する場合、または $n=3$ の場合は等質である。

### 偏極の分類（Corollaries 1.5, 1.6）

三次元の模型は $\mathbb P^3$、滑らかな二次超曲面 $Q^3$、$\mathbb P^1\times\mathbb P^2$、$(\mathbb P^1)^3$、旗多様体 $F(1,2;3)$ である。基本偏極 $L\_0$ は順に $\mathcal O(1)$、$\mathcal O\_{Q^3}(1)$、$\mathcal O(2,3)$、$\mathcal O(1,1,1)$、入射多様体への $\mathcal O(1,1)$ の制限であり、実際の偏極は $L\_0^{\otimes m}$、計量は対応する基本計量の $m$ 倍となる。局所芽にも Einstein 定数が非負か、非零の実正則 Killing 場があれば同じ分類が及ぶ。

## 証明の見取り図

§2 でスケーリングから上界を得る。重み付き Poincaré 不等式を用い、等号から等方表現の重みがすべて正の円周作用を取り出す。該当点が有限個の閉複素軌道に入るので稠密性から推移性が従う。逆向きにはルート空間分解を使う。

三次元で非等質と仮定すると §§3–5 により中心は余次元三で、一般点の近くでは双正則写像のグラフになる。§§6–8 で平面曲線族に帰着し、§9 で偏極した Einstein 方程式と矛盾させる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.40889)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.40889v1) — §1, pp. 1–6
- **Introduction中で言及された主要結果:** Theorems 1.1–1.3、Corollaries 1.5, 1.6
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.40889v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
