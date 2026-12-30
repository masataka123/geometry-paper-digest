---
layout: paper
title: Boundedness of Fano fibration germs
title_ja: Fanoファイブレーションの芽の有界性
authors: Zhixiu Fan, Linsheng Wang
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: Fix an integer $n>0$, a real number $\epsilon>0$ and a finite set $I\subseteq [0,1]\cap \mathbb{Q}$. We prove that the set of $n$-dimensional K-semistable polarized log Fano fibration germs $(X,\Delta;\xi)\to Z \ni o$ satisfying $\mathrm{Coeff}(\Delta)\subset I$ and $\mathbf{W}(X,\Delta) \ge \epsilon$ is bounded. We also prove that for any $\eta>0$, the set of $n$-dimensional log Fano fibration germs $(X,\Delta)\to Z\ni o$ such that every nonzero coefficient of $\Delta$ is at least $\eta$ and $\mathbf{W}(X,\Delta) \ge \epsilon$ is log bounded up to special degeneration.
topic: algebraic-geometry
tags:
- fano-varieties
- k-stability
- moduli
- minimal-model-program
arxiv_id: 2612.45932v1
arxiv_url: https://arxiv.org/abs/2612.45932
arxiv_submitted: '2026-12-29'
arxiv_updated: '2026-12-29'
summary: Fano多様体とFano錐特異点の有界性を相対的な設定で結ぶ。次元と境界係数の有限集合を固定すると、重み付き体積が正の下界をもつK半安定な偏極対数Fanoファイブレーションの芽は有界となる。
abstract_en: ''
summary_en: Fan and Wang pass from a fibration germ to its relative cone. Volume estimates let them choose a polarization on the cone to which local boundedness applies. Without semistability, they instead control a family of special degenerations.
abstract_ja: 相対錐の局所体積と重み付き体積を比較し、偏極した芽の有界性を示す。K半安定性を外して境界の非零係数に正の下界だけを課す場合には、特殊退化を許して対数有界性を得る。
abstract_source_url: https://arxiv.org/abs/2612.45932
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.45932v1](https://arxiv.org/abs/2612.45932)
- **著者:** Zhixiu Fan, Linsheng Wang
- **初回投稿日:** 2026-12-29
- **最終更新日:** 2026-12-29
- **主分類・副分類:** math.AG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

大域的なFano多様体では反標準体積、錐特異点では局所体積の下界がK半安定な対象の有界性に関わる。両者の中間にあるファイブレーションの芽では重み付き体積がこの役割を果たす。

著者らは相対錐を構成し、芽の体積の下界から錐の局所体積の下界を取り出す。偏極まで制御するには、さらに錐のReebベクトルを選ぶ必要がある。

半安定性を仮定しない場合にも、各対象を特殊退化させた先を一つの対数有界な族から選べる。

## 背景と問題設定

標数零の代数閉体上で $f\colon(X,\Delta;\xi)\to Z\ni o$ を考える。Sun–Zhangの重み付き体積に対する比
$$
\Theta(X,\Delta;\xi)=\frac{\mathbf W(X,\Delta)}{\mathbf W\_{X,\Delta}(\mathrm{wt}\_\xi)}
$$
が $1$ であることはK半安定性と同値である。

## 主結果

### 偏極した芽（Theorem 1.1）

$n$ 次元のK半安定な偏極対数Fanoファイブレーションの芽は、固定した有限集合 $I\subset[0,1]\cap\mathbb Q$ と $\epsilon>0$ に対し
$$
\operatorname{Coeff}(\Delta)\subseteq I,\qquad \mathbf W(X,\Delta)\ge\epsilon
$$
の下で有界となる。安定退化定理と合わせると、次元と $I$ を固定した芽の重み付き体積は零から離れて離散的になる（Corollary 1.2）。

### 特殊退化（Theorem 1.3）

次元と体積の下界を保ち、各非零係数が固定した $\eta>0$ 以上とする。K半安定性を課さずに特殊退化を許した対数有界性が成立する。元の芽そのものの有界性とは区別が必要である。

### 体積比較（Theorem 1.4）

$l\_0\Delta$ が整となる正整数 $l\_0$ をとり、$-l\_0(K\_X+\Delta)$ の相対錐を $p\in(C,\Delta\_C)$ とする。任意の $H\sim\_{\mathbb Q,Z}-(K\_X+\Delta)$ に対し
$$
l\_0\widehat{\mathrm{vol}}(p,C,\Delta\_C)\ge\mathbf W(X,\Delta)\ge\widehat{\mathrm{Vol}}\_{X,\Delta}(H).
$$

### 極小モデルプログラムへの応用（Corollary 1.5）

射影的な $\mathbb Q$ 分解的klt対で $K\_X+\Delta$ または $\Delta$ が巨大なら、そこから始まる任意の極小モデルプログラムの端射線収縮で現れる芽の重み付き体積は、出発した対だけで決まる有限集合に属する。

## 証明の見取り図

偏極と錐の自然な乗法群作用のベクトルを組み合わせ、正規化体積を上から抑える。体積比較と合わせて錐の体積比に下界を与え、錐の有界性を商に移す。係数を切り上げる場合には相対的豊富性が失われ得るため、巨大性を確保して豊富モデルに移り、そこから特殊退化を引き戻す。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.45932)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.45932v1) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.3, 1.4, Corollaries 1.2, 1.5
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.45932v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
