---
layout: paper
title: The Bogomolov-Gieseker inequality for tame normal surface Deligne-Mumford stacks
title_ja: 正規曲面スタック上の半安定層に対する判別式不等式
authors: Yunfeng Jiang, Promit Kundu
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
- hep-th
- math-ph
arxiv_abstract: We prove the Bogomolov-Gieseker inequality for semistable coherent sheaves on tame normal surface Deligne-Mumford stacks. Thus, we generalize Langer's result to tame normal surface Deligne-Mumford stacks, and in particular, we obtain the Bogomolov-Gieseker inequality for normal index-one-cover Deligne-Mumford surfaces and lci-cover Deligne-Mumford surfaces over log canonical surfaces. We give better bounds for the Bogomolov-Gieseker inequality for simple elliptic and cusp singularities of log canonical surfaces. As an application we construct Bridgerland stability conditions on normal surface Deligne-Mumford stacks and a family of Bridgeland stability conditions on a $\mathbb Q$-Gorenstein family of normal log canonical surfaces.
topic: algebraic-geometry
tags:
- chern-classes
- stability
- singularities
- vector-bundles-sheaves
arxiv_id: 2612.06938v1
arxiv_url: https://arxiv.org/abs/2612.06938
arxiv_submitted: '2026-12-04'
arxiv_updated: '2026-12-04'
summary: 正規曲面の特異点とスタック構造を許して、半安定層の判別式に下界を与える。補正は階数の二乗に比例し、特定の特異点では補正なしの不等式も回復する。
abstract_en: ''
summary_en: Singular points complicate the discriminant bound for a torsion-free sheaf. Jiang and Kundu account for both those points and the stabilizers of a surface stack. The resulting estimate gives support for constructing stability conditions in degenerating families.
abstract_ja: 正規曲面の上の交点理論を Deligne–Mumford スタックに移し、捩れなし層の数値的不変量を定める。得られる Bogomolov–Gieseker 型の評価は、対数標準曲面の指数一被覆スタックや安定性条件の族にも適用できる。
abstract_source_url: https://arxiv.org/abs/2612.06938
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.06938v1](https://arxiv.org/abs/2612.06938)
- **著者:** Yunfeng Jiang, Promit Kundu
- **初回投稿日:** 2026-12-04
- **最終更新日:** 2026-12-04
- **主分類・副分類:** math.AG（主分類）; hep-th, math-ph
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

滑らかな複素射影曲面では、傾き半安定な捩れなし層の判別式は非負となる。曲面が正規で特異点をもつ場合には、Langer が特異点と双有理類に依存する補正を導入した。

著者らはさらに点の固定群をもつ曲面スタックで同じ問題を扱う。層の傾きには生成層を指定し、判別式には Mumford のチャーン指標を使う。

対数標準曲面の族が退化するとき、得られた評価を安定性条件の構成に利用する。非正規ファイバーへの拡張は将来の課題として区別されている。

## 背景と問題設定

スタックから粗モジュライ空間に移ると固定群の情報が落ちる。指数一被覆をスタックとして扱うと標準因子の指数を反映できるため、特異な曲面に付随する層を調べる自然な舞台になる。

## 主結果

### 修正判別式の下界（Theorem 1.2）

偏極 $H$ と生成層 $\Xi$ を固定した tame な正規曲面 Deligne–Mumford スタック $\mathcal X$ 上で、階数 $r$ の $(\Xi,H)$ 修正傾き半安定な捩れなし層 $E$ は
$$
\Delta^M(E)+C\_{\mathcal X}r^2\ge0,\qquad \Delta^M(E)=(\operatorname{ch}\_1^M(E))^2-2\operatorname{ch}\_0^M(E)\operatorname{ch}\_2^M(E)
$$
を満たす。定数は特異点と双有理類に依存する。

### Gorenstein 対数標準曲面（Theorem 1.3）

この場合は曲面自身の半安定な捩れなし層に上式を適用でき、定数を特異点の次数だけから評価できる。

### 補正の消える場合（Theorem 1.4）

特異点が一つで層が反射的かつ傾き半安定のとき、有理 Gorenstein 特異点、または次数 $d\le8/r$ の極小楕円特異点では $\Delta^M(E)\ge0$ となる。序論では T/Wahl 特異点についても指数一被覆上の局所自由性を用いた場合を扱う。

### 階数二の応用（Corollary 1.5）

次数 $d\le11$ の極小楕円特異点を一つもつ正規射影曲面上で、行列式が自明な階数二の半安定層を考える。$\chi(E)\ge2\chi(\mathcal O\_X)+1$ なら対応するモジュライは空であり、等式 $\chi(E)=2\chi(\mathcal O\_X)$ の場合は閉点が局所自由な層を表す。

## 証明の見取り図

慣性スタックに現れる成分の寄与を Riemann–Roch 公式で追跡し、正規曲面スタック上の交点理論で判別式を書き直す。対数標準特異点の型を指定すれば一般の補正を精密化できる。この数値的下界が導来圏の Bridgeland 安定性条件の構成に入る。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.06938)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.06938v1) — Introduction の主定理とその証明方針。
- **Introduction中で言及された主要結果:** 修正判別式の下界（Theorem 1.2）、Gorenstein 対数標準曲面（Theorem 1.3）、補正の消える場合（Theorem 1.4）、階数二の応用（Corollary 1.5）
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.06938v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
