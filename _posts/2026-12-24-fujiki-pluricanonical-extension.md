---
layout: paper
title: 'Matsumura''s extension problem for pluricanonical forms in Kähler families II: Fujiki one-parameter degeneration case'
title_ja: 藤木型の一変数退化における多重標準形式の延長
authors: Jian Chen, Sheng Rao, Kai Wang
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
- math.CV
arxiv_abstract: Continuing our previous work, we combine pluripotential theory with the K\"ahler minimal model program to prove that, for a Fujiki one-parameter degeneration with relatively nef canonical bundle, the restriction maps for pluricanonical bundles are surjective in every cohomological degree after shrinking the base. In particular, this gives an affirmative answer to Matsumura's extension problem for pluricanonical sections in K\"ahler one-parameter degenerations. For a K\"ahler one-parameter degeneration, we also prove that the canonical bundle of the total space is relatively semiample near the central fiber if it is nef on each irreducible component of the central fiber and abundant on one smooth fiber. Combined with OpenAI's announced results on the K\"ahler abundance conjecture, this also gives an affirmative answer to Matsumura's problem.
topic: algebraic-geometry
tags:
- multiplier-ideals-extension
- positivity
- minimal-model-program
- pluripotential-theory
arxiv_id: 2612.37333v1
arxiv_url: https://arxiv.org/abs/2612.37333
arxiv_submitted: '2026-12-22'
arxiv_updated: '2026-12-22'
summary: 藤木型の一変数退化で標準束が相対ネフなら、中心ファイバーへの多重標準束の制限写像は全コホモロジー次数で全射になる。ケーラー退化の場合には相対半豊富性の判定法も与える。
abstract_en: Continuing our previous work, we combine pluripotential theory with the K\"ahler minimal model program to prove that, for a Fujiki one-parameter degeneration with relatively nef canonical bundle, the restriction maps for pluricanonical bundles are surjective in every cohomological degree after shrinking the base. In particular, this gives an affirmative answer to Matsumura's extension problem for pluricanonical sections in K\"ahler one-parameter degenerations. For a K\"ahler one-parameter degeneration, we also prove that the canonical bundle of the total space is relatively semiample near the central fiber if it is nef on each irreducible component of the central fiber and abundant on one smooth fiber. Combined with OpenAI's announced results on the K\"ahler abundance conjecture, this also gives an affirmative answer to Matsumura's problem.
summary_en: ''
abstract_ja: 中心ファイバーに単純正規交叉を許し、多重標準切断に関する松村の延長問題を扱う。有限基底変換後にケーラーモデルを構成し、中心ファイバー上でルロン数が消える計量を得て高次順像のねじれを排除する。
abstract_source_url: https://arxiv.org/abs/2612.37333
license_name: Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)
license_url: http://creativecommons.org/licenses/by-sa/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.37333v1](https://arxiv.org/abs/2612.37333)
- **著者:** Jian Chen, Sheng Rao, Kai Wang
- **初回投稿日:** 2026-12-22
- **最終更新日:** 2026-12-22
- **主分類・副分類:** math.AG（主分類）、math.CV
- **ライセンス:** [Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)](http://creativecommons.org/licenses/by-sa/4.0/)

## 要約

中心ファイバー上の多重標準形式が全空間に延長するかという問いは、滑らかな族の中心に特異なファイバーを許すと難しくなる。

著者らは、ケーラー族と基底上で双有理型同値な藤木型の族まで対象を広げる。標準束の相対ネフ性の下で、切断だけでなく高次コホモロジー類も延長できる。

別の議論では、中心ファイバーの各成分でのネフ性と、一つの滑らかなファイバーでの数値次元に関する仮定から相対半豊富性を導く。

## 背景と問題設定

円板への固有全射 $\pi:\mathcal X\to\Delta$ は連結ファイバーをもち、全空間は連結複素多様体とする。原点外では滑らかで、$X\_0$ は単純正規交叉因子である。延長の対象は全空間の標準束の冪を $X\_0$ に制限した束のコホモロジーである。

## 主結果

### 全次数での延長（Theorem 1.2）

藤木型の一変数退化で $K\_{\mathcal X}$ が $\pi$ ネフなら、原点の周りで円板を縮めると全ての $m\ge1$、$q\ge0$ について

$$
H^q(\mathcal X,K\_{\mathcal X}^{\otimes m})\longrightarrow H^q(X\_0,K\_{\mathcal X}^{\otimes m}|\_{X\_0})
$$

が全射になる。$q=0$ が切断の延長に当たる。

### 相対半豊富性（Theorem 1.5）

ケーラー退化で $X\_0=\sum\_iD\_i$ とする。各 $K\_{\mathcal X/\Delta}|\_{D\_i}$ がネフで、ある $\xi\ne0$ について $\kappa(X\_\xi,K\_{X\_\xi})=\nu(X\_\xi,K\_{X\_\xi})$ と仮定する。縮小後、ある $d\ge1$ で $K\_{\mathcal X}^{\otimes d}$ は相対生成され、$K\_{\mathcal X}$ は滑らかな半正曲率計量をもつ。全ての $R^q\pi\_\ast K\_{\mathcal X}^{\otimes m}$ は局所自由となり、切断の延長も従う。

## 証明の見取り図

有限基底変換後に極小モデル理論を用い、共通解消上で相対標準束の引き戻しが一致するケーラーモデルを作る。複素モンジュ・アンペール方程式から中心ファイバー上でルロン数が消える半正曲率計量を構成し、松村のねじれ消滅定理と Wells の単射定理を使う。第一の定理のこの証明は、序論が別の経路として挙げる OpenAI の豊富性予想に関する発表に依存しない。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.37333)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.37333v1) — §1, pp. 1–5
- **Introduction中で言及された主要結果:** Theorems 1.2, 1.5, Propositions 1.3, 1.4
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.37333v1
- **確認したライセンス:** [Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)](http://creativecommons.org/licenses/by-sa/4.0/)
- **source\_scope:** Abstract and Introduction
