---
layout: paper
title: Termination and finiteness of log canonical MMPs with an ample divisor in the boundary
title_ja: 境界に豊富な因子を含む対数標準対の極小モデルプログラム
authors: Zhengyu Hu, Zihao Huang
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: Let $(X,\Delta)$ be a log canonical (lc) pair projective over a normal quasi-projective variety $Z$ over $\mathbb{C}$. We allow $\mathbb{R}$-boundaries and non-$\mathbb{Q}$-factorial $X$. If $\Delta$ contains an effective $\mathbb{R}$-Cartier divisor ample over $Z$, then every $(K_X+\Delta)$-minimal model program (MMP) over $Z$ terminates. The lengths are uniformly bounded and only finitely many sequences occur. For special termination we use adjunction to finite covers of lc centers. As a consequence, for any lc pair $(X,B)$ projective over $Z$, every $(K_X+B)$-MMP over $Z$ with scaling of a relatively ample $\mathbb{R}$-Cartier divisor terminates. Only finitely many sequences occur as the scaling class varies in a compact subset of $\operatorname{Amp}(X/Z)$. Let $X$ be a normal projective variety and $\mathcal{K}\subset N^1(X)$ a compact set such that for each $[D]\in\mathcal{K}$, $-K_X+sD$ is big for some $s\in\mathbb{R}$. For fixed $\varepsilon>0$, the $(K_X+B)$-MMPs
  of $\varepsilon$-lc pairs with $[K_X+B]\in\mathcal{K}$ have uniformly bounded length and yield only finitely many marked models and marked Mori fiber spaces. If $\mathcal{K}$ is a rational polytope and such pairs exist, the same holds for all $D$-MMPs on a rational subpolytope containing a neighborhood of the closure of these adjoint classes in $\mathcal{K}$. We give finite polyhedral decompositions for this subpolytope and for polytopes of scaling classes.
topic: algebraic-geometry
tags:
- minimal-model-program
- singularities
- birational-geometry
arxiv_id: 2612.37599v1
arxiv_url: https://arxiv.org/abs/2612.37599
arxiv_submitted: '2026-12-22'
arxiv_updated: '2026-12-22'
summary: 境界に相対的に豊富な有効因子を含む対数標準対では、極小モデルプログラムの長さが一様に抑えられ、可能な列も有限となる。スケーリングに用いる類を動かす場合の壁も記述する。
abstract_en: ''
summary_en: A bound on the length of a minimal model program leaves open how many different first steps are possible. Hu and Huang control both quantities when the boundary contains an ample part. Their results also describe how the available sequences vary across a polytope of scaling classes.
abstract_ja: 実係数の境界を許し、元の多様体の有理分解性を仮定せずに停止と有限性を証明する。豊富錐内のコンパクト集合でスケーリングの類を動かすとき、全ての選択を合わせても現れる列は有限個である。
abstract_source_url: https://arxiv.org/abs/2612.37599
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.37599v1](https://arxiv.org/abs/2612.37599)
- **著者:** Zhengyu Hu, Zihao Huang
- **初回投稿日:** 2026-12-22
- **最終更新日:** 2026-12-22
- **主分類・副分類:** math.AG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

極小モデルプログラムがどの選び方でも停止することと、選べる列が有限個であることには差がある。滑らかな曲面でも長さに上界がありながら最初に縮約できる曲線が無限にある例が存在する。

著者らは境界に豊富な部分を含む対数標準対について、停止までの長さと列の総数の両方を制御する。

スケーリング付きの場合は、境界自体に豊富な部分を要求する必要がない。スケーリングの方向をどの範囲で動かすかが有限性に関わる。

## 背景と問題設定

複素数体上で $Z$ を正規準射影多様体、$X\to Z$ を射影射とする。対数標準対の境界は実係数でよく、$X$ が $\mathbb Q$ 分解的であるとは仮定しない。

## 主結果

### 全ての列の停止（Theorem 1.1）

$(X,\Delta)$ が対数標準で、$Z$ 上豊富な実カルティエ因子 $A$ が $\Delta\ge A\ge0$ を満たすとする。全ての $Z$ 上の $(K\_X+\Delta)$ 極小モデルプログラムは $(X/Z,\Delta)$ のみに依存する $N$ ステップ以内に停止し、列も有限個である。単に $\Delta$ と $K\_X+\Delta$ が巨大であるだけでは最初のフリップが無限通りありうる。

### スケーリングの方向（Theorem 1.3）

対数標準対 $(X,B)$ とコンパクト集合 $H\subset\mathrm{Amp}(X/Z)$ に対し、$\alpha$ をスケーリングの類とする列の集合を $\Sigma(\alpha)$ とする。$\bigcup\_{\alpha\in H}\Sigma(\alpha)$ は有限で、$H$ が多面体なら有限分割の各セルの相対内部で $\Sigma(\alpha)$ は一定である。

### 随伴類を動かす場合（Theorem 1.4）

正規射影多様体 $X$ 上で、ある実数 $s$ に対し $-K\_X+sD$ が巨大となる類 $[D]$ の集合を $C\_X$ とする。$\varepsilon>0$ とコンパクト集合 $\mathcal K\subset C\_X$ を固定する。$[K\_X+B]\in\mathcal K$ を満たす $\varepsilon$ 対数標準対では、列の長さは一様有界で、標識付きモデルと森ファイバー空間は有限個である。有理多面体の場合、対象の随伴類が存在すればその閉包の相対近傍を含む部分多面体で列を有限個の有理超平面により分類できる。

## 証明の見取り図

列をdlt修正に持ち上げ、対数標準中心の有限被覆に随伴を適用して特殊停止を扱う。各段階での選択肢の有限性を停止と組み合わせる。随伴類の議論では、巨大なklt境界の多面体に対する標識付きモデルの有限性を用いる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.37599)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.37599v1) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.3, 1.4, Corollary 1.2
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.37599v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
