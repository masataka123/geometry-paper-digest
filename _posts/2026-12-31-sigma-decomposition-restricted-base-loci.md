---
layout: paper
title: $σ$-decompositions and restricted base loci of numerical cycle classes
title_ja: 数値的サイクル類の σ 分解と制限基底軌跡
authors: Ei Thu Thu Kyaw
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: We study the $\sigma$-decomposition of pseudoeffective numerical cycle classes on smooth projective varieties. We prove that the positive part of the $\sigma$-decomposition encodes the mobility, and in case of numerical $\mathbb{Q}$-$k$-cycle classes, the Iitaka dimension. We then investigate the behavior of the decomposition under birational morphisms. Our main result shows that, over an uncountable algebraically closed field, the support of the negative part coincides with the $k$-dimensional part of the restricted base locus of a pseudoeffective numerical $k$-cycle class. This extends the classical relation between Zariski decomposition and restricted base loci from divisors to numerical cycle classes of arbitrary dimension. We also express the full restricted base locus as the union of the restricted base locus of the positive part and the support of the negative part, answering a question of Lopez.
topic: algebraic-geometry
tags:
- algebraic-cycles-enumerative
- positivity
- birational-geometry
arxiv_id: 2612.45729v1
arxiv_url: https://arxiv.org/abs/2612.45729
arxiv_submitted: '2026-12-29'
arxiv_updated: '2026-12-29'
summary: 擬有効な数値的サイクル類の σ 分解で、正部分が mobility を保ち、負部分の台が制限基底軌跡の同次元部分を与えることを示す。因子に対する基底軌跡の記述を任意の余次元に拡張する。
abstract_en: ''
summary_en: Kyaw studies which asymptotic invariants survive removal of the cycle determined by asymptotic multiplicities. The positive part retains mobility even in higher codimension, where it may fail to be movable. Over an uncountable field the negative part accounts precisely for the components of the restricted base locus having the dimension of the cycles.
abstract_ja: 数値的サイクル類の漸近重複度から作る分解について、双有理引き戻しに伴う負部分の変化を評価する。非可算な代数閉体上では、正部分の制限基底軌跡に負部分の台を加えると、元の類の制限基底軌跡全体を復元できる。
abstract_source_url: https://arxiv.org/abs/2612.45729
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.45729v1](https://arxiv.org/abs/2612.45729)
- **著者:** Ei Thu Thu Kyaw
- **初回投稿日:** 2026-12-29
- **最終更新日:** 2026-12-29
- **主分類・副分類:** math.AG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

因子の Zariski 分解では、負部分の台が制限基底軌跡の因子部分を記録する。次元 $k$ のサイクルに対しても、漸近重複度から定まる負部分が同じ役割を果たすかを問う。

著者は非可算な代数閉体上で、負部分の台が制限基底軌跡の $k$ 次元部分と一致することを示す。さらに正部分の制限基底軌跡を合わせれば、元の軌跡全体が得られる。

正部分については、サイクルが一般の点をどれだけ通り得るかを測る mobility が保存される。高余次元で正部分が可動とは限らない点を考えると、この等式には独立した意味がある。

## 背景と問題設定

標数零の代数閉体上の滑らかな射影多様体 $X$ をとり、$n=\dim X$、$1\le k\le n-1$ とする。擬有効な数値的 $k$ サイクル類 $\alpha$ に対し、既約 $k$ 次元部分多様体 $V$ に沿う漸近重複度を $\sigma\_V(\alpha)$ と書く。

$$
\alpha=P\_\sigma(\alpha)+N\_\sigma(\alpha),\qquad
N\_\sigma(\alpha)=[\Delta\_\sigma(\alpha)]=\sum\_{\dim V=k}\sigma\_V(\alpha)[V].
$$

この分解は数値類から一意に決まる。Fulger–Lehmann の分解では、巨大な類に対して正部分の可動性と mobility の保存を要請する。

## 主結果

### 正部分の漸近不変量（Theorem 1.1）

常に $\operatorname{mob}(P\_\sigma(\alpha))=\operatorname{mob}(\alpha)$ である。さらに $\alpha$ と $N\_\sigma(\alpha)$ がともに有理数係数の数値類ならば、飯高次元も $\kappa(P\_\sigma(\alpha))=\kappa(\alpha)$ を満たす。

### 双有理射の同型領域での比較（Theorem 1.2）

滑らかな射影多様体間の双有理射 $\mu:Y\to X$ に対し、$\mu^\ast \alpha$ も擬有効とする。最大の同型領域を $U\subset X$、そこでの同型を $\mu\_U$ とすると、

$$
\Delta\_\sigma(\mu^\ast \alpha)|\_{\mu^{-1}(U)}-\mu\_U^\ast (\Delta\_\sigma(\alpha)|\_U)\ge0
$$

が実サイクルとして成り立つ。また例外集合は $\dim\mu(V)<k$ となる既約閉 $k$ 次元部分多様体 $V\subset Y$ の合併の Zariski 閉包である。

### 爆発に対する比較（Theorem 1.3）

$\mu$ が余次元 $c\ge1$ の滑らかな閉部分多様体 $Z$ に沿う爆発とする。上の擬有効性に加え、負部分の各成分 $V\_i$ が $Z$ と交わらないか、$\dim(V\_i\cap Z)\le k-c$ なら、

$$
N\_\sigma(\mu^\ast \alpha)-\mu^\ast N\_\sigma(\alpha)\in\overline{\operatorname{Eff}}\_k(Y).
$$

ここでは $Y$ 全体で数値類の擬有効性を結論する。

### 制限基底軌跡の同次元部分（Theorem 1.4）

以下、基礎体を非可算とする。制限基底軌跡の $k$ 次元部分について

$$
\mathbf B\_-^{[k]}(\alpha)=\operatorname{Supp}N\_\sigma(\alpha)
$$

が成り立つ。$k=n-1$ が因子に関する古典的な関係にあたる。

### 軌跡全体の復元（Theorem 1.5）

Lopez の問いに対し、次の等式を与える。

$$
\mathbf B\_-(\alpha)=\mathbf B\_-(P\_\sigma(\alpha))\cup\operatorname{Supp}N\_\sigma(\alpha).
$$

負部分だけで記述できる範囲と、正部分に残る基底軌跡の役割がこの式で分かる。

## 証明の見取り図

第3節で漸近重複度による分解を構成し、第4節で正部分の不変量を比較する。第5節では引き戻しを受けた重複度と負部分を扱う。第6節で制限基底軌跡の同次元部分を同定し、これを軌跡全体の分解に応用する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.45729)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.45729v1) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Theorems 1.1–1.5
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.45729v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
