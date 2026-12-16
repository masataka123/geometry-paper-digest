---
layout: paper
title: Semistability of the tangent sheaf and its canonical extension on K-semistable Fano varieties
title_ja: K半安定Fano多様体の接層と標準拡大の半安定性
authors: Theodoros S. Papazachariou
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: We give purely algebraic proofs that the tangent sheaf of a K-semistable Fano variety and its canonical extension are slope semistable with respect to the anticanonical polarisation. When the tangent sheaf of a Fano variety is slope unstable, its maximal destabilising subsheaf defines an algebraically integrable foliation. From this foliation, we construct a filtration of the anticanonical section ring. We show that the associated foliation has negative Ding invariant. We establish this result by estimating the log canonical thresholds of its base ideals and, by using reduction to positive characteristic, bounding its S-invariant from below. For the semistability of the canonical extension we apply our result on tangent sheaves to K-semistable finite covers of iterated projective cones over the original Fano variety.
topic: algebraic-geometry
tags:
- k-stability
- fano-varieties
- stability
- vector-bundles-sheaves
- foliations
arxiv_id: 2612.20645v1
arxiv_url: https://arxiv.org/abs/2612.20645
arxiv_submitted: '2026-12-13'
arxiv_updated: '2026-12-13'
summary: Fano多様体の接層に大きなスロープをもつ部分層があると、反標準切断環に負のDing不変量をもつフィルトレーションが生じる。この関係から、K半安定性が接層と標準拡大のスロープ半安定性を導くことを代数的に証明する。
abstract_en: ''
summary_en: A subsheaf that destabilizes the tangent sheaf gives a way to weight anticanonical sections. The paper controls the Ding invariant of these weights by the excess slope of the subsheaf. Passing to covers of cones transfers the resulting semistability statement to the canonical extension.
abstract_ja: 葉層と接層のスロープの差を使って、葉空間から構成したフィルトレーションのDing不変量を上から評価する。対数標準閾値と正標数への還元が二つの評価を担う。反復射影錐の有限被覆上で接層の結果を使い、標準拡大も扱う。
abstract_source_url: https://arxiv.org/abs/2612.20645
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.20645v1](https://arxiv.org/abs/2612.20645)
- **著者:** Theodoros S. Papazachariou
- **初回投稿日:** 2026-12-13
- **最終更新日:** 2026-12-13
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

反標準偏極に関する接層の半安定性は、従来、計量を介してK半安定性から導かれていた。著者は接層の部分層から直接、K半安定性に反するデータを作る。

接層が不安定なら、Harder–Narasimhanフィルトレーションの第一項は代数的に可積分な葉層になる。葉空間への有理写像を用いると、反標準切断に重みを入れることができる。

この重みのDing不変量は負になる。さらに、射影錐を反復して得た多様体の被覆を使うと、標準拡大の部分層のスロープも制御できる。

## 主結果

### 葉層による不安定性の判定（Theorem 1.1）

複素数体上の $n$ 次元$\mathbb Q$-Fano多様体 $X$ に対し、$L=-K\_X$、$V=L^n$ とおく。飽和した代数的に可積分な葉層 $F\subset T\_X$ が階数 $0<r<n$ で $\mu\_{L,\min}(F)\geq0$ を満たすとする。反標準切断環の十分に割り切れる次数をとると、乗法的で線形有界なフィルトレーション $\mathcal G\_F$ が存在し、

$$
D^{\mathrm{NA}}(\mathcal G\_F)\leq-r\left(\mu\_L(F)-\frac Vn\right).
$$

ここで $\mu\_L(F)=c\_1(F)\cdot L^{n-1}/r$ である。

### 接層の半安定性（Theorem 1.2）

$X$ がK半安定なら $T\_X$ は $L$ に関して半安定である。不安定なら最大不安定化部分層は上の条件を満たし、スロープは $V/n$ より大きい。従って右辺が負となる。

### 対数標準スロープ（Theorem 1.3）

葉空間への写像のグラフを $X\xleftarrow{p}Y\xrightarrow{g}B$ とする。$g\_\ast  \mathcal O\_Y(p^\ast (mL))$ のフィルトレーションから作る重みについて、基底イデアルの対数標準閾値を評価し、$0\leq\mu\_{\mathrm{lc}}(\mathcal G\_F)\leq V-r\mu\_L(F)$ を得る。

### 重みの平均（Theorem 1.4）

$q=n-r$ とすると $S(\mathcal G\_F)\geq qV/n$ が成り立つ。この下界を前の上界から引くとTheorem 1.1を得る。

### 標準拡大（Theorem 1.6）

K半安定な $X$ では、$c\_1(L)$ に対応する拡大とその双対

$$
0\to\Omega\_X^{[1]}\to E\_X\to\mathcal O\_X\to0,\qquad
0\to\mathcal O\_X\to A\_X\to T\_X\to0
$$

の中項はいずれも半安定である。ここで $\Omega\_X^{[1]}=(\Omega\_X^1)^{\ast \ast }$、$A\_X=E\_X^\vee$ である。Remark 1.7で触れる多重安定性は別論文の結果である。

## 証明の見取り図

葉空間上で直像層の各商のスロープを切断の重みにする。切断数とスロープの比較には正標数に還元してFrobenius射を用いる。標準拡大については反復射影錐のK半安定なGalois被覆にTheorem 1.2を適用し、$A\_X$ の部分層のスロープを $V/(n+1)$ 以下に抑える。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.20645)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.20645v1) — §1, pp. 1–6
- **Introduction中で言及された主要結果:** Theorems 1.1–1.4, 1.6, Remark 1.7
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.20645v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
