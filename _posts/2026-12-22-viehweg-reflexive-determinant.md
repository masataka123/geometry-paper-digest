---
layout: paper
title: On Viehweg's determinant conjecture for algebraic fiber spaces
title_ja: 代数的ファイバー空間に対するViehwegの行列式予想
authors: Gilberto Bini
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: We compare the reflexive determinants of relative pluricanonical direct images under birational modifications of algebraic fiber spaces with general fiber having at most canonical singularities. Combining this comparison with Kawamata's positivity theorem yields a singular version of the determinant inequality, assuming the existence of a good minimal model of a sufficiently general fiber. We will also explain how the recent statement by Hu, Ji and Liu on good minimal models would remove this additional assumption.
topic: algebraic-geometry
tags:
- positivity
- singularities
- birational-geometry
- minimal-model-program
arxiv_id: 2612.31433v1
arxiv_url: https://arxiv.org/abs/2612.31433
arxiv_submitted: '2026-12-18'
arxiv_updated: '2026-12-18'
summary: 一般ファイバーに標準特異点を許すと、相対多重標準束の直像の行列式をどう比較できるか。Biniは双有理変更のもとで反射的行列式を比較し、良い極小モデルの仮定のもとでその飯高次元を変動で下から押さえる。
abstract_en: We compare the reflexive determinants of relative pluricanonical direct images under birational modifications of algebraic fiber spaces with general fiber having at most canonical singularities. Combining this comparison with Kawamata's positivity theorem yields a singular version of the determinant inequality, assuming the existence of a good minimal model of a sufficiently general fiber. We will also explain how the recent statement by Hu, Ji and Liu on good minimal models would remove this additional assumption.
summary_en: ''
abstract_ja: 射影的klt多様体間の代数的ファイバー空間について、相対多重標準直像の反射的行列式を調べる。双有理比較を川又の正値性定理と組み合わせ、幾何学的一般点上のファイバーが良い極小モデルを持つ場合の行列式不等式を導く。変動が最大ならば行列式は巨大である。
abstract_source_url: https://arxiv.org/abs/2612.31433
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.31433v1](https://arxiv.org/abs/2612.31433)
- **著者:** Gilberto Bini
- **初回投稿日:** 2026-12-18
- **最終更新日:** 2026-12-18
- **主分類・副分類:** math.AG（主分類）、副分類なし
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

ファイバーの双有理型が変化するにつれて、底空間上の多重標準直像にどれだけ正値性が現れるかを考える。Viehwegの予想は、変動が最大のときに行列式の巨大性を問う。

全空間や底空間が特異な場合、直像の最高外積を二重双対に移して扱う。著者はこの操作で得られる階数一の層を双有理モデルの間で比較する。

比較そのものには良い極小モデルを必要としない。一方、行列式の飯高次元を評価する段階では、主定理に明記された極小モデルの仮定を使う。

## 背景と問題設定

複素数体上の連結ファイバーを持つ全射 $f\colon X\to U$ を考える。$X,U$ は射影的な $\mathbb Q$ 分解的klt多様体とする。$K\_f=K\_X-f^\ast K\_U$ とし、$mK\_f$ がCartierとなる正整数 $m$ に対し

$$
E\_m(f)=f\_\ast \mathcal O\_X(mK\_f),\qquad L\_m(f)=\left(\bigwedge^{\operatorname{rk}E\_m(f)}E\_m(f)\right)^{\vee\vee}
$$

とする。後者は階数が正のときに用い、反射的冪で飯高次元を計算する。一般ファイバーが一般型の場合はKollárの結果がある。

## 主結果

### 行列式の飯高次元（Theorem 1）

十分大きく十分割り切れる $m$ に対し

$$
\kappa(U,L\_m(f))\geq\operatorname{Var}(f)
$$

が成り立つ。ここで $0<\dim U<\dim X$ とし、十分一般のファイバー $F$ は高々標準特異点を持ち、$\kappa(F,K\_F)\geq0$ とする。さらに幾何学的一般点上のファイバーが $\mathbb C(U)$ 上で定義された良い極小モデルを持つと仮定する。川又の双有理的変動 $\operatorname{Var}(f)$ が $\dim U$ ならば $L\_m(f)$ は巨大である。

## 証明の見取り図

双有理変更に伴う行列式の比較を先に行い、川又の正値性定理を十分大きく割り切れる次数で適用する。Hu–Ji–Liuの定理を援用して良い極小モデルの仮定を外す議論は、Theorem 1の仮定と区別して述べられている。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.31433)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.31433v1) — §1, pp. 1–2
- **Introduction中で言及された主要結果:** Theorem 1
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.31433v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
