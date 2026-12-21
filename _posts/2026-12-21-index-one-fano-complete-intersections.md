---
layout: paper
title: K-stability of Fano 3-fold weighted complete intersections of index 1
title_ja: 指数1の重み付き完全交差Fano三次元多様体のK安定性
authors: Yuki Morita
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: We establish K-stability for all members of the 66 remaining families of well-formed and quasi-smooth Fano 3-fold weighted complete intersections of codimension two and index one. Combined with previously known results, this shows that every well-formed and quasi-smooth Fano 3-fold weighted complete intersection of index one is K-stable, which gives an affirmative answer to Question 83 of Guerreiro-Okada (arXiv:2508.13025).
topic: algebraic-geometry
tags:
- fano-varieties
- k-stability
arxiv_id: 2612.29089v1
arxiv_url: https://arxiv.org/abs/2612.29089
arxiv_submitted: '2026-12-17'
arxiv_updated: '2026-12-17'
summary: 指数1の重み付き完全交差Fano三次元多様体について、余次元2で未解決だった66族の全メンバーのK安定性を示す。局所的な安定性閾値の評価により、特殊なメンバーも含めた判定を得る。
abstract_en: ''
summary_en: The remaining codimension-two families lack the birational rigidity used in earlier arguments. Morita estimates local stability thresholds by passing from a threefold to a surface and then to a curve. This completes the index-one classification without a generality assumption on the member.
abstract_ja: well-formedかつ準滑らかという条件のもとで、指数1の重み付き完全交差Fano三次元多様体はすべてK安定である。余次元2のうち双有理剛性を使えない族について、曲面と曲線上の線形系に沿ってデルタ不変量を評価する。
abstract_source_url: https://arxiv.org/abs/2612.29089
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.29089v1](https://arxiv.org/abs/2612.29089)
- **著者:** Yuki Morita
- **初回投稿日:** 2026-12-17
- **最終更新日:** 2026-12-17
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

Fano多様体のK安定性はKähler–Einstein計量の存在問題に由来する。重み付き完全交差では、重みと次数を固定しても方程式の選び方で特異点や部分多様体の配置が変わる。

指数1、余次元2の三次元の場合には85族がある。滑らかな $X\_{2,3}\subset\mathbb P^5$ の族と双有理剛性をもつ18族では、すでに全メンバーについてK安定性が知られていた。

残る66族では双有理剛性とアルファ不変量の下界を組み合わせる議論が適用できない。著者は各点でデルタ不変量を直接評価する方法を採る。

## 主結果

### 余次元2の残る66族（Theorem 1.1）

上記66族のいずれに属する $X$ も、well-formedかつ準滑らかならK安定である。ここで判定に使う量は $X$ 上の素因子とその双有理モデル上の素因子 $E$ に対する

$$
\delta(X)=\inf\_E\frac{A\_X(E)}{S\_X(E)},\qquad
S\_X(E)=\frac{1}{\operatorname{vol}(-K\_X)}
\int\_0^\infty\operatorname{vol}(-K\_X-tE)\thinspace dt
$$

である。$A\_X(E)$ は対数的食い違い係数である。既知の判定法によれば、K安定性は $\delta(X)>1$ と同値である。

### 全余次元での結論（Corollary 1.2）

既知の超曲面、余次元2の残りの族、余次元3の $X\_{2,2,2}\subset\mathbb P^6$ の結果と合わせると、指数1のwell-formedかつ準滑らかな重み付き完全交差Fano三次元多様体はすべてK安定となる。これがGuerreiro–OkadaのQuestion 83への肯定的な答えである。

## 証明の見取り図

$p\in X$ を通る準滑らかな素因子 $S$ を選び、反標準線形系を $S$ に沿う消滅次数でフィルター付けする。Abban–Zhuangの随伴型不等式は、中心が $p$ を含む因子に限った $\delta\_p(X)$ を、$A\_X(S)/S\_X(S)$ と $S$ 上に誘導された多重次数付き線形系の局所閾値の小さい方で下から抑える。旗 $p\in C\subset S\subset X$ に沿って繰り返すことで、曲面と曲線上の評価に帰着する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.29089)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.29089v1) — §1, pp. 2–4
- **Introduction中で言及された主要結果:** Theorem 1.1、Corollary 1.2
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.29089v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
