---
layout: paper
title: Complete Ricci-flat Kähler metrics with prescribed asymptotic cones
title_ja: 指定した無限遠錐をもつ完備Ricci平坦Kähler計量
authors: Junbang Liu
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
- math.CV
arxiv_abstract: Given a Ricci-flat K\"ahler cone, a normal affine variety $X'$ degenerating to $\mathcal{C}$ by a negative valuation, and a smooth model $X\to X'$ with torsion $K_X$, we construct a complete Calabi-Yau metric on $X$ with Euclidean volume growth and the prescribed asymptotic cone in any given K\"ahler class, which confirms Sun--Zhang's conjecture~\cite[Conjecture 5.2]{SZ26}. Together with the two-step degeneration theory at infinity of Sun--Zhang, it gives an algebro-geometric characterization of complete Ricci-flat K\"ahler manifolds with Euclidean volume growth.
topic: differential-geometry
tags:
- noncompact-kahler-geometry
- calabi-yau-geometry
- metric-limits
- monge-ampere-equations
arxiv_id: 2612.13279v1
arxiv_url: https://arxiv.org/abs/2612.13279
arxiv_submitted: '2026-12-08'
arxiv_updated: '2026-12-08'
summary: 負の付値により指定のRicci平坦Kähler錐へ退化する正規アフィン多様体を考える。標準束が捩れである滑らかなモデル上の任意のKähler類に、指定した無限遠錐をもつ完備Ricci平坦計量を構成する。
abstract_en: Given a Ricci-flat K\"ahler cone, a normal affine variety $X'$ degenerating to $\mathcal{C}$ by a negative valuation, and a smooth model $X\to X'$ with torsion $K_X$, we construct a complete Calabi-Yau metric on $X$ with Euclidean volume growth and the prescribed asymptotic cone in any given K\"ahler class, which confirms Sun--Zhang's conjecture~\cite[Conjecture 5.2]{SZ26}. Together with the two-step degeneration theory at infinity of Sun--Zhang, it gives an algebro-geometric characterization of complete Ricci-flat K\"ahler manifolds with Euclidean volume growth.
summary_en: ''
abstract_ja: 完備Calabi–Yau多様体から多項式増大の正則関数を取り出すと、無限遠の計量と関係する次数付き環が現れる。Liuは逆に、その代数データから計量を構成し、特異点を含みうる指定の錐が無限遠極限として実現されることを示す。
abstract_source_url: https://arxiv.org/abs/2612.13279
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.13279v1](https://arxiv.org/abs/2612.13279)
- **著者:** Junbang Liu
- **初回投稿日:** 2026-12-08
- **最終更新日:** 2026-12-08
- **主分類・副分類:** math.DG（主分類）; math.CV
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

完備Ricci平坦Kähler多様体の計量を遠くから見ると、体積がEuclid的に増大する場合には漸近錐が現れる。Sun–Zhangはこの極限に結びつく代数的な退化を記述した。

本論文は逆方向を扱う。錐を表す次数付き環と滑らかなモデルを与え、指定したコホモロジー類に計量を構成できるかを問う。錐の頂点以外にも特異点を許す。

得られる計量は完備であり、無限遠での全スケールの極限が指定の錐になる。計量の構成と極限の同定は別々の条件であり、前者だけでは後者は得られない。

## 主結果

### 指定したKähler類での存在（Theorem 1.1）

$\pi:X\to X'$ を、連結滑らかなKähler多様体から複素次元 $n\ge2$ の連結正規アフィン多様体への固有双有理型写像とする。$K\_X^{\otimes m}\simeq\mathcal O\_X$ がある $m>0$ で代数的に成立し、負の付値 $v$ に対して $\operatorname{gr}\_v R(X')\simeq R(\mathcal C)$ がReeb次数を保つとする。ここで $\mathcal C$ は頂点 $O$ のRicci平坦Kähler錐である。

任意の実Kähler類 $\alpha$ と滑らかな代表 $\omega\_\alpha$ に対して、$\omega=\omega\_\alpha+i\partial\bar\partial u>0$、$\operatorname{Ric}(\omega)=0$ を満たす滑らかな実関数 $u$ が存在する。$g\_\omega$ は完備で、各 $x\_0\in X$ について
$$
\operatorname{Vol}\_{g\_\omega}B(x\_0,R)\ge cR^{2n}\quad(R\ge1),\qquad
(X,R^{-2}g\_\omega,x\_0)\longrightarrow(\mathcal C,d\_{\mathcal C},O)
$$
が成り立つ。収束は基点付きGromov–Hausdorff収束である。

## 証明の見取り図

固定した射影コンパクト化上で複素Monge–Ampère方程式の族を解く。拡大縮小した計量が錐の正則部分で収束しても、元の空間の固定コンパクト集合は錐の頂点付近に集まる。著者は異なるスケールのポテンシャルの差の低次調和項を補正して、元の空間上で一様評価と滑らかな極限を得る。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.13279)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.13279v1) — §1, pp. 2–4 の仮定・定理・手法
- **Introduction中で言及された主要結果:** Theorem 1.1, Example 1.2
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.13279v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
