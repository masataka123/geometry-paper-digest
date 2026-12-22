---
layout: paper
title: Constructing stable Hilbert bundles via Diophantine approximation
title_ja: ディオファントス近似による安定Hilbert束の構成
authors: Yucheng Liu, Biao Ma
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
- math-ph
- math.AG
- math.MP
arxiv_abstract: On any complex smooth projective curve with positive genus, we construct Hilbert bundles that admit Hermitian--Einstein metrics. Our main constructive step is by investigating the arithmetic property of the upper half plane in Bridgeland's definition of stability conditions and its homological countparts. The main analytic ingredient in our proof is a notion called a well-approximating sequence of stable bundles. This notion helps us to apply the Diophantine approximation to Donaldson's functional and bound the $L^\infty$ norm of Hermitian-Einstein metrics. We further study the continuous structures, smooth structures, and holomorphic structures on such Hilbert bundles. We hope that this construction can shed some new light on the geometric background of quantum field theory.
topic: differential-geometry
tags:
- hermite-einstein-metrics
- stability
- vector-bundles-sheaves
arxiv_id: 2501.15784v5
arxiv_url: https://arxiv.org/abs/2501.15784
arxiv_submitted: '2025-01-27'
arxiv_updated: '2026-12-18'
summary: 正の種数のコンパクトRiemann面上で、有限階数の安定束の傾きを無理数に近づける。近似の精度と部分層の傾きの差を比較することで、極限の完備化にHermite–Einstein計量を構成する。
abstract_en: On any complex smooth projective curve with positive genus, we construct Hilbert bundles that admit Hermitian--Einstein metrics. Our main constructive step is by investigating the arithmetic property of the upper half plane in Bridgeland's definition of stability conditions and its homological countparts. The main analytic ingredient in our proof is a notion called a well-approximating sequence of stable bundles. This notion helps us to apply the Diophantine approximation to Donaldson's functional and bound the $L^\infty$ norm of Hermitian-Einstein metrics. We further study the continuous structures, smooth structures, and holomorphic structures on such Hilbert bundles. We hope that this construction can shed some new light on the geometric background of quantum field theory.
summary_en: ''
abstract_ja: 連分数の近似分数を傾きに持つ正則ベクトル束の単射列を構成し、各段階の計量から部分列を取って極限を得る。Donaldson汎関数の評価と階数に依存しないゲージ固定を用い、ファイバーごとの完備化が正則Hilbert束になることを示す。
abstract_source_url: https://arxiv.org/abs/2501.15784
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2501.15784v5](https://arxiv.org/abs/2501.15784)
- **著者:** Yucheng Liu, Biao Ma
- **初回投稿日:** 2025-01-27
- **最終更新日:** 2026-12-18
- **主分類・副分類:** math.DG（主分類）、math-ph, math.AG, math.MP
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

有限階数の正則ベクトル束の傾きは次数を階数で割った有理数である。極限の傾きとして無理数を指定すると、対応する計量はどのような空間に存在するか。

著者らはまず安定束を次の安定束へ埋め込み、単純な無限階数の直極限を得る。次に計量の極限を使って各ファイバーを完備化する。

二つの操作をつなぐ条件は、目標の傾きへの近さを各段階の安定性の余裕で測るものである。どの部分列を選んでも同じHilbert束になるかは未解決である。

## 背景と問題設定

コンパクトRiemann面 $X$ にKähler形式 $\omega$ を固定する。有限階数の束 $E$ の傾きは $\mu(E)=\deg E/\operatorname{rk}E$ である。正則束のChern接続 $A$ が $\sqrt{-1}\Lambda\_\omega F(A)=\gamma\operatorname{Id}\_E$ を定数 $\gamma$ に対して満たすとき、その計量はHermite–Einstein計量である。楕円曲線上の先行研究を出発点として、正の種数の曲線全体を扱う。

## 主結果

### 安定束の単射列（Theorem 1.1）

$g(X)>0$ とし無理数 $\theta$ を固定する。$\mu(E\_i)$ が $\theta$ の連分数の第 $2i$ 近似分数となる傾き安定な束の列 $E\_0\hookrightarrow E\_1\hookrightarrow\cdots$ が存在する。写像は正則束の単射であり、直極限 $E\_\infty=\varinjlim\_i E\_i$ は単純な無限階数の束となる。

### 正則Hilbert束への完備化（Theorem 1.2）

各 $E\_i$ のHermite–Einstein計量から部分列を取って得る計量 $H\_\infty$ により、直極限の台となる滑らかな束を各ファイバーで完備化できる。得られる可分Hilbert束には各 $E\_i$ を正則部分束とする正則構造が入り、$H\_\infty$ はHermite–Einstein計量である。直極限の単純性と完備化後の正則自己準同型の問題は区別される。

### 良い近似列による十分条件（Theorem 1.8）

より一般のコンパクトRiemann面上で、式 (1.4) の安定束の単射列が良い近似列なら同じ完備化が得られる。$\theta=\lim\_i\mu(E\_i)$ とし、十分大きい $i$ に対し $S=E\_i$ の任意の真の連接部分層 $S\_0$ で $1\leq\operatorname{rk}S\_0<\operatorname{rk}S$ を満たすものについて

$$
(\theta-\mu(S))\operatorname{rk}S<\operatorname{rk}S\_0\thinspace (\mu(S)-\mu(S\_0))
$$

を課す。さらに $\operatorname{rk}(E\_i)(\theta-\mu(E\_i))\to0$ を要求する。連分数による列はこの条件を満たす。

## 証明の見取り図

Donaldson汎関数を良い近似となる部分束上で評価し、制限計量を正規化して収束させる。対角線論法で制限と両立する極限を選ぶ。完備化の局所自明化には階数によらないUhlenbeckのゲージ固定を使い、Koszul–Malgrangeの定理で正則構造を得る。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2501.15784)
- **Introduction:** [PDF](https://arxiv.org/pdf/2501.15784v5) — §1, pp. 1–10、特に§1.1
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.2, 1.8, Definition 1.7
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2501.15784v5
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
