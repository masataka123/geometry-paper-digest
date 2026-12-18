---
layout: paper
title: Complete Kähler Steady Solitons on Complex Surfaces with Nonnegative Bisectional Curvature
title_ja: 非負の正則双断面曲率をもつ複素曲面上の定常Kählerソリトン
authors: Wenjia Zhang
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: We classify complete gradient K\"ahler steady solitons on complex surfaces with nonnegative holomorphic bisectional curvature. If the Ricci tensor has a nontrivial kernel, the soliton is a quotient of flat $\mathbb{C}^2$ or of the product of Hamilton's cigar with $\mathbb{C}$. If the Ricci curvature is positive, the soliton is determined, up to scaling and biholomorphic isometry, by the ratio $\varrho\geq 1$ of the Ricci eigenvalues at the tip and the aperture $\beta$ of its tangent cone at infinity. Every pair $(\beta,\varrho)\in[0,\pi/2]\times[1,\infty)$ occurs. Without a curvature sign assumption, we also construct complete toric gradient K\"ahler steady solitons on $\mathbb{C}^2$, including examples whose holomorphic bisectional curvature takes both signs.
topic: differential-geometry
tags:
- kahler-ricci-flow-solitons
- curvature
- noncompact-kahler-geometry
- metric-limits
- toric-geometry
arxiv_id: 2612.24669v1
arxiv_url: https://arxiv.org/abs/2612.24669
arxiv_submitted: '2026-12-15'
arxiv_updated: '2026-12-15'
summary: 完備な勾配型定常Kählerソリトンを複素次元2で分類する。正則双断面曲率が非負でRicci曲率が正なら、先端での固有値比と無限遠の角度だけで計量がスケールを除いて決まる。
abstract_en: We classify complete gradient K\"ahler steady solitons on complex surfaces with nonnegative holomorphic bisectional curvature. If the Ricci tensor has a nontrivial kernel, the soliton is a quotient of flat $\mathbb{C}^2$ or of the product of Hamilton's cigar with $\mathbb{C}$. If the Ricci curvature is positive, the soliton is determined, up to scaling and biholomorphic isometry, by the ratio $\varrho\geq 1$ of the Ricci eigenvalues at the tip and the aperture $\beta$ of its tangent cone at infinity. Every pair $(\beta,\varrho)\in[0,\pi/2]\times[1,\infty)$ occurs. Without a curvature sign assumption, we also construct complete toric gradient K\"ahler steady solitons on $\mathbb{C}^2$, including examples whose holomorphic bisectional curvature takes both signs.
summary_en: ''
abstract_ja: Ricciテンソルに核がある場合は平坦空間または葉巻型解と複素直線の積の商になる。核がない場合は複素平面の直積上のトーリック計量となり、無限遠が半直線となる場合から二つの葉巻型解の積までを二つの実数で記述できる。
abstract_source_url: https://arxiv.org/abs/2612.24669
license_name: CC0 1.0 Universal
license_url: http://creativecommons.org/publicdomain/zero/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.24669v1](https://arxiv.org/abs/2612.24669)
- **著者:** Wenjia Zhang
- **初回投稿日:** 2026-12-15
- **最終更新日:** 2026-12-15
- **主分類・副分類:** math.DG（主分類）; 副分類なし
- **ライセンス:** [CC0 1.0 Universal](http://creativecommons.org/publicdomain/zero/1.0/)

## 要約

定常ソリトンの先端でRicci曲率を測ると、二つの複素方向の曲がり方の比が分かる。これだけでは無限遠の形状までは決まらない。

著者は無限遠の接錐を調べ、半直線と平面の扇形が現れることを示す。扇形の開き角を二つ目の不変量に取ると、異なる計量を区別できる。

曲率条件を課した分類とは別に、正則双断面曲率が正負双方の値を取るトーリックな例も構成する。

## 主結果

### Ricci階数と二つの不変量（Theorem 1.1）

連結複素曲面上の完備な勾配型定常Kählerソリトンで正則双断面曲率が非負なら、Ricciテンソルの複素階数は一定である。階数零では平坦な $\mathbb C^2$ の自由な離散ユニタリ・アフィン作用による商となる。階数1ではHamiltonの葉巻型解と $\mathbb C$ の積を

$$
(w,z)\sim(\chi(a)w,z+a),\qquad a\in\Lambda
$$

で割ったものとなる。ここで $\Lambda\subset\mathbb C$ は離散加法群、$\chi:\Lambda\to S^1$ は準同型である。

階数2では曲面は $\mathbb C^2$ と双正則で、ポテンシャル $F$ は唯一の臨界点 $o$ をもつ。実スカラー曲率を $R(o)=1$ とし $F(o)=0$ とする。$o$ でのRicci固有値を $0<\lambda\_1\leq\lambda\_2$ と書くと、双正則等長同型類からの写像

$$
[g]\longmapsto(\beta,\varrho)\in[0,\pi/2]\times[1,\infty),\qquad
\varrho=\lambda\_2/\lambda\_1
$$

は全単射である。$\beta$ は接錐の開き角で半直線なら零とする。$\beta<\pi/2$ なら断面曲率は正であり、$\beta=\pi/2$ ならスケールを調整した二つの葉巻型解の積となる。

## 証明の見取り図

$J\nabla F$ の流れの閉包は固有値比が無理数なら二次元トーラスになる。有理数の場合は等位面の商の極限に現れる回転を持ち上げ、ドリフトLaplacianの評価で等長性を示す。トーラス対称性によって方程式を凸ポテンシャルの問題に帰着し、無限遠での挙動を比較して一意性を導く。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.24669)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.24669v1) — §1, pp. 1–5
- **Introduction中で言及された主要結果:** Theorem 1.1
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.24669v1
- **確認したライセンス:** [CC0 1.0 Universal](http://creativecommons.org/publicdomain/zero/1.0/)
- **source\_scope:** Abstract and Introduction
