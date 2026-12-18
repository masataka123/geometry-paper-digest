---
layout: paper
title: Rigidity of Volume Noncollapsed Gradient Steady Sasaki--Ricci Solitons
title_ja: 体積非崩壊な勾配型定常Sasaki–Ricciソリトンの剛性
authors: Shu-Cheng Chang, Hongbing Qiu, Jingzhi Tie, Jiuru Zhou
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: We study complete gradient steady Sasaki--Ricci solitons with nonnegative transverse holomorphic bisectional curvature. We first prove a transverse Ricci monotonicity identity. In the case of positive transverse Ricci curvature, it implies that every forward gradient trajectory has finite length and converges to a point of an equilibrium leaf. Integrating the flat transverse Ricci kernel, we show that the lifted Reeb flow on the universal cover is a free proper $\mathbb{R}$-action whose quotient is a complete simply connected steady K\"{a}hler--Ricci soliton. We next extend the rigidity argument of Deng and Zhu for steady K\"{a}hler--Ricci solitons to compact abelian groups of holomorphic isometries preserving the potential, with noncollapsing imposed on saturated metric balls. A lattice quotient and a volume identity transfer the Sasakian hypothesis to this setting. Consequently, every volume $\kappa$-noncollapsed soliton in this class is transversely flat, for every type
  of Reeb foliation, and its universal cover is the Heisenberg group.
topic: differential-geometry
tags:
- kahler-ricci-flow-solitons
- curvature
- foliations
- symplectic-contact-geometry
arxiv_id: 2612.27950v1
arxiv_url: https://arxiv.org/abs/2612.27950
arxiv_submitted: '2026-12-17'
arxiv_updated: '2026-12-17'
summary: Reeb軌道に沿って飽和させた管の体積から、完備な定常Sasaki–Ricciソリトンの横断的平坦性を導く。横断的正則双断面曲率が非負ならば、葉空間の滑らかさを仮定せず普遍被覆を決定できる。
abstract_en: ''
summary_en: An irregular Reeb flow makes it difficult to apply rigidity results on a smooth quotient. The authors measure tubes around orbit closures and transfer their volume bounds to a Kähler problem with symmetry. This yields a description of the universal cover and of the lifted potential.
abstract_ja: 曲率尺度での体積下界をReeb葉層の横断方向に課す。普遍被覆上でのReeb作用の固有性と、コンパクト可換群の軌道に沿って拡張したKähler幾何の剛性定理により、標準Heisenberg群の商という記述が得られる。
abstract_source_url: https://arxiv.org/abs/2612.27950
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.27950v1](https://arxiv.org/abs/2612.27950)
- **著者:** Shu-Cheng Chang, Hongbing Qiu, Jingzhi Tie, Jiuru Zhou
- **初回投稿日:** 2026-12-17
- **最終更新日:** 2026-12-17
- **主分類・副分類:** math.DG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

Reeb軌道が閉じていれば、Sasaki多様体の横断幾何を葉空間で調べられる。軌道が高次元トーラスに稠密になる場合には、同じ方法で滑らかな商を使えるとは限らない。

著者らは軌道の閉包を中心に管を取り、その体積に下界を課す。曲率を制御できる尺度で横断方向の次元に応じた体積が確保されれば、横断曲率は消える。

消えるのは横断的な曲率である。多様体自身の普遍被覆には標準Heisenberg群のSasaki構造が現れる。

## 背景と問題設定

$M^{2n+1}$ 上の完備な勾配型定常Sasaki–Ricciソリトンで横断的正則双断面曲率 $B^T\geq0$ とする。トーラス型では $T(x,r)$ をReeb軌道閉包の半径 $r$ の近傍とし、その体積を $\mu$ で測る。固有作用の場合は葉空間の球の逆像を取り、球の体積を使う。体積非崩壊とは、ある $\kappa>0$ に対し

$$
|\mathrm{Rm}^T|\leq r^{-2}\ \text{on }T(x,r)
\quad\Longrightarrow\quad \mu(T(x,r))\geq\kappa r^{2n}
$$

が全点、全尺度で成り立つことである。

## 主結果

### 普遍被覆の葉空間（Theorem 1.1）

持ち上げたReeb流は自由かつ固有な実数群作用で、商は完備単連結Kähler多様体となる。横断Ricci曲率が正なら、勾配流の前向き軌道は臨界点に収束し、長さは始点での横断勾配の大きさを最小横断Ricci固有値で割った値以下となる。

### 正則または固有な場合（Theorem 1.2）

非コンパクトで体積非崩壊なら、葉空間は平坦な $\mathbb C^n$ である。葉が直線なら $M$ はHeisenberg群 $H\_n$、長さ $L$ の円ならReeb流の時間 $L$ の写像が生成する群による商となる。

### 準正則な場合（Theorem 1.3）

非コンパクトで体積非崩壊なら、最小共通周期 $L$ と位数 $m$ の $A\_0\in U(n)$ に対し、$M$ は $H\_n$ を $(u,z)\mapsto(u+L/m,A\_0z)$ の生成する群で割ったものとなる。

### Kähler側の剛性（Theorem 1.4）

複素次元 $m$ の完備な勾配型定常Kähler–Ricciソリトンで正則双断面曲率が非負とする。ポテンシャルを保つ正則等長変換のコンパクト可換群 $G$ に対し、$|\mathrm{Rm}|\leq r^{-2}$ を満たす全ての球で $\operatorname{vol}(G\cdot B(z,r))\geq\kappa r^{2m}$ なら平坦である。

### 一般のReeb流（Theorem 1.5）

体積非崩壊ならば $\mathrm{Rm}^T=0$ かつ $\operatorname{Hess}^T f=0$ であり、普遍被覆は $H\_n$ となる。

### 商の記述（Theorem 1.6）

同じ仮定で $M\simeq H\_n/\Lambda$ となる。$\Lambda$ は自由に作用するSasaki自己同型の離散群で、持ち上げたポテンシャルは $\Lambda$ 不変な $\operatorname{Re}\langle a,z\rangle+b$ である。

## 証明の見取り図

横断Ricciテンソルの核を普遍被覆で積分し、Reeb作用の固有性を得る。被覆上で管の体積を格子の余体積比と群作用で飽和した球の体積の積に書き直す。こうして非崩壊条件をTheorem 1.4に移す。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.27950)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.27950v1) — §1, pp. 1–13
- **Introduction中で言及された主要結果:** Theorems 1.1–1.6、Corollary 1.1
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.27950v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
