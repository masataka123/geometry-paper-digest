---
layout: paper
title: 'K-energy for the coupled constant scalar curvature Kähler equation, II: Coercivity and uniform K-stability'
title_ja: 連立定スカラー曲率Kähler計量の存在と一様K安定性
authors: Akito Futaki, Jianwei Shi
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: Let $(X,(\omega_i)_{i=0}^m)$ be a compact K\"{a}hler manifold with a tuple of K\"{a}hler metrics. This paper shows that if there exists a tuple of coupled cscK metrics in $([\omega_i])_{i=0}^m$ as defined by Datar and Pingali, then all finite energy minimizers of the extended coupled K-energy are smooth coupled cscK tuples. A direct application shows that the existence of a tuple of smooth coupled cscK metrics implies the coupled J-properness (coercivity) of the coupled K-energy and coupled $\operatorname{Aut}_0(X)_r$-uniform K-stability.
topic: differential-geometry
tags:
- csck-extremal-kahler-metrics
- k-stability
- pluripotential-theory
arxiv_id: 2612.17127v1
arxiv_url: https://arxiv.org/abs/2612.17127
arxiv_submitted: '2026-12-10'
arxiv_updated: '2026-12-10'
summary: 複数のKähler類に対して連立定スカラー曲率方程式が解けるとき、拡張したKエネルギーの有限エネルギー最小点はすべて滑らかになる。共通の自己同型で規格化した強圧性から、連立系の一様K安定性を導く。
abstract_en: ''
summary_en: For a tuple of Kähler classes, the same automorphism must act on all components. Futaki and Shi identify the finite-energy minimizers with the orbit of a smooth solution whenever such a solution exists. The lower bound for the energy along degenerations then controls a sum of norms with a common twist.
abstract_ja: 各計量の体積をそろえ、一つ目の計量のスカラー曲率をほかの計量と結びつける方程式を扱う。滑らかな解が一組あれば、弱い最小点もその組を一つの自己同型で引き戻して得られる。これにより計量の存在から同変な退化に対する数値的不等式が従う。
abstract_source_url: https://arxiv.org/abs/2612.17127
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.17127v1](https://arxiv.org/abs/2612.17127)
- **著者:** Akito Futaki, Jianwei Shi
- **初回投稿日:** 2026-12-10
- **最終更新日:** 2026-12-10
- **主分類・副分類:** math.DG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

コンパクト複素多様体 $X$ 上のKähler類 $\alpha\_0,\ldots,\alpha\_m$ を固定する。各類から計量を一つずつ選ぶとき、スカラー曲率の条件と体積形式の条件を同時に満たせるかを考える。

一つの類の場合には、定スカラー曲率計量の存在と、自己同型の作用を考慮したMabuchiのKエネルギーの強圧性との関係が知られている。連立系では各成分を独立に動かすと体積形式の一致が失われる。

著者らは全成分に共通の自己同型を用いて最小点を記述する。さらに自己同型群の簡約部分に関する評価を用い、テスト配置の組に対する一様な下界を得る。

## 背景と問題設定

$n=\dim X$、$\omega\_i\in\alpha\_i$、$V\_i=\alpha\_i^n$ とする。Datar–Pingaliの連立系は、位相的定数 $\widehat S$ に対して
$$
\frac{\omega\_0^n}{V\_0}=\cdots=\frac{\omega\_m^n}{V\_m},\qquad
S\_{\omega\_0}=\operatorname{tr}\_{\omega\_0}\left(\sum\_{i=0}^m\omega\_i\right)+\widehat S
$$
と書ける。以下ではこの系の滑らかな解が存在すると仮定する。

## 主結果

### Kエネルギーの強圧性（Theorem 1）

ある $C,D>0$ が存在し、任意の滑らかなKählerポテンシャルの組 $\vec u$ に対して
$$
M\_{\mathrm{ccscK}}(\vec u)\ge C\inf\_{g\in\operatorname{Aut}\_0(X)}\sum\_{i=0}^m J\_{\omega\_i}(g\cdot u\_i)-D
$$
が成り立つ。下限は和をとった後に一度だけとる。

### 有限エネルギー最小点の正則性（Theorem 2）

拡張した汎関数を最小にする $\vec v\in\prod\_i\mathcal E^1(X,\omega\_i)$ は滑らかである。解の組を $(\omega\_i)$ とすると、ある $g\in\operatorname{Aut}\_0(X)$ に対し、すべての $i$ で $\omega\_i+dd^cv\_i=g^\ast \omega\_i$ となる。

### 簡約自己同型群に関する評価（Theorem 4）

$G=\operatorname{Aut}\_0(X)\_r$ は、解を保つ部分群の単位成分 $K$ の複素化である。$K$ 不変で各エネルギーを零に規格化したポテンシャルの組については、Theorem 1の下限を $G$ の中心の単位成分に制限した評価が成り立つ。

### 連立系の一様K安定性（Theorem 5）

滑らかで支配的かつ相対的Kählerな $G$ 同変テスト配置の組に対して、連立Donaldson–Futaki不変量は
$$
\mathrm{DF}\_c((\mathcal X\_i,\mathcal A\_i)\_{i=0}^m)
\ge C\inf\_{\xi\in N\_{\mathbb Q}}\sum\_{i=0}^m J\_i(\mathcal X\_{i,\xi},\mathcal A\_{i,\xi})
$$
を満たす。ここで $\xi$ は各テスト配置を同時にひねる有理余指標である。

## 証明の見取り図

第零成分を固定すると、ほかの成分の最小化から規格化した体積形式を一致させる複素Monge–Ampère方程式が現れる。有限エネルギー空間上の凸性と連続法を用いて最小点の正則性を示し、Proposition 3のLie代数の分解と合わせてDarvas–Rubinsteinの強圧性原理を適用する。最後に簡約群に対する評価の両辺の漸近傾きをとる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.17127)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.17127v1) — §1, pp. 2–4, 式 (1), (2)
- **Introduction中で言及された主要結果:** Theorems 1, 2, 4, 5, Proposition 3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.17127v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
