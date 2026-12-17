---
layout: paper
title: Irreducible log Calabi-Yau pairs
title_ja: 既約な対数的Calabi–Yau対
authors: Henri Guenancia
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: In this article, we are interested in log Calabi-Yau pairs $(X,D)$ with reduced boundary divisor $D$. We introduce a notion of irreducible pair in analogy with the classical case when $D=0$. We then investigate various geometric properties of such pairs, e.g. fundamental groups, rational connectedness, behavior under finite covers, slope stability of the logarithmic tangent bundle $T_X(-\log D)$, and then provide a variety of examples. Finally, we give an example of a pair $(X,D)$ with $X$ Fano and $\pi_1(X\setminus D)=\{1\}$ such that $T_X(-\log D)$ is not polystable.
topic: algebraic-geometry
tags:
- calabi-yau-geometry
- stability
- vector-bundles-sheaves
- fundamental-groups
- fano-varieties
arxiv_id: 2612.26317v1
arxiv_url: https://arxiv.org/abs/2612.26317
arxiv_submitted: '2026-12-16'
arxiv_updated: '2026-12-16'
summary: 対数微分形式を使って対数的Calabi–Yau対の既約性を定め、対数接束の安定性との関係を調べる。次元9以下で逆向きも示し、境界の補集合が単連結でも多重安定性を欠く例を構成する。
abstract_en: ''
summary_en: The paper uses global logarithmic forms to define two classes of irreducible pairs. Both give stable logarithmic tangent bundles, and in dimension at most nine stability detects these classes. Examples with simply connected complement show why the fundamental group alone cannot ensure polystability.
abstract_ja: 被約境界をもつ対について、対数形式の消滅や対数シンプレクティック形式による生成から、台の有理連結性と対数接束の傾き安定性を得る。有限被覆への振る舞いを調べるとともに、Fano多様体で補集合の基本群が自明でも対数接束がどのKähler類についても多重安定にならない例を与える。
abstract_source_url: https://arxiv.org/abs/2612.26317
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.26317v1](https://arxiv.org/abs/2612.26317)
- **著者:** Henri Guenancia
- **初回投稿日:** 2026-12-16
- **最終更新日:** 2026-12-16
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

標準束が自明なコンパクトKähler多様体では、接束の安定性が既約性を調べる手掛かりになる。反標準因子を境界に加えた場合には、接束の代わりに境界に接するベクトル場の層を考える。

著者は大域的な対数微分形式を使って二種類の既約性を定義する。どちらの場合にも対数接束は安定となり、台の多様体は射影的かつ有理連結となる。

他方、補集合の単連結性だけからは対数接束の多重安定性さえ従わない。この現象は台がFano多様体でも起こる。

## 背景と問題設定

$X$ を次元 $n\geq2$ のコンパクトKähler多様体、$D$ を空でない被約単純正規交差因子、$K\_X+D\sim0$ とする。Definition 1.1では $0<p<n$ に対して $H^0(X,\Omega\_X^p(\log D))=0$ となる対をICYと呼ぶ。$n=2m$ で対数シンプレクティック形式 $\sigma$ が存在し、

$$
\bigoplus\_{p=0}^{2m}H^0(X,\Omega\_X^p(\log D))=\mathbb C[\sigma]
$$

となる対をIHSと呼ぶ。

## 主結果

### 有理連結性と有限被覆（Theorem A）

ICYまたはIHSなら $X$ は有理連結な射影多様体で、$\pi\_1(X)=\lbrace 1\rbrace $ である。$\pi\_1(X\setminus D)$ の複素線形表現はすべて有限像をもつ。境界の外でエタールな有限被覆 $f\colon Y\to X$ に移っても、逆像を境界に取った対はICYまたはIHSとなる。

### 境界成分からの判定（Theorem B）

射影的な場合、$D=\sum\_iD\_i\in|-K\_X|$ の各成分が豊富で、$c\_1(D\_i)$ が $H^2(X,\mathbb R)$ で一次独立なら、対はICYである。

### 傾き安定性による特徴づけ（Theorem C）

ICYまたはIHSなら $T\_X(-\log D)$ は任意のKähler類について安定である。逆に、あるKähler類について安定であれば、$n\leq9$ のとき対はICYまたはIHSである。

### 単連結な補集合をもつ反例（Theorem D）

任意の $n\geq3$ において、$X$ がFanoで $\pi\_1(X\setminus D)=\lbrace 1\rbrace $ でありながら、$T\_X(-\log D)$ がどのKähler類に関しても多重安定でない対数的滑らかな対が存在する。

## 証明の見取り図

対数接束の安定性を用いて最大有理連結商を調べ、台の有理連結性を導く。逆向きの判定では対数接束に付随するホロノミー群の候補を半単純代数群の表現から調べる。この分類に依存する部分が次元制限の由来である。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.26317)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.26317v1) — §1, pp. 1–5
- **Introduction中で言及された主要結果:** Definition 1.1, Theorems A–D
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.26317v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
