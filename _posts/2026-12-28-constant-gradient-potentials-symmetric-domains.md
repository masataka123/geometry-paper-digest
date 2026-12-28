---
layout: paper
title: Kähler potentials with constant gradient norm and affine homogeneous realizations of bounded symmetric domains
title_ja: 勾配ノルムが一定の Kähler ポテンシャルと有界対称領域のアフィン等質実現
authors: Kang-hyurk Lee, Aeryeong Seo
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
arxiv_abstract: We show that a K\"ahler potential of the Bergman metric on a bounded symmetric domain has constant gradient norm if and only if it is of the form $\log\big(K(z,\bar z)/|K(z,\bar\xi)|^2\big)+C$ for some Shilov boundary point $\xi$ and constant $C$. We also study affine homogeneous realizations of bounded symmetric domains. We prove that every biholomorphism from an affine homogeneous domain onto a bounded symmetric domain is the composition of an affine map, a quadratic polynomial automorphism, and the inverse of a Cayley transform. When the domain is irreducible of rank at least two, the quadratic part is trivial, so every affine homogeneous realization is affinely equivalent to the Siegel realization. In contrast, the unit ball admits a continuous family of affinely inequivalent affine homogeneous realizations.
topic: several-complex-variables
tags:
- noncompact-kahler-geometry
arxiv_id: 2612.40292v1
arxiv_url: https://arxiv.org/abs/2612.40292
arxiv_submitted: '2026-12-24'
arxiv_updated: '2026-12-24'
summary: 有界対称領域の Bergman 計量について、勾配ノルムが一定のポテンシャルを Shilov 境界の点で記述する。アフィン等質実現の分類では、階数二以上の既約領域と単位球で異なる現象が起きる。
abstract_en: ''
summary_en: A point of the Shilov boundary gives a Bergman potential with constant gradient norm. Lee and Seo show that this construction exhausts the possibilities up to addition of a constant. They then identify the quadratic change of coordinates that accounts for the nonuniqueness of affine homogeneous models of the ball.
abstract_ja: 勾配の長さが一定という条件から、ポテンシャルの形が定数差を除いて決まる。アフィン等質領域から有界対称領域への双正則写像は、アフィン写像、二次の座標変換、Cayley 変換の逆写像に分解される。単位球では二次項が実際に連続個の非同値な実現を与える。
abstract_source_url: https://arxiv.org/abs/2612.40292
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.40292v1](https://arxiv.org/abs/2612.40292)
- **著者:** Kang-hyurk Lee, Aeryeong Seo
- **初回投稿日:** 2026-12-24
- **最終更新日:** 2026-12-24
- **主分類・副分類:** math.CV（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

有界対称領域 $\Omega$ の Bergman 形式 $\omega$ のポテンシャルは、一般には多重調和関数を加える自由度がある。著者らは $\Vert \partial\varphi\Vert \_\omega$ が一定という条件を課すと、Shilov 境界の点と加法定数だけでポテンシャルを記述できることを示す。

この条件は、アフィン自己同型群が推移的に作用する領域から $\Omega$ に Bergman 核の対数を移すと自然に現れる。アフィン変換の Jacobian 行列式が定数なので、対数の微分は群作用で不変になる。

既約で階数が二以上ならば、アフィン等質実現はアフィン同値を除いて一意である。これに対し、二次元以上の単位球には連続個の非同値な実現が存在する。

## 背景と問題設定

第二種 Siegel 領域どうしが双正則ならばアフィン同値であることは既知である。一般のアフィン等質領域まで広げると、Siegel 領域の形を仮定できない。そこで双正則写像そのものを分解し、アフィン写像からのずれを調べる。

## 主結果

### ポテンシャルの分類（Theorem 1.1）

Harish-Chandra 実現の Bergman 核を $K$ とする。$\sqrt{-1}\partial\bar\partial\varphi=\omega$ を満たし勾配ノルムが一定の関数は

$$
\varphi(z)=\log\frac{K(z,\bar z)}{|K(z,\bar\xi)|^2}+C,\qquad \xi\in\operatorname{Shil}(\Omega)
$$

と書ける。既約因子の階数と種数を $r\_j,c\_j$ とすれば $\Vert \partial\varphi\Vert \_\omega^2=\sum\_j r\_jc\_j$ である。

### 双正則写像の分解（Theorem 1.3）

アフィン等質領域からの双正則写像は、Cayley 変換 $C\_\xi$ とアフィン写像 $A$ を用いて
$$
H=C\_\xi^{-1}\circ\Phi\_\Theta\circ A,\qquad
\Phi\_\Theta(z\_2,z\_1)=(z\_2+\tfrac12\Theta(z\_1,z\_1),z\_1)
$$
と表せる。$\Theta$ は Peirce 分解の $V\_1$ から $V\_2$ に値を取る対称双線形写像である。既約で階数二以上なら $\Theta=0$ となる。管状型では $V\_1=0$ なので同じ結論が従う（Corollary 1.4）。

### 単位球の場合（Theorem 1.5）

$n\ge 2$ では $\sigma\_1\ge\cdots\ge\sigma\_{n-1}\ge 0$ を用い、
$$
D\_\sigma=\lbrace (\zeta,\eta)\in\mathbb C\times\mathbb C^{n-1}:
\operatorname{Im}\zeta>|\eta|^2+\operatorname{Re}\sum\_j\sigma\_j\eta\_j^2\rbrace
$$
が全実現をアフィン同値を除き重複なく与える。凸性は $\sigma\_1\le 1$ と同値で、Siegel 領域とアフィン同値なのは $\sigma=0$ の場合に限る。

## 証明の見取り図

Shilov 境界点に関する Peirce 分解で Siegel 実現の座標を取り、$V\_1$ 方向を回転するベクトル場を考える。この場を $C\_\xi\circ H$ で引き戻したものがアフィンであることと、二次項が消えることが同値となる。単位球ではこの二次項を具体的に書き下して分類を行う。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.40292)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.40292v1) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.3, 1.5, Corollary 1.4
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.40292v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
