---
layout: paper
title: Pseudo-effective thresholds and sharp adjoint nonvanishing for foliated surfaces
title_ja: 葉層曲面の随伴因子の閾値と非消滅
authors: Zhiming Guo, Bokai Hu, Xin Lü
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: We prove that if $(X,\mathcal{F})$ is a complex foliated surface of adjoint general type with canonical singularities, then $|K_X+jK_{\mathcal{F}}|$ is nonempty for some $1\le j\le 12$ and the pseudo-effective threshold is at least $1/12$. For $0<t<1/12$, we give a lower bound for $\operatorname{vol}(K_{\mathcal{F}}+tK_X)$ depending only on $t$. A single example shows that all three bounds are sharp.
topic: algebraic-geometry
tags:
- foliations
- birational-geometry
- positivity
arxiv_id: 2612.46687v1
arxiv_url: https://arxiv.org/abs/2612.46687
arxiv_submitted: '2026-12-29'
arxiv_updated: '2026-12-29'
summary: 標準特異点を持つ随伴一般型の葉層曲面について、擬有効閾値の最良の一様下界を与える。随伴線形系の非消滅を有限個の係数で保証し、体積の鋭い評価と有理曲線によるファイブレーションの判定に応用する。
abstract_en: ''
summary_en: For foliations of adjoint general type, the paper specifies how far one can move from the canonical divisor of the foliation in the direction of the surface canonical class. Eleven possible adjoint systems suffice to guarantee a section. An example on a rational surface simultaneously tests the threshold and the volume estimate.
abstract_ja: 葉層の標準因子に曲面の標準因子の正の実数倍を加えるとき、係数が12分の1未満なら因子は巨大である。この範囲全体で体積に明示的な下界を与え、その係数も閾値も同一の有理曲面上の例で最良となることを示す。
abstract_source_url: https://arxiv.org/abs/2612.46687
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.46687v1](https://arxiv.org/abs/2612.46687)
- **著者:** Zhiming Guo, Bokai Hu, Xin Lü
- **初回投稿日:** 2026-12-29
- **最終更新日:** 2026-12-29
- **主分類・副分類:** math.AG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

曲面 $X$ の葉層 $\mathcal F$ には、曲面の標準因子 $K\_X$ と葉層の標準因子 $K\_{\mathcal F}$ がある。この二つの組合せがいつ大域切断を持ち、どの範囲で正の体積を持つかを考える。

随伴一般型の仮定だけでは $K\_{\mathcal F}$ 自身が巨大とは限らない。それでも $K\_{\mathcal F}+tK\_X$ は $0<t<1/12$ で巨大となる。右端は一様には改善できない。

著者らは切断を探す係数を明示し、有限個の線形系の消滅から有理曲線によるファイブレーションを判定する方法も与える。

## 背景と問題設定

滑らかな複素射影曲面 $X$ 上の飽和可逆部分層 $T\_{\mathcal F}\subset T\_X$ が定める標準特異点を持つ葉層を考える。ある正整数 $a,b$ で $aK\_{\mathcal F}+bK\_X$ が巨大となるとき、随伴一般型という。一般型の葉層に対して Spicer–Svaldi が存在を示した一様な係数の範囲を明示することが出発点である。

## 主結果

### 擬有効閾値（Theorem A）

随伴一般型ならば

$$
\tau(X,\mathcal F)=\sup\lbrace t\ge 0\mid K\_{\mathcal F}+tK\_X\text{ is pseudo-effective}\rbrace \ge\frac1{12}.
$$

特に $K\_X+12K\_{\mathcal F}$ は擬有効で、開区間 $0<t<1/12$ で $K\_{\mathcal F}+tK\_X$ は巨大となる。等号を実現する有理曲面上の一般型の葉層では $|K\_X+12K\_{\mathcal F}|$ はただ一つの元を持つ。

### 非消滅と判定法（Theorem B、Corollary 1.1）

$J=\lbrace 1,\ldots,10,12\rbrace $ とおく。随伴一般型なら、ある $j\in J$ に対して

$$
H^0(X,K\_X+jK\_{\mathcal F})\ne 0
$$

となる。また標準特異点の仮定のもとで、葉層が双有理的に有理曲線によるファイブレーションとなる必要十分条件は次の二条件がともに成り立つことである。

$$
H^0(X,jK\_{\mathcal F})=0\quad(j=8,10,12),\qquad H^0(X,K\_X+jK\_{\mathcal F})=0\quad(j\in J).
$$

### 体積の下界（Theorem 1.2）

随伴一般型で $0<t<1/12$ ならば

$$
\operatorname{vol}(K\_{\mathcal F}+tK\_X)\ge\frac1{60}\min\lbrace t,1-12t\rbrace ^2.
$$

上記の有理曲面の例では体積が $(1-12t)^2/60$ であり、$1/13\le t<1/12$ の全域で等号が成り立つ。

## 証明の見取り図

閾値の問題を随伴極小モデル理論で Picard 数 $1$ の葉層付き del Pezzo 曲面の解消上の問題に移し、Camacho–Sad 公式と Riemann–Roch 定理を使う。非消滅には共通の滑らかなモデル上で複数の Riemann–Roch 評価を重み付きで足し合わせ、不変曲線の鎖に沿う Milnor 数を用いる。すべての候補が空なら型 $[-2,-2]$ の鎖の個数が連続する二整数の間に入るという矛盾が起きる。

体積評価ではモデル $(S,\mathcal H)$ 上で $K\_S+13K\_{\mathcal H}$ のネフ部分と、非消滅で得た有効因子の各成分との交点を調べる。ネフ部分の自己交点数が $1/60$ 未満という仮定を再び Riemann–Roch 公式で排除する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.46687)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.46687v1) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Theorems A, B, 1.2、Corollary 1.1
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.46687v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
