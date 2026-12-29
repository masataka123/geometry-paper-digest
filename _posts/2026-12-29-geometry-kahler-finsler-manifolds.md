---
layout: paper
title: Geometry of Kähler--Finsler Manifolds
title_ja: Kähler–Finsler 多様体の幾何と曲率の比較
authors: Jinling Li, Chunhui Qiu
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: In this paper, we prove that every smooth strongly pseudoconvex K\"ahler--Finsler metric is a K\"ahler--Berwald metric. We also obtain that a strongly pseudoconvex K\"ahler--Berwald metric with constant nonzero holomorphic sectional curvature is Hermitian. Moreover, we classify complete simply connected K\"ahler--Finsler manifolds with constant holomorphic sectional curvature. Furthermore, for a smooth strongly pseudoconvex K\"ahler--Berwald metric $F$, we construct a compatible K\"ahler metric $h$ whose Chern connection agrees with the complex Rund connection of $F$. We compare the Kobayashi curvatures and holomorphic sectional curvatures of $F$ and $h$. If the Kobayashi curvature of $F$ is strictly positive or strictly negative at one point, then $F$ is Hermitian on the connected component containing that point. We also prove that a compact connected K\"ahler--Finsler manifold of complex dimension at least two with positive orthogonal Kobayashi curvature is biholomorphic
  to complex projective space. By comparing holomorphic sectional curvatures, we show that a compact connected K\"ahler--Finsler manifold with positive holomorphic sectional curvature is projective and rationally connected. Finally, for a compact connected K\"ahler--Finsler manifold $(M,F)$ with nonnegative Kobayashi curvature, we describe its universal cover $(\widetilde M,\widetilde F)$. We use holonomy invariants to classify the K\"ahler--Berwald metrics on $\widetilde M$ that are compatible with the lifted K\"ahler metric $\widetilde h$.
topic: differential-geometry
tags:
- curvature
- positivity
- uniformization
arxiv_id: 2612.42179v1
arxiv_url: https://arxiv.org/abs/2612.42179
arxiv_submitted: '2026-12-25'
arxiv_updated: '2026-12-25'
summary: 強擬凸な Kähler–Finsler 計量に対し、同じ接続をもつ Kähler 計量を構成して曲率を比較する。正則断面曲率が正のコンパクト連結多様体の射影性と有理連結性、定曲率の場合の分類などを導く。
abstract_en: ''
summary_en: Li and Qiu construct a Kähler metric that shares its connection with a strongly pseudoconvex Kähler–Finsler metric. They compare two notions of curvature using this connection. One application gives rational connectedness under positive holomorphic sectional curvature, while a different sign condition forces the Finsler metric itself to be Hermitian.
abstract_ja: 滑らかな強擬凸 Kähler–Finsler 計量が Berwald 性をもつことを出発点として、接方向によって変化する計量と通常の Kähler 計量を共通の平行移動で結び付ける。小林曲率に厳密な符号を課した場合の剛性を示し、非負の場合には普遍被覆上の計量をホロノミー不変量で記述する。
abstract_source_url: https://arxiv.org/abs/2612.42179
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.42179v1](https://arxiv.org/abs/2612.42179)
- **著者:** Jinling Li, Chunhui Qiu
- **初回投稿日:** 2026-12-25
- **最終更新日:** 2026-12-25
- **主分類・副分類:** math.DG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

複素 Finsler 計量 $F$ は、各接空間で $F^2$ が Hermite 二次形式であるとは限らない。そこで著者らは、曲率を比較できる通常の Kähler 計量 $h$ を探す。

鍵は二つの計量が同じ接続をもつことである。このとき平行移動は $F$ と $h$ の双方を保つ。小林曲率と正則断面曲率では、比較によって移せる情報が異なる。

例えば正則断面曲率の正値性からはコンパクトな場合に射影性と有理連結性が従う。小林曲率に一点ですべての方向対について厳密な符号を仮定すると、計量自体が Hermite 計量となる。

## 背景と問題設定

以下では滑らかな強擬凸計量を考える。$p\in M$、$0\ne v\in T\_p^{1,0}M$ に対し $F^2$ のファイバー方向の Levi 形式を $g\_{p,v}$ とする。これが $v$ に依存するため、曲率の比較では方向を一つ固定する場合と、同じ方向を二度代入する場合とを分ける。

## 主結果

### Berwald 性（Theorem 1.1）

すべての Kähler–Finsler 計量は Kähler–Berwald 計量である。著者らは Ge–Zhou も独立にこの結果を得たと記す。

### 両立する計量（Theorem 1.2）

Kähler–Berwald 計量の複素 Rund 接続を Chern 接続とする Kähler 計量 $h$ が存在する。標準的な選択は、$F$ から定まる射影接空間上の確率測度を用いた平均

$$
h\_p^{\mathrm{can}}(u,w)=\int\_{\mathbb P(T\_p^{1,0}M)}g\_{p,v}(u,w)\thinspace d\mu\_{F,p}([v])
$$

である。

### 小林曲率の値域（Theorem 1.3）

複素 Berwald 計量と両立する Hermite 計量をとる。非零方向 $\xi$ を固定すると、$v\ne 0$ を動かした $\Phi\_F(v;\xi)$ と $\Phi\_h(v;\xi)$ の値域はともに曲率作用素 $R\_\xi$ の最小固有値から最大固有値までの閉区間となる。

### 双断面曲率の符号（Theorem 1.4）

Kähler の場合、各点ですべての非零方向対について $\Phi\_F>0$ であることと $h$ の正則双断面曲率 $B\_h>0$ は同値である。非負、負、非正についても同様である。

### 一点での剛性（Theorem 1.5）

連結な場合、一点で全方向対について $\Phi\_F$ が正または負なら $F$ は Kähler 計量から定まる。コンパクトで全点で正ならば $M$ は複素射影空間と双正則である。

### 直交方向の剛性（Theorem 1.6）

連結で複素次元二以上とする。一点で $h$ に直交する全方向対に厳密な正または負の符号を課すと、全体で $F^2=ch$ となる（$c>0$）。直交性を $g\_{p,v}$ で定めても同値である。

### 零でない定曲率（Theorem 1.7）

正則断面曲率 $K\_F$ が定数 $\kappa\ne0$ ならば、同じ正則断面曲率をもつ Kähler 計量から $F$ が定まる。

### 正則断面曲率の比較（Theorem 1.8）

各点で $K\_F$ の正、非負、負、非正の各条件は $K\_h$ に引き継がれる。$F^2$ のファイバー方向の実 Hessian が零ベクトルの外で半正定値なら逆も成り立つ。

### 完備単連結な場合（Theorem 1.9）

$K\_F\equiv\kappa$ とする。$\kappa>0$ なら複素射影空間、$\kappa<0$ なら単位球の対応する定曲率計量に正則等長となる。$\kappa=0$ では $\mathbb C^n$ 上の強擬凸複素 Minkowski 計量を得る。

### 正曲率の応用（Theorem 1.10）

コンパクト連結で $K\_F>0$ ならば $M$ は射影的かつ有理連結となる。

### 標準束の正値性（Theorem 1.11）

コンパクトで $K\_F\le 0$ ならば $K\_M$ はネフであり、$K\_F<0$ ならば豊富である。

### 普遍被覆上の記述（Theorem 1.12）

コンパクト連結で小林曲率が非負の場合、両立する計量の普遍被覆は平坦因子、射影空間、階数二以上の既約コンパクト Hermite 対称空間の積となる。積計量の長さの二乗を $s\_y(v)$、各因子の規格化したホロノミー不変量を $\Pi\_y(v)$ とすると、両立する計量は $v\ne 0$ で

$$
F\_\varphi^2(y,v)=s\_y(v)\varphi(\Pi\_y(v))
$$

と一意に書ける。正の滑らかな関数 $\varphi$ には垂直 Levi 形式の正定値性が必要である。

## 証明の見取り図

射影接空間での平均が平行移動により保存されることから共通の接続を得る。正則断面曲率の比較には Kähler 曲率の対称性を使う。小林曲率が非負ならば両立する計量に Mok の分解定理を適用し、各因子で平行移動が保つ量を使って計量の自由度を記述する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.42179)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.42179v1) — §1, pp. 1–7
- **Introduction中で言及された主要結果:** Theorems 1.1–1.12
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.42179v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
