---
layout: paper
title: Rationality of Fano threefolds and intermediate Jacobians
title_ja: Fano三次元多様体の有理性を中間Jacobi多様体で判定する
authors: Yilong Zhang
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: In this paper, we survey the Clemens-Griffiths criterion for rationality of smooth Fano threefolds. We show this criterion is also sufficient for a general Fano 3-fold. In other words, a general Fano threefold is rational if and only if its intermediate Jacobian is isomorphic, as a principally polarized abelian variety, to a product of Jacobians of smooth curves. This theorem is based on results of Clemens-Griffiths, Beauville, Tyurin and Shokurov.
topic: algebraic-geometry
tags:
- fano-varieties
- birational-geometry
- hodge-theory
arxiv_id: 2611.37782v1
arxiv_url: https://arxiv.org/abs/2611.37782
arxiv_submitted: '2026-11-27'
arxiv_updated: '2026-11-27'
summary: 滑らかな複素Fano三次元多様体の各変形族で、一般の元の有理性は中間Jacobi多様体によって決まる。必要なのは、主偏極を保つ同型で曲線のJacobi多様体の積に分解できることである。
abstract_en: In this paper, we survey the Clemens-Griffiths criterion for rationality of smooth Fano threefolds. We show this criterion is also sufficient for a general Fano 3-fold. In other words, a general Fano threefold is rational if and only if its intermediate Jacobian is isomorphic, as a principally polarized abelian variety, to a product of Jacobians of smooth curves. This theorem is based on results of Clemens-Griffiths, Beauville, Tyurin and Shokurov.
summary_en: ''
abstract_ja: Clemens–Griffithsの障害は有理性を否定する道具として知られる。Zhangは円錐曲線束と退化に関する既存の判定を組み合わせ、各変形族の一般の元ではこの障害だけで有理性の可否を判定できることを示す。
abstract_source_url: https://arxiv.org/abs/2611.37782
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2611.37782v1](https://arxiv.org/abs/2611.37782)
- **著者:** Yilong Zhang
- **初回投稿日:** 2026-11-27
- **最終更新日:** 2026-11-27
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

有理な三次元多様体を点や滑らかな曲線に沿ってブローアップすると、中間Jacobi多様体に現れる新しい因子は曲線のJacobi多様体である。このことが、有理性をHodge理論で調べる手掛かりになる。

従来の判定は片方向である。積に分解できなければ非有理と分かるが、分解できた場合に多様体の有理パラメータ表示が得られるわけではない。Zhangは滑らかなFano三次元多様体の各変形族の一般の元で、この逆も成立すると結論する。

ここで「一般」とは族の空でないZariski開集合に属するという意味である。四次三次元多様体などでは、すべての滑らかな特殊メンバーで同じ判定ができるかという問いが残る。

## 背景と問題設定

中間Jacobi多様体は三次コホモロジーのHodge構造から作られ、カップ積が主偏極を与える。Clemens–Griffithsは滑らかな三次三次元多様体の非有理性の証明にこの偏極を用いた。

## 主結果

### 各変形族の一般の元に対する必要十分条件（Theorem 1.3）

滑らかな複素Fano三次元多様体の任意の変形族の一般の元 $X$ について、
$$
X\text{ が有理}\quad\Longleftrightarrow\quad
(J(X),\Theta\_X)\simeq\prod\_i(J(C\_i),\Theta\_{C\_i})
$$
が成り立つ。各 $C\_i$ は滑らかな連結射影曲線であり、右辺には積主偏極を入れる。順方向は古典的なTheorem 1.1で、逆方向を族ごとに確かめるのが本論文の内容である。

## 証明の見取り図

著者は各族の既知の有理性判定を整理し、円錐曲線束についてはBeauvilleとShokurovの判定を使う。他の族では中間Jacobi多様体を退化させて曲線のJacobi多様体の積となる可能性を調べる。第4節の六次二重立体は、その退化法を具体化する例である。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2611.37782)
- **Introduction:** [PDF](https://arxiv.org/pdf/2611.37782v1) — 第1節、pp. 1–2
- **Introduction中で言及された主要結果:** Theorems 1.1、1.3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2611.37782v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
