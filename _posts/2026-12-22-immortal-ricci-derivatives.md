---
layout: paper
title: Higher-order Ricci estimates along immortal Kähler-Ricci flows
title_ja: 長時間存在するKähler–Ricci流の高階Ricci曲率評価
authors: Wenrui Kong
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
- math.AP
arxiv_abstract: We study higher-order curvature estimates along normalized K\"ahler--Ricci flows on compact K\"ahler manifolds with semiample canonical bundle and intermediate Kodaira dimension. We prove that away from singular fibers, the Ricci curvature is uniformly bounded in $C^1$, its rough Laplacian in $C^0$, and the scalar curvature in $C^2$. We identify a geometric obstruction whose nonvanishing forces the local $C^{1, \alpha}$-norm of the Ricci curvature to blow up at rate $e^{\alpha t/2}$, and construct an example attaining this rate. Uniform $C^k$ bounds for every $k$ hold for the Ricci curvature in the isotrivial case, and for the full Riemann curvature in the torus-fibered case.
topic: differential-geometry
tags:
- kahler-ricci-flow-solitons
- curvature
- calabi-yau-geometry
arxiv_id: 2603.24380v2
arxiv_url: https://arxiv.org/abs/2603.24380
arxiv_submitted: '2026-03-25'
arxiv_updated: '2026-12-19'
summary: 飯高ファイブレーションに沿って崩壊するKähler–Ricci流で、特異ファイバーを除いてRicci曲率の一階微分が一様有界となる。一方、ファイバーの複素構造の変動によっては一階微分のHölder評価が破れる。
abstract_en: ''
summary_en: Kong bounds the first derivative of Ricci curvature on compact sets over the regular part of the Iitaka fibration. Two contractions of second derivatives remain bounded along the normalized flow. A family of K3 surfaces illustrates how variation of complex structure prevents a uniform Hölder estimate for the first derivative.
abstract_ja: 標準束が半豊富で小平次元が中間にあるコンパクトKähler多様体を考える。Kongは流の計量でRicci曲率の一階共変微分と粗Laplacian、スカラー曲率のHessianを評価する。小平–Spencer類の調和代表が平行でない場合にはRicci曲率の局所的なHölderノルムの増大率も決定する。
abstract_source_url: https://arxiv.org/abs/2603.24380
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2603.24380v2](https://arxiv.org/abs/2603.24380)
- **著者:** Wenrui Kong
- **初回投稿日:** 2026-03-25
- **最終更新日:** 2026-12-19
- **主分類・副分類:** math.DG（主分類）、math.AP
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

正規化Kähler–Ricci流のもとでファイバー方向の距離が縮むとき、曲率の微分を流自身の計量で測ることが問題になる。Ricci曲率については特異ファイバーを離れた一様評価が知られていた。

本論文は一階共変微分まで一様に抑え、二階微分については縮約の仕方を指定して評価する。

一階微分にわずかでもHölder連続性の一様評価を加えられるとは限らない。著者はこの障害を正則ファイバーの変形から読み取り、実際に障害が現れるK3曲面の族を構成する。

## 背景と問題設定

$(X,\omega\_0)$ はコンパクトKähler多様体で $K\_X$ は半豊富、$0<m=\operatorname{kod}(X)<\dim X$ とする。飯高ファイブレーション $f\colon X\to B$ の底の特異点と臨界値の合併の逆像を $S$ とし、$K\Subset X\setminus S$ を固定する。扱う方程式は

$$
\partial\_t\omega^\bullet(t)=-\operatorname{Ric}(\omega^\bullet(t))-\omega^\bullet(t),\qquad \omega^\bullet(0)=\omega\_0
$$

である。以下、共変微分とノルムは時刻 $t$ の計量を用い、$R$ はスカラー曲率とする。

## 主結果

### Ricci曲率の一次評価（Theorem 1.1）

$K\times[0,\infty)$ 上で $|\nabla^\bullet\operatorname{Ric}|\leq C\_K$ が成り立つ。特異ファイバーを含む全空間での零次評価はQuestion 1.8として残る。

### スカラー曲率の二次評価（Theorem 1.2）

同じ領域で $|(\nabla^\bullet)^2 R|\leq C\_K$ となる。この次数が最適かはQuestion 1.7で問われる。

### 粗Laplacian（Theorem 1.3）

Ricciテンソルについても $|\Delta\_{\omega^\bullet(t)}\operatorname{Ric}|\leq C\_K$ となる。ここで縮約するのは二つの微分方向である。

### 局所接続による一次評価（Theorem 1.4）

局所自明化 $B\times Y$ で、底の点 $z$ ごとに積計量 $g\_z(t)=g\_{\mathbb C^m}+e^{-t}g\_{Y,z}$ を使う。$g\_{Y,z}$ はファイバーのRicci平坦計量である。各点でその底座標に対応する積接続を用いた微分 $D$ に対し $|D\operatorname{Ric}|\leq C$ が局所的に一様に成り立つ。

### 二階微分と時間微分（Theorem 1.5）

同じ局所接続で $|D^2\operatorname{Ric}|+|\partial\_t\operatorname{Ric}|\leq C$ が成り立つ。流のLevi-Civita接続に戻す際にファイバーの変動が効く。

### Hölder評価の障害（Theorem 1.6）

正則ファイバー $X\_{z\_0}$ 上で底の座標方向に対応する小平–Spencer類の調和代表 $A\_\mu$ が、ある $x\_0$ で $\nabla^{g\_F|\_{X\_{z\_0}}}A\_\mu(x\_0)\ne0$ を満たすとする。ある近傍 $U\Subset X\setminus S$ が存在し、各 $0<\alpha<1$ に対して

$$
e^{-\alpha t/2}\Vert \operatorname{Ric}(\omega^\bullet(t))\Vert \_{C^{1,\alpha}(U,g^\bullet(t))}=\Theta(1)
$$

となる。すなわち正の定数で上下から抑えられる。正則ファイバーがすべて双正則ならRicci曲率の全階の評価が得られ、トーラスまたはその有限商の場合は全曲率にも評価が及ぶ。

## 証明の見取り図

Hein–Lee–Tosattiの漸近展開から出発し、放物型Monge–Ampère方程式の時間微分にファイバーごとの射影を適用する。接続の差を底とファイバーの成分に分け、トレースとRicci曲率の発展方程式で二種類の縮約を制御する。放物型の拡大で一階微分を追うと、調和代表が平行でないことが増大率に反映される。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2603.24380)
- **Introduction:** [PDF](https://arxiv.org/pdf/2603.24380v2) — §1, pp. 1–6
- **Introduction中で言及された主要結果:** Theorems 1.1–1.6, Questions 1.7, 1.8
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2603.24380v2
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
