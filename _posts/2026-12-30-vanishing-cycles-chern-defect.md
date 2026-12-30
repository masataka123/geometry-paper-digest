---
layout: paper
title: Chern classes of vanishing cycles for maps having no blowups
title_ja: ブローアップをもたない写像の消滅サイクルのChern類
authors: Xia Liao
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
- math.CV
arxiv_abstract: We study the nearby and vanishing cycles for maps with no blowups. For holomorphic maps between complex manifolds admitting at most ICIS, we show that the Riemann-Hurwitz defect in Chern classes is compensated for by the Chern class transformation of the Milnor number constructible function.
topic: algebraic-geometry
tags:
- chern-classes
- singularities
- complex-analytic-spaces
arxiv_id: 2611.32080v2
arxiv_url: https://arxiv.org/abs/2611.32080
arxiv_submitted: '2026-11-24'
arxiv_updated: '2026-12-29'
summary: 孤立特異点を許すファイバーをもつ平坦正則写像について、Riemann–Hurwitz公式の補正項をChern類の等式に持ち上げる。Milnor数関数の特性類が、仮想相対接束の高次Chern類で決まる。
abstract_en: ''
summary_en: Liao expresses the discrepancy in a relative Chern class formula through the Milnor numbers of the fibers. Deforming a relative conormal cycle connects local intersection multiplicities with constructible functions. Taking degrees recovers an Euler characteristic identity in the compact case.
abstract_ja: 相対余法空間のサイクルを錐状Lagrangeサイクルに変形し、局所交点数から構成可能関数を取り出す。孤立完全交叉特異点の場合には、この構成がMilnor数による補正を与える。
abstract_source_url: https://arxiv.org/abs/2611.32080
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2611.32080v2](https://arxiv.org/abs/2611.32080)
- **著者:** Xia Liao
- **初回投稿日:** 2026-11-24
- **最終更新日:** 2026-12-29
- **主分類・副分類:** math.AG（主分類）、math.CV
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

曲線の分岐被覆では分岐指数から一を引いた量を足し合わせると、Euler標数の積公式のずれが分かる。高次元でファイバーに孤立特異点がある場合、この局所的な数に代わるのがMilnor数である。

Liaoは各点でのMilnor数を構成可能関数としてまとめ、Chern–Schwartz–MacPherson類に移す。得られる等式は次数をとる前の各次元の情報を残す。

鍵は、一般にはLagrange的でない相対余法空間を、局所交点数を保ちながら変形することである。

## 背景と問題設定

複素多様体間の平坦正則写像 $f\colon M^m\to N^n$ で $\ell=m-n\ge0$ とし、ファイバーの特異点は高々孤立すると仮定する。局所Milnorファイバーは $\ell$ 次元球面のブーケと同じホモトピー型をもち、$\chi\_f=1+(-1)^\ell\mu\_f$ となる。仮想Chern類を $\bar c\_i(f)=c\_i(TM-f^\ast TN)$ と書く。

## 主結果

### Milnor数関数の特性類（Main Theorem）

大本の予想した普遍式が成り立つ。$c\_\ast$ を構成可能関数のChern類変換とすると
$$
(-1)^\ell c\_\ast (\mu\_f)
=\left(c(f^\ast TN)\sum\_{i=0}^{\ell}\bar c\_i(f)-c(TM)\right)\cap[M]
$$
であり、右辺は $-c(f^\ast TN)\sum\_{i\ge\ell+1}\bar c\_i(f)\cap[M]$ に等しい。沈め込みなら相対接束の階数が $\ell$ なので、この高次部分は消える。

### Euler標数（Corollary 1.2）

$M,N$ がコンパクトなら一般ファイバー $F$ について
$$
(-1)^\ell\int\_M\mu\_f=\chi(N)\chi(F)-\chi(M)
$$
を得る。左辺の積分はEuler標数による。曲線間では $\mu\_f(x)=e\_x-1$ であり古典的公式に戻る。

### 相対余法サイクルの変形（Theorem 1.3）

より一般に $M\times N$ 内の閉既約解析集合 $Z$ からの開射影 $f\colon Z\to N$ を扱う。余次元零でのno blowup条件の下で、相対余法サイクル $[T\_f^\ast M]$ と錐状Lagrangeサイクル $L$ は同じ解析的サイクル族に属し、ホモロジー類が一致する。$L$ に対応する関数は $(-1)^n\mathrm{Eu}\_f^\vee$ である。

## 証明の見取り図

写像のグラフを通じて $\chi\_f$ を積空間上で考える。法錐への変形を有限回行い、局所距離関数の微分のグラフとの交点数を保つ。孤立完全交叉の場合に $\chi\_f=(-1)^{m-n}\mathrm{Eu}\_f^\vee$ と同定して特性サイクルの計算につなげる。変形自体に必要な条件と、関数の位相的解釈に要る強い条件を区別している。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2611.32080)
- **Introduction:** [PDF](https://arxiv.org/pdf/2611.32080v2) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Main Theorem, Corollary 1.2, Theorem 1.3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2611.32080v2
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
