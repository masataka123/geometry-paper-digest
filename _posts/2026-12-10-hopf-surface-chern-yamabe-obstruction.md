---
layout: paper
title: A counterexample to the Chern--Yamabe conjecture in positive Gauduchon degree
title_ja: 正のGauduchon次数をもつHopf曲面上のChern–Yamabe問題の反例
authors: Jiaxuan Chen, Jiatong Wang
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: We construct a conformal class of Hermitian metrics of positive Gauduchon degree on a Hopf surface and prove that it contains no metric of constant Chern scalar curvature. This answers the Chern--Yamabe conjecture in the negative.
topic: differential-geometry
tags:
- curvature
- complex-analytic-spaces
arxiv_id: 2612.14402v1
arxiv_url: https://arxiv.org/abs/2612.14402
arxiv_submitted: '2026-12-09'
arxiv_updated: '2026-12-09'
summary: 正のGauduchon次数をもつHermite共形類に、Chernスカラー曲率一定の代表が存在しない例を構成する。反例は複素二次元のHopf曲面上にあり、共形類を指定して初めて現れる。
abstract_en: ''
summary_en: The obstruction concerns a specific conformal class on a compact complex surface. An explicit metric has positive Gauduchon degree, yet its conformal orbit misses every metric of constant Chern scalar curvature. Symmetries of the chosen quotient turn the existence problem into an ordinary differential equation.
abstract_ja: コンパクト複素多様体上で共形因子を選んでChernスカラー曲率を一定にできるかを調べる。著者らは曲面の膨張・回転対称性を使って、仮に解があれば満たすべき一変数の条件を導き、その両端で矛盾を得る。
abstract_source_url: https://arxiv.org/abs/2612.14402
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.14402v1](https://arxiv.org/abs/2612.14402)
- **著者:** Jiaxuan Chen, Jiatong Wang
- **初回投稿日:** 2026-12-09
- **最終更新日:** 2026-12-09
- **主分類・副分類:** math.DG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

コンパクト複素多様体のHermite計量 $g$ に対し、共形類の中でChernスカラー曲率を一定にする問題を考える。Gauduchon次数が非正の場合には、Angella–Calamai–Spottiの存在定理がある。

著者らは残る正の次数で反例を与える。基礎となるHopf曲面と、その上に降りる計量を両方とも具体的に指定する。

障害は平均曲率の符号だけでは検出できない。この共形類では、滑らかな関数 $f$ をどのように選んでも $e^f g$ のChernスカラー曲率は一定にならない。

## 主結果

### 共形類の構成（Theorem 2）

$0<q<1$ とし、$T(z\_0,z\_1)=(qe^{i\alpha}z\_0,q^3e^{i\beta}z\_1)$、$\alpha=2\sqrt{2}\pi$、$\beta=2\sqrt{3}\pi$ とおく。$D=|z\_0|^6+|z\_1|^2$ を用いた計量
$$
g=D^{-4/3}|z\_0\thinspace dz\_1-3z\_1\thinspace dz\_0|^2+\frac19|\partial\log D|^2
$$
は $X\_q=(\mathbb C^2\setminus\lbrace 0\rbrace )/\langle T\rangle$ 上のGauduchon計量に降りる。$\Gamma\_{X\_q}([g])>0$ にもかかわらず、この共形類はConjecture 1 の結論を満たさない。

## 証明の見取り図

重み付き膨張流の生成ベクトル場で共形方程式をテストし、解の不変性を導く。被覆変換の回転成分は各角度トーラスで稠密なので、方程式は一変数に帰着する。そこで得られるエネルギーは増加しながら両端で同じ極限をもつはずであり、これが矛盾を与える。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.14402)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.14402v1) — §1, pp. 1–2
- **Introduction中で言及された主要結果:** Conjecture 1, Theorem 2
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.14402v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
