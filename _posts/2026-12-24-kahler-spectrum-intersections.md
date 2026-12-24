---
layout: paper
title: On the Kähler spectrum
title_ja: ケーラースペクトルと混合交叉による正規化
authors: Vladimir Medvedev
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
- math.SP
arxiv_abstract: Motivated by the conformal spectrum of Colbois and El Soufi, we introduce the K\"ahler spectrum of a closed complex manifold endowed with a K\"ahler class. We compute an initial segment of the spectrum for certain product classes. In contrast with the conformal spectrum, the gaps between the $n$-th powers of the normalized K\"ahler eigenvalues, where $n\ge2$ is the complex dimension, admit no positive lower bound uniform over K\"ahler classes, even on a fixed projective manifold of unit volume. We also obtain a restriction on the position in the spectrum of an eigenvalue attained by a smooth maximizing K\"ahler metric. We introduce two analogues of the Friedlander-Nadirashvili invariants. The volume-normalized invariants vanish in the presence of holomorphic maps of intermediate rank to projective space. On Fano manifolds we prove the converse. For degenerating classes along holomorphic fibrations over curves, we obtain an exact limit formula in terms of the conformal spectrum
  of the base. The invariants normalized by a mixed intersection with a fixed K\"ahler class are strictly positive in all complex dimensions. We relate the two families of invariants and compute the first mixed-intersection invariant on Hermitian symmetric spaces of compact type, where the K\"ahler-Einstein ray maximizes the first eigenvalue supremum under any fixed mixed-intersection normalization. We also show that the mixed-intersection invariants are neither universal nor invariant under smooth cobordism, even with the canonical reference ray on Fano manifolds. Finally, we study the infimum and supremum of these invariants as the complex structure varies.
topic: differential-geometry
tags:
- fano-varieties
- kahler-einstein-metrics
- positivity
arxiv_id: 2612.37638v1
arxiv_url: https://arxiv.org/abs/2612.37638
arxiv_submitted: '2026-12-22'
arxiv_updated: '2026-12-22'
summary: ケーラー類を固定してラプラシアンの各固有値の上限をとり、類を動かしたときの挙動を調べる。ファノ多様体では体積正規化した不変量の消滅を、中間次元への正則全射で特徴付ける。
abstract_en: ''
summary_en: Medvedev optimizes each eigenvalue over metrics in a fixed Kähler class and then varies the class. A fibration can drive the volume-normalized supremum to zero. Mixed intersection with a reference class prevents this degeneration and singles out the Kähler–Einstein ray in a symmetric example.
abstract_ja: 積と曲線上のファイブレーションでケーラースペクトルを共形スペクトルと比較する。体積による正規化では消滅する不変量が、固定した類との混合交叉を使うと全ての次数で正になる。
abstract_source_url: https://arxiv.org/abs/2612.37638
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.37638v1](https://arxiv.org/abs/2612.37638)
- **著者:** Vladimir Medvedev
- **初回投稿日:** 2026-12-22
- **最終更新日:** 2026-12-22
- **主分類・副分類:** math.DG（主分類）、math.SP
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

一つのケーラー類の中で計量を動かし、第 $k$ 固有値をどこまで大きくできるかを考える。各 $k$ の上限を並べた列がケーラースペクトルである。

次に類を動かし、正規化した上限の下限をとる。体積で正規化すると、類がケーラー錐の境界へ向かうにつれて値が0に近づくことがある。

ファノ多様体では、この現象が正則写像の存在と同値になる。固定類との混合交叉による正規化を選ぶと、同じ多様体でも正の下界が得られる。

## 背景と問題設定

閉連結ケーラー多様体 $(M,J)$ の複素次元を $n$ とする。ケーラー類 $\Omega$ 内の計量の第 $k$ 固有値の上限を $\lambda\_k^K(\Omega)$、体積を $V\_\Omega$ と書く。$\bar\lambda\_k^K=V\_\Omega^{1/n}\lambda\_k^K$ とし、$I\_k^K=\inf\_\Omega\bar\lambda\_k^K(\Omega)$ とおく。

## 主結果

### 曲線との積（Theorem 1.2）

閉リーマン面 $\Sigma$ と閉連結ケーラー多様体 $N$ の積で、両因子の類の引き戻しの和を $\Omega$ とする。曲線の面積を $A$、共形スペクトルを $\lambda\_k^c(\Sigma)$ とすると

$$
\min\lbrace \lambda\_k^c(\Sigma)/A,\lambda\_1^K(\Omega\_N)\rbrace \le\lambda\_k^K(\Omega)\le\lambda\_k^c(\Sigma)/A .
$$

### ギャップ（Theorem 1.5）

$n\ge2$ で $\mathbb{CP}^1\times\mathbb{CP}^{n-1}$ の体積1の類を動かすと、各 $k\ge0$ に対し $(\bar\lambda\_{k+1}^K)^n-(\bar\lambda\_k^K)^n$ の下限は0である。

### 中間階数の写像（Theorem 1.8）

射影空間への正則写像 $\phi$ の一般階数が $0<r<n$ なら、$\Omega\_\varepsilon=\phi^\ast [\omega\_{\mathrm{FS}}]+\varepsilon\beta$ に対し $\bar\lambda\_k^K(\Omega\_\varepsilon)$ は $\varepsilon^{(n-r)/n}$ と同じオーダーで0に近づく。$\beta$ は固定ケーラー類、$k\ge1$ とする。

### 曲線上の退化（Theorem 1.9）

連結ファイバーをもつ曲線への正則全射沈め込み $\pi:M\to\Sigma$ では、$\varepsilon\downarrow0$ で $\lambda\_k^K(\pi^\ast \Omega\_\Sigma+\varepsilon\beta)\to\lambda\_k^c(\Sigma)/A$ となる。

### 混合交叉による下界（Theorem 1.10）

交叉数を積で表すと $\bar\lambda\_k^K(\Omega)\ge c V\_\Omega^{1/n}/(\Omega\cdot\beta^{n-1})$ である。従って消滅には最高自己交叉が0の非零ネフ類が必要となる。

### ファノの場合（Theorem 1.11）

ファノ多様体では、ある $k\ge1$ で $I\_k^K=0$ となること、全ての $k\ge1$ で消滅すること、上記のネフ類が存在すること、次元が $0$ と $n$ の間にある射影多様体への正則全射が存在することは同値である。

### 別の正規化（Theorem 1.13）

$L\_\beta(\Omega)=(\Omega\cdot\beta^{n-1})/(\beta^n)^{(n-1)/n}$ とおく。$I\_{k,\beta}^K=\inf\_\Omega\lambda\_k^K(\Omega)L\_\beta(\Omega)$ は全ての $k\ge1$ で有限かつ正である。

### コンパクト型エルミート対称空間（Theorem 1.14）

既約因子 $M\_i$ の積で $n\_i=\dim\_{\mathbb C}M\_i$、$\beta=\sum\_i b\_i\pi\_i^\ast c\_1(M\_i)$、$b\_i>0$ とする。このとき

$$
I\_{1,\beta}^K=\frac{4\pi}{n}(\beta^n)^{1/n}\min\_i\frac{n\_i}{b\_i}.
$$

一方、同じ汎関数の最大値を与える類はケーラー・アインシュタイン半直線 $\mathbb R\_{>0}c\_1(M)$ 上に限る。

### コボルディズムとの関係（Theorem 1.17）

奇数 $n\ge3$、$n+1\ge2k$ では $(\mathbb{CP}^1)^n$ と $\mathbb{CP}^n$ はともに向き付きコボルディズムで零だが、$\beta=c\_1$ とした第 $k$ 不変量は前者で真に小さい。

## 証明の見取り図

積の計量で曲線方向とファイバー方向の固有値を比較し、曲線上の退化では底の共形スペクトルとの極限公式を得る。体積が境界上で消えても非零ネフ類と $\beta^{n-1}$ の交叉は正に残ることが、二つの正規化の違いを説明する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.37638)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.37638v1) — §1, pp. 1–9
- **Introduction中で言及された主要結果:** Theorems 1.2, 1.5, 1.8–1.11, 1.13, 1.14, 1.17
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.37638v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
