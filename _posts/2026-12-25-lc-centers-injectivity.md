---
layout: paper
title: An injectivity theorem for log canonical pairs
title_ja: 対数的標準対に対する単射性定理
authors: Chenghao Qing, Hongzhao Sun, Xiangyu Zhou
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
- math.AG
arxiv_abstract: In this paper, we establish an injectivity theorem for log canonical pairs with multiplier ideal sheaves on holomorphically convex K\"ahler manifolds. This gives an answer to a question posed by Cao and P\u{a}un. We give a counterexample to Cao-P\u{a}un's question, showing that their condition alone does not ensure injectivity, and introduce new natural condition to ensure the truth of their question.
topic: several-complex-variables
tags:
- multiplier-ideals-extension
- l2-methods
- positivity
- singularities
arxiv_id: 2612.39374v1
arxiv_url: https://arxiv.org/abs/2612.39374
arxiv_submitted: '2026-12-23'
arxiv_updated: '2026-12-23'
summary: 特異 Hermitian 計量を許すと、Cao–Păun の条件だけでは対数的標準対の単射性は成り立たない。各 lc 中心への制限と乗数イデアルの形成が可換になる条件を用いて、正則凸 Kähler 多様体上で単射性を示す。
abstract_en: ''
summary_en: The paper tests a proposed extension of logarithmic injectivity to singular metrics. A counterexample motivates a restriction hypothesis on every log canonical center. With this hypothesis the authors prove injectivity both on cohomology and for higher direct images.
abstract_ja: 境界因子と計量の特異性が同時に現れる場合を扱う。切断による乗法の前後で、必要な二つのべきの乗数イデアルを lc 中心上で比較する。著者らは元の問いに対する反例を挙げ、高次順像に対する相対版と別の直線束の切断を使う場合も示す。
abstract_source_url: https://arxiv.org/abs/2612.39374
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.39374v1](https://arxiv.org/abs/2612.39374)
- **著者:** Chenghao Qing, Hongzhao Sun, Xiangyu Zhou
- **初回投稿日:** 2026-12-23
- **最終更新日:** 2026-12-23
- **主分類・副分類:** math.CV（主分類）、math.AG
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

単純正規交差因子 $D$ を持つ多様体で、直線束の切断を掛けてもコホモロジー類が消えないための条件を調べる。計量の特異性は乗数イデアルで記録する。

Cao–Păun は、境界に沿って計量を少し特異にしても乗数イデアルが変わらない場合を考えた。著者らは Example 5.5 で、この条件の下でも単射性が破れると述べる。

新しい条件は各 lc 中心で二つの操作を比較する。先に乗数イデアルを作ってから制限したものと、計量を制限してから作った乗数イデアルとの一致が鍵となる。

## 背景と問題設定

$X$ を正則凸 Kähler 多様体、$D$ を被約単純正規交差因子、$(F,h)$ を半正な曲率カレントを持つ直線束とする。lc 中心は $D$ の成分の交わりの既約成分である。Question 1.2 では $X$ はコンパクトであり、$D$ の標準切断が定める計量 $g\_0$ について

$$
\mathcal I(h)=\mathcal I(hg\_0^{1-\varepsilon})\qquad(0<\varepsilon<1)
$$

を仮定する。これが反例の対象となる条件 (S) である。

## 主結果

### lc 中心への制限（Theorem 1.3）

$0\ne s\in H^0(X,F^m)$ の $h^m$ ノルムが各コンパクト集合上で有界で、零点集合がどの lc 中心も含まないとする。各 lc 中心 $Z$ に対し $h|\_Z\not\equiv+\infty$ であり、$k=1,m+1$ について自然な制限により

$$
\mathcal I(h^k)\otimes\mathcal O\_Z=\mathcal I(h^k)\cdot\mathcal O\_Z=\mathcal I(h^k|\_Z)
$$

が成り立てば、すべての $q\ge0$ で次の写像は単射になる。

$$
H^q(X,K\_X(D)\otimes F\otimes\mathcal I(h))
\xrightarrow{\otimes s}
H^q(X,K\_X(D)\otimes F^{m+1}\otimes\mathcal I(h^{m+1})).
$$

$k=1$ に限った条件でも (S) より強いことを Remark 1.4 が指摘する。

### 高次順像（Theorem 1.5）

複素多様体から複素解析空間への固有な局所 Kähler 射 $\pi\colon X\to S$ では、上の仮定を局所的に課すと、両辺の $H^q(X,-)$ を $R^q\pi\_\ast $ に置き換えた層の写像も単射になる。

### 別の直線束による乗法（Theorem 1.6）

滑らかな計量を持つ直線束 $(M,h\_M)$ がある $b>0$ に対し $i\Theta\_{F,h}\ge b i\Theta\_{M,h\_M}$ を満たすとする。どの lc 中心上でも恒等的に消えない $M$ の非零切断を掛ける場合は、制限条件を $k=1$ にだけ課せばよい。行き先は $H^q(X,K\_X(D)\otimes F\otimes M\otimes\mathcal I(h))$ となる。

## 証明の見取り図

既知の Theorem 1.7 は乗数イデアルを含むコホモロジー類を消尽の各段階で調和な形式に対応させる。§3 で調和近似の強収束と留数写像が調和性を保つことを示す。§4 ではこれを $\bar\partial$ の $L^2$ 理論と帰納法に組み合わせる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.39374)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.39374v1) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Question 1.2、Theorems 1.3, 1.5, 1.6、Remark 1.4
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.39374v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
