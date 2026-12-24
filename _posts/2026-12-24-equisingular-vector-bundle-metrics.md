---
layout: paper
title: Equisingular approximation of singular Hermitian metrics on vector bundles and its applications
title_ja: ベクトル束の特異エルミート計量の等特異近似と応用
authors: Yuta Watanabe
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
arxiv_abstract: We construct increasing sequences of singular Hermitian metrics approximating a given singular Hermitian metric on a holomorphic vector bundle and preserving the associated $L^2$-subsheaf. Locally, the approximations preserve Griffiths or Nakano semi-positivity. On compact complex manifolds, the error terms in the curvature lower bounds are uniformly bounded and converge to zero almost everywhere. As applications, we prove the surjectivity of the Hard Lefschetz map and an injectivity theorem on compact K\"ahler manifolds. Furthermore, we obtain a Hard Lefschetz isomorphism by identifying minimal-norm representatives with holomorphic forms parallel with respect to the singular Chern connection.
topic: several-complex-variables
tags:
- vector-bundles-sheaves
- positivity
- l2-methods
- multiplier-ideals-extension
arxiv_id: 2612.37722v1
arxiv_url: https://arxiv.org/abs/2612.37722
arxiv_submitted: '2026-12-22'
arxiv_updated: '2026-12-22'
summary: 特異エルミート計量を、局所二乗可積分な切断の層を保ったまま下から近似する。中野半正値の場合にはハード・レフシェッツ同型と切断による乗法の単射性を導く。
abstract_en: ''
summary_en: For a singular bundle metric, the sheaf of square-integrable germs records which sections can enter a cohomological argument. Watanabe preserves this sheaf throughout a monotone approximation. Control of the curvature errors against fixed representatives leads to a Lefschetz isomorphism and an injectivity result.
abstract_ja: 局所的な半正値性を保つ近似を貼り合わせ、大域的な曲率誤差をほとんど至る所で0に収束させる。特異チャーン接続について平行な正則形式を使い、最小ノルム代表に対応する部分空間を特定する。
abstract_source_url: https://arxiv.org/abs/2612.37722
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.37722v1](https://arxiv.org/abs/2612.37722)
- **著者:** Yuta Watanabe
- **初回投稿日:** 2026-12-22
- **最終更新日:** 2026-12-22
- **主分類・副分類:** math.CV（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

正則ベクトル束 $E$ の特異計量 $h$ を扱う際、近似計量に移るたびに二乗可積分な切断が変わると、同じ層のコホモロジーを比較できない。

著者はこの層 $\mathcal E(h)$ を固定し、解析集合の外で滑らかな計量による単調近似を構成する。大域的な曲率下界には誤差があるが、応用ではその一様収束を必要としない。

コンパクトケーラー多様体上では、レフシェッツ写像の各像に対して特異接続の意味で平行な原像を一意に選べる。

## 背景と問題設定

コンパクト複素 $n$ 次元多様体 $X$ にエルミート形式 $\omega$ を固定する。局所枠で $\psi=\log\det h^\ast $ とおくと、乗数イデアルから $Z\_m=V(\mathcal I(m\psi))$ が大域的に定まる。

## 主結果

### 等特異近似（Theorem 1.1）

グリフィス半正値な $h$ に対し、任意の正数列 $\delta\_m$ と十分大きい $m$ について、$X\setminus Z\_m$ 上滑らかな計量 $h\_m$ が存在する。ほとんど至る所で $h\_m\nearrow h$、$\mathcal E(h\_m)=\mathcal E(h)$ であり、固定計量 $h\_0$ を用いて

$$
\int\_X\Vert h-h\_m\Vert \_{h\_0}dV\_\omega\le\delta\_m,\qquad i\Theta\_{E,h\_m}\ge\_{\mathrm{Gri}}-\varepsilon\_m\omega\otimes\mathrm{Id}\_E
$$

となる。曲率評価は $X\setminus Z\_m$ 上で成立し、$0\le\varepsilon\_m\le C$ はほとんど至る所で0に収束する。中野半正値なら同じ下界を中野の意味でとれる。

### 一様評価（Theorem 1.3）

任意の $c>0$ で $\lbrace \nu(\psi,\cdot)\ge c\rbrace $ が有限集合であるか、局所的に $\psi=c\log\sum\_\ell|f\_\ell|^2+v$ と正則関数 $f\_\ell$、滑らかな $v$、定数 $c>0$ で書ければ $\varepsilon\_m=C/m$ とできる。

### 全射性（Theorem 1.4）

以下 $(X,\omega)$ はコンパクトケーラーとする。$h$ が中野半正値なら $0\le q\le n$ で

$$
\omega^q\wedge\bullet:H^0(X,\Omega\_X^{n-q}\otimes\mathcal E(h))\longrightarrow H^q(X,K\_X\otimes\mathcal E(h))
$$

は全射である。

### 同型を与える部分空間（Theorem 1.5）

始域をカレントの意味で $\partial\_{h,\mathrm{cur}}v=0$ を満たす正則形式に制限すると、上の写像は同型となる。

### 乗法による単射（Theorem 1.6）

$X$ が連結で、直線束 $(L,h\_L)$ は半正曲率とする。ある $b>0$ について $h\_L=e^{-\varphi}$ と書く各局所枠で $he^{b\varphi}$ が中野半正値なら、$\sup\_X|s|\_{h\_L}<\infty$ を満たす $0\ne s\in H^0(X,L)$ に対し

$$
H^q(X,K\_X\otimes\mathcal E(h))\xrightarrow{\times s}H^q(X,K\_X\otimes\mathcal E(h\otimes h\_L))
$$

は全ての $q\ge0$ で単射となる。

## 証明の見取り図

近似の中心と楕円体の変化を局所座標の重なりで一次まで合わせ、貼り合わせの曲率誤差を抑える。最小ノルム代表の直交性と単調性から強収束を得て、固定した代表に対する優収束で誤差項を処理する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.37722)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.37722v1) — §1, pp. 1–5
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.3–1.6
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.37722v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
