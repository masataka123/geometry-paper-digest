---
layout: paper
title: Radial holomorphic curves and projective immersions of Kähler manifolds
title_ja: 動径的正則曲線による Kähler 計量の射影誘導性の判定
authors: Claudio Arezzo, Shaosai Huang, Andrea Loi, Giovanni Placini, Michela Zedda
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
- math.CV
arxiv_abstract: We establish an obstruction to local K\"ahler immersions into finite- or infinite-dimensional complex projective space that applies to every positive rescaling of a K\"ahler metric. The criterion concerns the analytic continuation of the potential along a radial holomorphic curve. Applications include the Taub-NUT metrics and several families of complete Ricci-flat metrics on vector bundles, including those of Calabi and Candelas-de la Ossa. Within the Hwang-Singer scalar-flat ALE family, we show that the Burns-Simanca metric is the unique member admitting a projectively induced positive rescaling. We also exclude every positive rescaling of every non-flat Gibbons-Hawking metric with finitely many centres, ALE or ALF, in every compatible complex structure, and of all non-flat Stenzel metrics on the complexifications of compact rank-one symmetric spaces. Finally, we extend these obstructions to complex space forms of arbitrary curvature with at least one finite signature index.
topic: differential-geometry
tags:
- noncompact-kahler-geometry
- curvature
arxiv_id: 2612.42030v1
arxiv_url: https://arxiv.org/abs/2612.42030
arxiv_submitted: '2026-12-25'
arxiv_updated: '2026-12-25'
summary: Kähler 計量を任意の正の定数倍に変えても射影空間への局所等長正則はめ込みが存在しないための条件を与える。正則曲線に沿うポテンシャルの解析接続を用い、Ricci 平坦計量やスカラー平坦計量に適用する。
abstract_en: ''
summary_en: The authors test projective inducibility on a holomorphic curve where the potential is radial. Analytic continuation of a single derivative then supplies an obstruction independent of the scaling factor. This detects the exceptional behaviour of the Burns–Simanca metric in a family of scalar-flat metrics.
abstract_ja: 実解析的な Kähler 計量を一本の正則曲線に制限し、動径変数の関数としてポテンシャルを調べる。導関数の一価有理型接続に対する障害から、有限次元と無限次元の射影空間へのはめ込みを同時に排除する。
abstract_source_url: https://arxiv.org/abs/2612.42030
license_name: Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)
license_url: http://creativecommons.org/licenses/by-nc-nd/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.42030v1](https://arxiv.org/abs/2612.42030)
- **著者:** Claudio Arezzo, Shaosai Huang, Andrea Loi, Giovanni Placini, Michela Zedda
- **初回投稿日:** 2026-12-25
- **最終更新日:** 2026-12-25
- **主分類・副分類:** math.DG（主分類）、math.CV
- **ライセンス:** [Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)](http://creativecommons.org/licenses/by-nc-nd/4.0/)

## 要約

Kähler 計量を定数倍すると、Fubini–Study 計量の引き戻しとして実現できるかどうかが変わり得る。すべての正の定数倍について実現を排除するには、倍率ごとの計算を避けたい。

著者らは正則曲線に制限した計量が $\Phi(|w|^2)$ というポテンシャルをもつ場合を考える。正の実軸に沿っては $\Phi$ を解析接続できるのに、導関数が複素平面全体で一価有理型にならないことが障害となる。

この条件を満たす一本の曲線があれば十分である。応用には、ベクトル束上の完備計量や複数の複素構造をもつ超 Kähler 計量が含まれる。

## 背景と問題設定

Calabi の判定法では無限行列の半正値性を調べる。ある倍率で負となる係数を見つけても、倍率を変えると初めて負になる次数が大きくなる場合がある。動径的な曲線上ではこの行列条件から一変数の冪級数の係数の非負性が従う。

## 主結果

### 全倍率に対する障害（Theorem 1.1）

実解析的 Kähler 多様体 $(M,\omega)$ に上記の動径的正則曲線があるとする。$\Phi$ が正の実軸に沿って解析接続でき、$\Phi'$ が $\mathbb C$ 全体に一価有理型に接続できなければ、任意の $c>0$ と $N\le\infty$ に対して

$$
f^\ast \omega\_{\mathrm{FS}}=c\omega
$$

を満たす局所正則はめ込み $f$ は $\mathbb{CP}^N$ へのものとして存在しない。

### 完備計量への応用（Theorem 1.2）

例えば $m>0$ の Taub–NUT 計量、正の次元のコンパクト正 Kähler–Einstein 多様体の標準束上の Calabi 計量、コンパクト階数一対称空間の複素化上の非平坦 Stenzel 計量で全倍率が排除される。有限個の中心をもつ非平坦 Gibbons–Hawking 計量では、どの両立する複素構造でも成り立つ。

$\mathcal O\_{\mathbb P^{n-1}}(-k)$ 上の Hwang–Singer のスカラー平坦 ALE 計量では、$n\ge 2$、$k\ge 1$ のうち $(n,k)=(2,1)$ だけが例外である。この場合の Burns–Simanca 計量では正の整数倍が射影空間から誘導される。

## 証明の見取り図

束の例ではファイバー内の複素直線を使い、運動量に関する関数から解析接続を調べる。Gibbons–Hawking 計量では中心から外へ向かう半直線の円周束による逆像を使う。ALE の場合は導関数が代数的だが有理関数にならないことを用い、ALF の場合は動径座標の二乗を運動量で表した関数の単射性が破れることを用いる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.42030)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.42030v1) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorems 1.1–1.2
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.42030v1
- **確認したライセンス:** [Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)](http://creativecommons.org/licenses/by-nc-nd/4.0/)
- **source\_scope:** Abstract and Introduction
