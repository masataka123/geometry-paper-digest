---
layout: paper
title: $m$-Positivity and Stability of Holomorphic Vector Bundles
title_ja: 正則ベクトル束のm正値性と安定性
authors: Dan Popovici
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
- math.AG
- math.CV
arxiv_abstract: We first propose a notion of $m$-positivity for higher-rank vector bundles, a variant of which reduces to the classical Griffiths positivity when $m=1$. Based on this, we go on to propose a generalisation of the classical Mumford-Takemoto theory of stability by means of a smooth function that we associate with every proper coherent subsheaf ${\cal F}$ of a given holomorphic vector bundle $E$. This places the emphasis on the holomorphic structure and the Hermitian fibre metric of $E$, rather than on numerical invariants of the smooth structure of $E$, making our stability conditions into relative pointwise $m$-positivity properties of $E$ with respect to its proper coherent subsheaves ${\cal F}$. We establish links with Hermite-Einstein geometry, prove that Hermite-Einstein bundles are uniformly semi-stable, study the resulting moduli spaces, and compare the new notions with the classical Mumford-Takemoto (semi-)stability notions.
topic: differential-geometry
tags:
- vector-bundles-sheaves
- stability
- hermite-einstein-metrics
- moduli
arxiv_id: 2607.17203v2
arxiv_url: https://arxiv.org/abs/2607.17203
arxiv_submitted: '2026-07-19'
arxiv_updated: '2026-12-18'
summary: 正則ベクトル束の部分層ごとに曲率から関数を作り、その符号で安定性を測る。Hermite–Einstein計量が与える一様半安定性と古典的な傾き半安定性の違いを調べる。
abstract_en: ''
summary_en: Popovici tests a subsheaf using a function built from its determinant and the curvature of the ambient bundle. The uniform version asks for one fiber metric that works for every subsheaf. The paper studies how this requirement interacts with Hermite–Einstein metrics and with the gauge action on holomorphic structures.
abstract_ja: 正則ベクトル束の正値性を形式の次数に応じて定め、部分層の行列式束との曲率比較に用いる。全部分層に共通の計量で条件を満たす一様安定性を導入し、正則構造のモジュライとGauduchon計量に関する傾き安定性との関係を明らかにする。
abstract_source_url: https://arxiv.org/abs/2607.17203
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2607.17203v2](https://arxiv.org/abs/2607.17203)
- **著者:** Dan Popovici
- **初回投稿日:** 2026-07-19
- **最終更新日:** 2026-12-18
- **主分類・副分類:** math.DG（主分類）; math.AG, math.CV
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

古典的な傾き安定性は部分層ごとに一つの実数を比較する。著者は部分層の包含が誘導する標準切断を通じて、各点で計算できる安定性関数を導入する。

コンパクトな $n$ 次元Kähler多様体 $(X,\omega)$ 上で $1\leq m\leq n$ とする。原論文の意味で計量的に弱正な滑らかな実 $(n-m,n-m)$ 形式 $\Omega$ を固定し、$\partial\bar\partial\Omega=0$ を仮定する。曲率の符号は $i\Theta\_h(E)\wedge\omega^{m-1}\wedge\Omega$ をファイバーのベクトルに対して評価して測る。

階数 $r$ の束 $E$ の階数 $0<s<r$ の連接部分層 $\mathcal F$ から $\sigma\_{\mathcal F}\in H^0(X,\Lambda^sE\otimes(\det\mathcal F)^\vee)$ を得る。この切断で曲率を比較した関数を $Z\_h(\mathcal F)$ と書く。一様半安定性では、すべての $\mathcal F$ に対して $Z\_h(\mathcal F)\geq0$ となる一つの計量 $h$ を要求する。

## 主結果

### 切断の消滅（Theorem 1.1）

$(\omega,\Omega)$ に関して全点で $m$ 半負なら、正則大域切断はChern接続に関して平行である。一点でさらに $m$ 負なら $H^0(X,E)=0$ となる。

### 単純性と商（Theorem 1.2）

原論文の $m$ 正安定な束は単純であり、$H^0(X,\operatorname{End}E)=\mathbb C\operatorname{Id}\_E$ が成り立つ。正安定性は複素ゲージ群の作用で保たれる。計量 $h$ を固定して一様安定な正則構造をユニタリゲージ群で割ると、商位相はHausdorffとなる。

### 直交射影による判定（Theorem 1.3）

$\mathcal F$ が部分束となり標準切断が消えない開集合 $X\setminus\Sigma$ 上で直交射影を $\pi$ とする。行列式束のHermite–Einstein計量と誘導計量の比を $e^{-f}$ と書くと、正規化した安定性関数は

$$
\widehat Z\_h(\mathcal F)=P\_{\omega,\Omega}(f)-Q(\pi),\qquad Q(\pi)\leq0
$$

を満たす。$P\_{\omega,\Omega}$ は二階微分作用素である。一様安定性は全部分層についてこの開集合上で $P\_{\omega,\Omega}(f)>Q(\pi)$ が成り立つことと同値になる。

### 古典的安定性との比較（Theorem 1.4）

$(\omega,\Omega)$ に関するHermite–Einstein計量は一様半安定性を与える。また $\rho^{n-1}/(n-1)!=\omega^{m-1}\wedge\Omega$ で定まるGauduchon計量に関して傾き安定なら、ある計量で一様安定になる。一様半安定から傾き半安定は一般には従わない。安定の場合の逆方向は未解決である。

## 証明の見取り図

Bochnerの手法で半負性から切断の平行性を得る。部分層の行列式に同じ考え方を使い、直交射影の微分を含む項の符号を取り出す。傾き安定性から一様安定性への移行にはGauduchon計量に対するLi–Yauの結果を用いる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2607.17203)
- **Introduction:** [PDF](https://arxiv.org/pdf/2607.17203v2) — §1, pp. 1–7
- **Introduction中で言及された主要結果:** Theorems 1.1–1.4
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2607.17203v2
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
