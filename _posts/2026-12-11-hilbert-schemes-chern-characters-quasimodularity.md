---
layout: paper
title: Hilbert schemes, Chern characters of tangent bundles, and quasimodular forms
title_ja: 点のHilbertスキームの接束のChern指標と準モジュラー形式
authors: Zhi-Lan Wang, Jian Zhou
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: We study partition functions involving intersection numbers of a multiplicative class $\Theta$ and Chern characters of the tautological bundles and the tangent bundle on Hilbert schemes of points on surfaces. On $\mathbb{C}^2$, the complete partition function and its even and odd specializations determine one another by explicit invertible changes of variables involving Bernoulli and Genocchi numbers. For $\Theta=1$, the free energy of the odd partition function is an explicit quadratic form. For $\Theta=c$ or $c_x$, we propose a generalization of Okounkov's conjecture, predicting that correlators involving both tautological and tangent Chern characters are multiple $q$-zeta values. We prove this conjecture for surfaces with numerically trivial canonical divisor and thereby prove Qin's conjecture. For arbitrary surfaces, we prove that the connected correlators are quasimodular when exactly one or two of the tangent Chern characters are odd, while they vanish when three or
  more are odd.
topic: algebraic-geometry
tags:
- chern-classes
- moduli
- algebraic-cycles-enumerative
arxiv_id: 2612.16413v1
arxiv_url: https://arxiv.org/abs/2612.16413
arxiv_submitted: '2026-12-10'
arxiv_updated: '2026-12-10'
summary: 滑らかな射影曲面上の点のHilbertスキームについて、接束とトートロジカル束の交点数を点数ごとに集計する。標準因子が数値的に自明なら、全Chern類で重み付けした相関関数は準モジュラー形式となる。
abstract_en: ''
summary_en: An intersection calculation on the Hilbert schemes of a surface can be packaged into a series in the length of the subscheme. Wang and Zhou determine how the underlying surface enters this series when tangent-bundle insertions are allowed. In the numerically trivial canonical case the coefficients in the insertion variables belong to the ring of quasimodular forms.
abstract_ja: 曲面から作った生成関数がどの交点数に依存するかを決定する。接束の奇数次のChern指標だけを残すと自由エネルギーは高々二次となり、乗法的特性類が自明な場合にはその係数を二つの指標の積分で表せる。
abstract_source_url: https://arxiv.org/abs/2612.16413
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.16413v1](https://arxiv.org/abs/2612.16413)
- **著者:** Zhi-Lan Wang, Jian Zhou
- **初回投稿日:** 2026-12-10
- **最終更新日:** 2026-12-10
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

滑らかな射影曲面 $S$ の点のHilbertスキーム $S^{[n]}$ には、曲面上の直線束から得られるトートロジカル束と、空間自体の接束がある。著者は両方のChern指標を挿入した交点数を扱う。

点の個数を $q$ の次数とし、各指標に対応する変数を導入すると、一つの分配関数が異なる次元の積分を記録する。その対数である自由エネルギーを見ると、曲面への依存と挿入回数への制限が現れる。

準モジュラー性には仮定がある。標準因子が数値的に自明な場合にはQinの予想を含む定理が得られるが、一般の場合に提案する多重 $q$ ゼータ値による記述は予想である。

## 主結果

### 同変分配関数の変数変換（Theorem 1.1）

$\mathbb C^2$ 上では、接束の偶数次または奇数次の指標に制限した分配関数から、明示的な変数変換により完全な分配関数を再構成できる。変換にはBernoulli数とGenocchi数が現れる。

### 曲面への依存（Theorem 1.2）

自由エネルギーは $c\_1(TS)^2,c\_2(TS),c\_1(TS)c\_1(L\_i),c\_1(L\_i)c\_1(L\_j)$ の交点数の線形結合である。各係数は曲面によらない形式的冪級数である。

### 奇数次の指標（Theorem 1.3）

任意の乗法的特性類を用いても、接束の奇数次の指標だけを挿入した自由エネルギーは、その挿入変数に関して高々二次となる。

### 純粋な接束の交点数（Theorem 1.4）

乗法的特性類が $1$ のとき、上の特殊化は
$$
Z\_{q,1}(x\_1,0,x\_3,0,\ldots)=\exp\left(\frac12\sum\_{i,j\ge1} A\_{i,j}x\_{2i-1}x\_{2j-1}q^{i+j-1}\right).
$$
ここで $A\_{i,j}$ は $S^{[i+j-1]}$ 上で接束の $\operatorname{ch}\_{2i-1}$ と $\operatorname{ch}\_{2j-1}$ を掛けて積分した数であり、$c\_1(TS)^2$ の普遍定数倍である。

### 同変準モジュラー性（Theorem 1.5）

$\mathbb C^2$ 上では二つのトーラス重みの和が零のとき、Chern多項式で重み付けした自由エネルギーの各係数は、同変パラメータの因子を除いて準モジュラー形式となる。

### 曲面上の準モジュラー性（Theorem 1.6）

$K\_S$ が数値的に自明なら、全Chern類に対する自由エネルギーの各係数は準モジュラー形式である。トートロジカル束の指標次数を $n\_{i,j}$、接束の偶数の指標次数を $2m\_j$ とすると、対応する正規化相関関数の重さは $\sum\_{i,j}(n\_{i,j}+2)+\sum\_j(2m\_j+2)$ 以下となる。

### 一般の同変重み（Theorem 1.7）

二つの重みの和が零と限らない場合にも、連結相関関数はChern多項式の変数に関する次数上界をもち、その上界と一つ下の次数の係数は準モジュラー形式である。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.16413)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.16413v1) — §1, 特に pp. 6–10
- **Introduction中で言及された主要結果:** Theorems 1.1–1.7
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.16413v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
