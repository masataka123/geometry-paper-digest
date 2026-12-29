---
layout: paper
title: Algebraic ellipticity of Gushel--Mukai fourfolds and Verra-type varieties
title_ja: Gushel–Mukai 四次元多様体と Verra 型多様体の代数的楕円性
authors: Mikhail Zaidenberg
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: We prove algebraic ellipticity of every smooth double cover of $\PP^m\times\PP^n$, $m,n\geq1$, branched in bidegree $(2,2)$, and of a general ordinary Gushel--Mukai fourfold. Both proofs use sprays on quadric fibrations. Of particular interest are the classical Verra fourfolds and the ordinary Gushel--Mukai fourfolds. It is known that a very general complex fourfold in each family is irrational.
topic: algebraic-geometry
tags:
- oka-theory
arxiv_id: 2612.42305v1
arxiv_url: https://arxiv.org/abs/2612.42305
arxiv_submitted: '2026-12-25'
arxiv_updated: '2026-12-25'
summary: 二次曲面の族に沿うスプレーを使い、Verra 型多様体と一般の通常型 Gushel–Mukai 四次元多様体の代数的楕円性を示す。一般点で得た接方向を特殊な点に移す方法が二つの構成に共通する。
abstract_en: We prove algebraic ellipticity of every smooth double cover of $\PP^m\times\PP^n$, $m,n\geq1$, branched in bidegree $(2,2)$, and of a general ordinary Gushel--Mukai fourfold. Both proofs use sprays on quadric fibrations. Of particular interest are the classical Verra fourfolds and the ordinary Gushel--Mukai fourfolds. It is known that a very general complex fourfold in each family is irrational.
summary_en: ''
abstract_ja: 二つの射影空間の積に沿う双次数 (2,2) の滑らかな分岐因子をもつ二重被覆はすべて代数的楕円となる。通常型 Gushel–Mukai 四次元多様体については、一般のものに対し二本の滑らかな二次曲線を使って同様の結論を得る。
abstract_source_url: https://arxiv.org/abs/2612.42305
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.42305v1](https://arxiv.org/abs/2612.42305)
- **著者:** Mikhail Zaidenberg
- **初回投稿日:** 2026-12-25
- **最終更新日:** 2026-12-25
- **主分類・副分類:** math.AG（主分類）、副分類なし
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

滑らかな多様体の各点を、代数的なパラメータで任意の接方向に動かせるかを考える。動かし方を多様体全体にわたって一つのスプレーで与えられるとき、代数的楕円性という。

Verra 型多様体には二つの射影から得られる二次超曲面の族がある。分岐を離れれば、それぞれのファイバーに沿って動くことで全接方向を得られる。問題は分岐点である。

著者は、いったん別の点へ移動してから戻ることで足りない接方向を補う。一般の通常型 Gushel–Mukai 四次元多様体にも、二次曲線の鎖を通じて同じ考え方を適用する。

## 背景と問題設定

標数零の代数閉体上で考える。スプレーはベクトル束 $p:E\to X$ と射 $s:E\to X$ で $s(0\_x)=x$ を満たすものである。すべての $x$ で

$$
(ds)\_{0\_x}(T\_{0\_x}E\_x)=T\_xX
$$

が成り立つものが存在すれば $X$ は代数的楕円である。この性質から単有理性が従う。滑らかな完備多様体で逆も成り立つかが Gromov の問いである。

## 主結果

### Verra 型多様体（Theorem 1）

$m,n\ge 1$ とする。$\mathbb P^m\times\mathbb P^n$ の双次数 $(2,2)$ の滑らかな因子で分岐する滑らかな二重被覆はすべて代数的楕円である。$m=n=2$ で古典的な Verra 四次元多様体を含む。

### 通常型 Gushel–Mukai 四次元多様体（Theorem 2）

五次元空間 $V\_5$ に対し、Plücker 超平面 $H$ と二次超曲面 $Q$ を用いて

$$
X=\operatorname{Gr}(2,V\_5)\cap H\cap Q\subset\mathbb P(\bigwedge^2 V\_5)
$$

と表される一般の滑らかな四次元多様体は代数的楕円である。こちらの結論には一般性の条件が付く。

## 証明の見取り図

Verra 型では分岐点でも一方の射影は滑らかである。そのファイバー上の非分岐点まで移動し、他方の射影を使ってから戻る。通常型 Gushel–Mukai の場合、一般点で二次曲線の接方向が射影接空間内のねじれ三次曲線をなし、独立な四方向を取れる。任意の点を一般点に二本の二次曲線で結び、各段階で微分の全射性を保って戻る。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.42305)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.42305v1) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Theorems 1–2
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.42305v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
