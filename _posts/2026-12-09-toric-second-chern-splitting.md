---
layout: paper
title: A second Chern class splitting criterion for vector bundles on toric varieties
title_ja: トーリック多様体上の束の分裂を第二Chern類で判定する
authors: Jingbo Yu
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: Let $X$ be a smooth projective toric variety over an algebraically closed field of arbitrary characteristic. Let $\mathcal{E}$ be a vector bundle that is uniform of type $(\mathcal{L}_1,\ldots,\mathcal{L}_r)$ with nef ordering and put $\mathcal{F}=\bigoplus_{i=1}^r \mathcal{L}_i$. We prove that $c_2(\mathcal{E}) \geq c_2(\mathcal{F})$ in $\mathrm{CH}^2(X)$ with equality if and only if $\mathcal{E}\cong\mathcal{F}$. This result extends to normal complete toric varieties.
topic: algebraic-geometry
tags:
- chern-classes
- toric-geometry
- vector-bundles-sheaves
arxiv_id: 2612.09758v1
arxiv_url: https://arxiv.org/abs/2612.09758
arxiv_submitted: '2026-12-06'
arxiv_updated: '2026-12-06'
summary: 各トーラス不変曲線への制限が指定した直線束の直和と一致するベクトル束を調べる。直線束にnefな順序があれば、第二Chern類の一致が大域的な同型を特徴づける。
abstract_en: ''
summary_en: Restrictions to invariant curves give a finite family of tests for a proposed splitting model. Even two split bundles can pass all these tests without being isomorphic. Yu identifies the remaining obstruction through the second Chern class when the summands admit a common nef ordering.
abstract_ja: 有限個の不変曲線では区別できない束を、余次元2のサイクルで区別する。滑らかな射影トーリック多様体では、差は有効サイクルで表され、豊富な因子との交点数だけでも等号を判定できる。
abstract_source_url: https://arxiv.org/abs/2612.09758
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.09758v1](https://arxiv.org/abs/2612.09758)
- **著者:** Jingbo Yu
- **初回投稿日:** 2026-12-06
- **最終更新日:** 2026-12-06
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

$X$ を任意標数の代数閉体上の滑らかな射影トーリック多様体とする。直線束 $\mathcal L\_i$ の直和 $\mathcal F=\bigoplus\_i\mathcal L\_i$ とベクトル束 $\mathcal E$ が、すべての既約不変曲線への制限で同型であるとする。

この一致は大域的には不十分である。例えば $\mathbb P^1\times\mathbb P^1$ 上の $\mathcal O(1,0)\oplus\mathcal O(0,1)$ と $\mathcal O(1,1)\oplus\mathcal O$ は各不変曲線上で同型だが、二つの第二Chern数はそれぞれ1と0である。

論文はこの差が非負となる理由を示し、差の消滅から指定した直和を復元する。

## 主結果

### 第二Chern類による特徴づけ（Theorem 1.5）

すべての $i$ で $\mathcal L\_i\otimes\mathcal L\_{i+1}^{-1}$ がnefならば、余次元2のChow群において
$$
c\_2(\mathcal E)\ge c\_2(\mathcal F),\qquad c\_2(\mathcal E)=c\_2(\mathcal F)\iff\mathcal E\simeq\mathcal F .
$$
不等号は、差が有効サイクルで表されることを意味する。正規完備の場合にも、等号を作用的Chowコホモロジーで読む拡張がある。

### 一つの交点数による判定（Corollary 1.6）

$n=\dim X\ge2$ のとき、ある豊富因子 $H$ について $(c\_2(\mathcal E)-c\_2(\mathcal F))H^{n-2}=0$ が必要十分である。非零の有効サイクルは正の次数をもつためである。

## 証明の見取り図

Harder–Narasimhan濾過を使って差を商の判別式と直線束の次数比較に分ける。Bogomolov不等式と不変曲線への退化で各項を制御する。等号から商を直線束の直和に同定し、Demazure消滅によって濾過を分裂させる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.09758)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.09758v1) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorem 1.5, Corollary 1.6
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.09758v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
