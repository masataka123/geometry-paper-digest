---
layout: paper
title: A Kamishima-Bryant uniformization theorem for klt varieties with Bochner-flat Kähler metrics
title_ja: Bochner平坦なKähler計量をもつklt多様体のKamishima–Bryant型一意化
authors: Masataka Iwai
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
- math.AG
- math.CV
arxiv_abstract: 'By the Kamishima-Bryant theorem, the universal cover of a compact Bochner-flat K\"ahler manifold is biholomorphic to $\mathbb{C}^n$, $\mathbb{C} \mathbb{P}^n$, $\mathbb{B}^n$, or $\mathbb{C} \mathbb{P}^p\times \mathbb{B}^q$. In this paper, we extend this uniformization theorem to compact klt K\"ahler varieties: For a compact klt K\"ahler variety $X$, if its regular locus $X_{\mathrm{reg}}$ admits a Bochner-flat K\"ahler metric of constant scalar curvature, then there exists a finite quasi-\''etale cover $\gamma\colon Y\to X$ such that $Y$ is smooth and the universal cover of $Y$ is biholomorphic to $\mathbb{C}^n$, $\mathbb{C} \mathbb{P}^n$, $\mathbb{B}^n$, or $\mathbb{C} \mathbb{P}^p\times \mathbb{B}^q$. As a corollary, for a compact klt K\"ahler variety $X$, if its regular locus $X_{\mathrm{reg}}$ admits a K\"ahler metric of constant holomorphic sectional curvature, then $X$ admits a finite quasi-\''etale cover by a smooth quotient of $\mathbb{C}^n$, $\mathbb{C} \mathbb{P}^n$,
  or $\mathbb{B}^n$.'
topic: differential-geometry
tags:
- uniformization
- singularities
- curvature
- csck-extremal-kahler-metrics
- chern-classes
arxiv_id: 2612.45758v1
arxiv_url: https://arxiv.org/abs/2612.45758
arxiv_submitted: '2026-12-29'
arxiv_updated: '2026-12-29'
summary: 正則部分の曲率から特異点を取り除く有限被覆を構成できるか。コンパクトklt Kähler多様体では、Bochner平坦性とスカラー曲率一定性から、計量が滑らかに延びる被覆とその普遍被覆の分類が得られる。
abstract_en: ''
summary_en: Iwai starts with a metric defined only on the smooth part of a compact klt Kähler space. A harmonic bundle detects the smoothness of a finite cover under the two curvature assumptions. Extending the metric then yields a classification by holomorphic isometries and a reverse Chern number inequality.
abstract_ja: 正則部分でBochnerテンソルが消えスカラー曲率が一定なら、有限準エタールGalois被覆上で計量は完備となる。普遍被覆には複素空間型に加え、射影空間と球の積が現れる。正則断面曲率が一定の場合には積が除かれる。
abstract_source_url: https://arxiv.org/abs/2612.45758
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.45758v1](https://arxiv.org/abs/2612.45758)
- **著者:** Masataka Iwai
- **初回投稿日:** 2026-12-29
- **最終更新日:** 2026-12-29
- **主分類・副分類:** math.DG（主分類）、math.AG, math.CV
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

滑らかなコンパクトKähler多様体では、Bochnerテンソルの消滅から普遍被覆の形が決まる。特異点があると、正則部分の計量は特異点に近づくところで完備とは限らず、分類定理の仮定が揃わない。

岩井はこの問題を、被覆空間の滑らかさと計量の延長に分ける。正則部分でスカラー曲率も一定ならば、有限被覆上で両方が成り立つ。

この追加条件には意味がある。重み付き射影平面 $\mathbb P(1,1,2)$ の正則部分はスカラー曲率が一定でないBochner平坦計量をもつが、滑らかな多様体からの有限準エタール被覆をもたない。

## 背景と問題設定

滑らかな場合、複素次元 $n\ge 2$ のKähler–Einstein計量 $\omega$ に対する不等式
$$
(2(n+1)c\_2(X)-nc\_1(X)^2)\cdot[\omega]^{n-2}\ge 0
$$
の等号はBochnerテンソルの消滅と同値である。ここでは正則部分 $X\_{\rm reg}$ の計量から出発し、Einstein条件を外したときに一意化がどこまで残るかを問う。

## 主結果

### 計量を含む一意化（Theorem 1.2）

$n$ 次元コンパクトklt Kähler多様体 $X$ の $X\_{\rm reg}$ にBochner平坦かつスカラー曲率一定のKähler計量 $g$ があれば、有限準エタールGalois被覆 $\gamma\colon Y\to X$ で $Y$ が滑らかなものが存在する。$\gamma^\ast g$ は $Y$ 上の滑らかな完備Bochner平坦Kähler計量に一意に延びる。普遍被覆は次のいずれかと正則等長になる。
$$
\mathbb C^n,\quad \mathbb{CP}^n,\quad \mathbb B^n,\quad
\mathbb{CP}^p\times\mathbb B^q\quad(p,q>0,\ p+q=n).
$$
平坦な場合はEuclid計量をとる。射影空間と球の正則断面曲率はそれぞれ $c,-c$（$c>0$）とし、積でもこの規格化を使う。このような延長と一意化があれば逆に $g$ は二つの曲率条件を満たす。

### 正則断面曲率が一定のとき（Corollary 1.3）

曲率の符号が正、零、負の順に、有限準エタール被覆 $Y$ として射影空間、複素トーラス、滑らかなコンパクト球商をとれる。

### 逆向きの不等式（Corollary 1.4）

主定理の仮定の下、任意のKähler類 $\alpha$ に対し
$$
\left(\widehat c\_2(X)-\frac{n}{2(n+1)}\widehat c\_1(X)^2\right)\cdot\alpha^{n-2}\le 0.
$$
等号は $g$ の正則断面曲率が一定であることと同値である。

## 証明の見取り図

最大準エタールGalois被覆をとり、正則部分の調和束を引き戻して局所自由層に延長する。反射的接層 $T\_Y$ が局所的にその直和因子となるため、接層の局所自由性から $Y$ の滑らかさが従う。次に展開写像で計量を延長し、滑らかな場合のKamishima–Bryantの定理を適用する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.45758)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.45758v1) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorem 1.2, Corollaries 1.3, 1.4
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.45758v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
