---
layout: paper
title: Fino-Vezzoni conjecture in arbitrary dimension
title_ja: 任意次元でのFino–Vezzoni予想
authors: Shuwen Chen, Fangyang Zheng
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: In this paper, we prove the Fino-Vezzoni Conjecture in arbitrary dimension, namely, any compact complex manifold which admits a balanced Hermitian metric and a pluriclosed Hermitian metric must admit a K\"ahler metric. The two given metrics are allowed to be different. To prove it, we consider in the Aeppli class of the pluriclosed metric the average of the logarithm of the volume form, with respect to an arbitrary smooth probability volume form $\mu$, and show that its supremum is always equal to the logarithm of the supremum of the volume. We then choose a sequence of such $\mu$ and a sequence of nearly maximizing metrics, for which a suitable truncation has small exterior derivative with respect to a fixed metric. The key estimate is obtained by comparing the variation along a perturbed pluriclosed flow with a differential inequality for the logarithm of the trace. In the limit we obtain a closed positive $(1,1)$-current, whose absolutely continuous part has determinant
  bounded from below by a positive constant. The conjecture then follows from the theorems of Boucksom-Guedj-Lu and Chiose.
topic: differential-geometry
tags:
- positivity
arxiv_id: 2612.25977v1
arxiv_url: https://arxiv.org/abs/2612.25977
arxiv_submitted: '2026-12-16'
arxiv_updated: '2026-12-16'
summary: コンパクト複素多様体がbalanced計量とpluriclosed計量を別々にもつとき、Kähler計量は存在するか。著者らはAeppli類内の体積の変分を用いて、任意次元で肯定的に答える。
abstract_en: ''
summary_en: A compact complex manifold carrying a balanced metric and a possibly different pluriclosed metric admits a Kähler metric. The authors optimize a logarithmic volume functional in the Aeppli class of the second metric. The resulting current supplies the positivity needed to place the manifold in Fujiki’s class.
abstract_ja: 二種類のHermite計量が共存するという仮定から、閉正カレントで絶対連続部分の行列式に正の下界があるものを構成する。pluriclosed計量のAeppli類における体積上限の有限性と合わせて、多様体が藤木類に属することを導き、Kähler性を得る。
abstract_source_url: https://arxiv.org/abs/2612.25977
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.25977v1](https://arxiv.org/abs/2612.25977)
- **著者:** Shuwen Chen, Fangyang Zheng
- **初回投稿日:** 2026-12-16
- **最終更新日:** 2026-12-16
- **主分類・副分類:** math.DG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

Hermite計量の基本形式を $\omega$ とする。複素次元 $n$ で $d(\omega^{n-1})=0$ を満たす計量をbalanced計量、$\partial\bar\partial\omega=0$ を満たす計量をpluriclosed計量という。

一つの計量が両条件を満たせば、その計量はKählerである。FinoとVezzoniが問うたのは、二つの条件を異なる計量で満たす場合にも、多様体が何らかのKähler計量をもつかである。

著者らは体積を最大に近づける計量列から正カレントを取り出す。この極限の正値性を使うと、滑らかな最大化元の存在を仮定せずに結論を得られる。

## 背景と問題設定

次元3ではpluriclosed形式そのものを次数 $(n-2,n-2)$ の $\partial\bar\partial$ 閉形式として交点計算に使える。次元4以上では一般に $\partial\bar\partial(\omega^{n-2})$ は消えず、同じ議論を直接適用できない。

## 主結果

### Kähler計量の存在（Theorem 1）

コンパクト複素多様体 $M^n$ がbalanced計量 $h$ とpluriclosed計量 $g\_0$ をもてば、$M$ 上にKähler計量が存在する。与えられた $h$ や $g\_0$ 自身がKählerであるとは限らない。

### 体積上限と閉正カレント（Theorem 2）

$M$ を連結、$n\geq 2$ とし、$\int\_M\omega\_h^n=\int\_M(\operatorname{tr}\_h g\_0)\omega\_h^n=1$ と正規化する。$\omega\_0$ を $g\_0$ の基本形式とする。滑らかな実1形式 $a$ に対して $\omega\_g=\omega\_0+(da)^{1,1}>0$ と書ける計量の集合を $\mathcal H$ とおく。滑らかな正の確率体積形式 $\mu$ ごとに

$$
V=\sup\_{g\in\mathcal H}\int\_M\omega\_g^n<\infty,\qquad
\sup\_{g\in\mathcal H}\int\_M\log\frac{\omega\_g^n}{\mu}\thinspace \mu=\log V
$$

が成り立つ。さらに閉正 $(1,1)$ カレント $P$ が存在し、

$$
\int\_M P\wedge\omega\_h^{n-1}\leq\int\_M\omega\_0\wedge\omega\_h^{n-1},\qquad
(P\_{\mathrm{ac}})^n\geq\frac{V}{16}\omega\_h^n
$$

を満たす。後者は絶対連続部分の行列式に対するほとんど至る所での評価であり、最小固有値の一様下界までは与えない。

## 証明の見取り図

変形したpluriclosed流に沿う汎関数の変化から捩率を評価する。この評価のノルムは動く計量に依存するため、密度 $\mu$ を変えながらトレースの対数に対する微分不等式を組み合わせる。計量を切り詰めた後の外微分を固定計量で小さくし、極限で閉性を得る。

体積の有界性と正の非多重極質量からBoucksom・Guedj・Luの結果により $M$ は藤木類に属する。ここにpluriclosed計量の存在とChioseの定理を適用する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.25977)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.25977v1) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorems 1, 2
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.25977v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
