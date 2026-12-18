---
layout: paper
title: Complements on log surfaces and threefolds
title_ja: 対数曲面と三次元多様体の補因子の最小指数
authors: Konstantin Loginov
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: We prove that the possible minimal complement indices of projective $\RR$-complementary log canonical surface pairs with standard coefficients are the positive integers $n$ with $\varphi(n)\leqslant20$ and $n\ne60$, where $\varphi$ is Euler's totient function. We characterize the surface pairs of minimal complement index $66$ and prove that they form finitely many isomorphism classes. The same numerical restrictions hold for the least index of a non-klt complement of a klt threefold germ with standard coefficients. We classify the germs attaining index $66$ and prove that $66$ is also the sharp bound for the least non-klt complement index on non-exceptional Fano type threefolds with zero boundary.
topic: algebraic-geometry
tags:
- birational-geometry
- singularities
- fano-varieties
arxiv_id: 2612.26941v1
arxiv_url: https://arxiv.org/abs/2612.26941
arxiv_submitted: '2026-12-16'
arxiv_updated: '2026-12-16'
summary: 標準係数をもつ射影対数曲面で、補因子の最小指数として現れる整数を決定する。三次元klt特異点の非klt補因子にも同じ数論的制約が現れ、最大値66を与える特異点を記述できる。
abstract_en: ''
summary_en: Loginov asks which multiple first trivializes a log canonical divisor after the boundary is increased. The surface calculation gives a finite list and singles out a maximal index of 66. In dimension three the distinction between allowing all complements and requiring loss of klt at a specified point becomes essential.
abstract_ja: 実係数の補因子が存在する曲面では、最小指数の候補はEuler関数の値と一つの例外で決まる。指数66の曲面対は同型を除いて有限個となる。三次元では、局所的な商特異点の記述に加えて非例外的なFano型多様体上でも鋭い上界を得る。
abstract_source_url: https://arxiv.org/abs/2612.26941
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.26941v1](https://arxiv.org/abs/2612.26941)
- **著者:** Konstantin Loginov
- **初回投稿日:** 2026-12-16
- **最終更新日:** 2026-12-16
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

複素数体上で、境界 $B$ を $\Theta\geq B$ に増やし、対数的標準性を保ちながら $n(K\_X+\Theta)\sim0$ としたい。標準係数の場合、このような正整数 $n$ の最小値が問題となる。

従来の有界性定理では上界が大きく、どの指数が実際に現れるかは分からなかった。本論文は曲面について候補を尽くし、そのすべてを実現する。

三次元の芽では、指定した点でkltでなくなるという条件を加える。この条件を課すと、曲面と同じ最大値が現れる。

## 主結果

### 指数の全リスト（Theorem 1.1）

標準係数をもつ射影的な対数的標準曲面対 $(S,B)$ が実係数の補因子をもつとする。最小指数 $n=\operatorname{Compl}(S,B)$ の範囲は、Euler関数 $\varphi$ を用いて

$$
\varphi(n)\leq20,\qquad n\ne60
$$

で尽くされる。逆に各値は $K\_S+B\sim\_{\mathbb Q}0$ となる射影klt対で実現する。

### 最大値を与える曲面（Theorem 1.2）

$n=66$ となるのは、Examples 6.1–6.3のいずれかへの双有理射 $g:S\to S\_0$ があり、$B\_0=g\_\ast B$ として $K\_S+B\leq g^\ast (K\_{S\_0}+B\_0)$ を満たす場合に限り、逆も成り立つ。同型類は有限個である。標準係数のklt対数del Pezzo曲面では $\alpha\leq66$ と $\delta\leq198$ がともに鋭い。

### 三次元の局所指数（Theorem 1.4）

標準係数の三次元klt芽 $(X,B;x)$ で、$x$ において非kltとなる補因子の最小指数にも $\varphi(n)\leq20$ と $n\ne60$ が成り立つ。特に $n\leq66$ である。

### 等号の場合（Theorem 1.5）

$r$ を $K\_X+B$ の局所Cartier指数とする。非klt補因子の最小指数が66となる芽は、解析的同型を除いて

$$
\lbrace u^2+v^3+w^{11}+t^{13}+h=0\rbrace \subset(\mathbb C^4,0)
$$

を重み $(429,286,78,66)$ の $\mu\_r$ 作用で割り、分岐から境界を入れたもので尽くされる。収束級数 $h$ の各項の重み付き次数は858より大きく、$r$ を法として858に合同である。

### 大域的な非klt補因子（Theorem 1.6）

非例外的なFano型三次元多様体で境界を零とすると、非klt補因子の最小指数は66以下である。Picard数1の有理階乗的klt Fano三次元多様体に限っても等号が起こる。

## 証明の見取り図

曲面では指数1被覆とその自己同型を調べ、最大指数の場合に境界の係数を制限する。三次元の芽にはProkhorov–Shokurovの局所補因子理論を介して曲面の結果を適用する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.26941)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.26941v1) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.2, 1.4–1.6、Corollary 1.3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.26941v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
