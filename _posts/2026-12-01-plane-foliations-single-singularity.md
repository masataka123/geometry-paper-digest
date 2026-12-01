---
layout: paper
title: Determinantal Classification of Foliations on $\mathbb{CP}^2$ with a Unique Singular Point with Nonzero Linear Part
title_ja: 唯一の特異点をもつ射影平面の葉層を行列式で記述する
authors: Claudia R. Alcántara
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: We prove that the space of holomorphic foliations on $\mathbb{CP}^2$ of degree $d \geq 3$, with a unique singular point with non-zero linear part is a determinantal variety. We provide an algorithm for describing the equations that define it. We give explicit equations for $d=3$, and use this result to construct an explicit family that generalizes a previously known one. For degree $4$, we exhibit an example of a foliation satisfying these conditions (no examples of this type were previously known). Finally, we prove that the singular scheme of any foliation of degree $d$ with a unique singular point with non-zero linear part is contained in a smooth curve of order strictly less than $d$.
topic: algebraic-geometry
tags:
- foliations
- singularities
arxiv_id: 2611.37779v1
arxiv_url: https://arxiv.org/abs/2611.37779
arxiv_submitted: '2026-11-27'
arxiv_updated: '2026-11-27'
summary: 複素射影平面上の次数3以上の葉層で、特異点が一つだけあり線形部が消えないものを扱う。対応する曲線状スキームのパラメータ空間を行列の階数条件で記述し、特異スキームを含む滑らかな曲線の接触に制限を与える。
abstract_en: ''
summary_en: Alcántara encodes a plane foliation by the curvilinear scheme concentrated at its singular point. A rank test determines which schemes can occur. The description gives equations in degree three and a concrete saddle-node example in degree four.
abstract_ja: 葉層の特異点が一点に集中しても、そこでの非被約構造は葉層の情報を保持する。著者はその局所方程式を使って実現可能なスキームを記述し、次数四ではそれまで知られていなかった具体例を得る。
abstract_source_url: https://arxiv.org/abs/2611.37779
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2611.37779v1](https://arxiv.org/abs/2611.37779)
- **著者:** Claudia R. Alcántara
- **初回投稿日:** 2026-11-27
- **最終更新日:** 2026-11-27
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

射影平面上の葉層の特異点を集合として記録すると、一点に集中した例はどれも同じに見える。しかし局所方程式が定めるスキームには厚みがあり、どの方向にどの次数まで伸びるかを区別できる。

Alcántaraは線形部が零でない場合に、スキームを指定した葉層が存在する条件を線形代数の問題に直す。これによって次数を固定するたびに条件式を計算できる。

この記述は存在判定にも使える。次数三では行列式を具体的に書き、次数四では唯一の特異点がサドル・ノードになる例を与える。

## 背景と問題設定

次数 $d$ の葉層で長さ $d^2+d+1$ の特異スキームが一点に集中する場合を考える。線形部が零でないときの対象は、その点に支持をもつ曲線状スキームのパラメータ空間に入る。

## 主結果

### 行列の階数による存在条件（Proposition 4）

$d\ge3$ で、対象を表す軌跡は行列式で定まる。著者はスキームに沿った葉層の特異条件から行列を構成し、その階数条件を方程式として取り出す方法を与える。

### 特異スキームの接触次数（Theorem 1）

適切な局所座標をとると、特異スキームのイデアルは
$$
\left(y-\sum\_{i=2}^{d^2+d}a\_i z^i,\ z^{d^2+d+1}\right),\qquad
\min\lbrace i:a\_i\ne0\rbrace <d
$$
となる。従来の上界は $d$ 以下であった。最初の非零係数の次数が厳密に小さいことまで結論する。

### 低次数での具体化（Theorem 3、Proposition 6）

次数三の行列式から既知の族を拡張する明示的な族が得られる。次数四の例では線形部が零でない唯一の特異点の型も特定される。これらは代数的な葉をもたない葉層の明示例を与える。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2611.37779)
- **Introduction:** [PDF](https://arxiv.org/pdf/2611.37779v1) — 第1節、pp. 1–4
- **Introduction中で言及された主要結果:** Propositions 4・6、Theorems 1・3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2611.37779v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
