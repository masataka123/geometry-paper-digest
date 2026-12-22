---
layout: paper
title: On the algebraic fundamental groups of complex algebraic surfaces of general type with $K_S^2<4χ(\mathcal{O}_S)$
title_ja: 標準因子の自己交点数が正則Euler標数の4倍未満の一般型曲面の代数的基本群
authors: Xiang Chen, Yifan Chen, Songbo Ling, Han Zhang
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: Let $S$ be a smooth minimal complex projective surface of general type. We prove that if $K_S^2<4\chi(\mathcal{O}_S)$, then either the algebraic fundamental group of $S$ is finite or there is a connected finite Galois \'etale cover $S'\to S$ and a fibration $S'\to B$ onto a smooth curve of positive genus inducing an isomorphism on algebraic fundamental groups. This settles a conjecture of Reid. We also prove that if the canonical map of $S$ is birational onto its image $\Sigma$ and $K_S^2<4p_g(S)+q(S)-12$, then the intersection of all quadrics through $\Sigma$ has a unique threefold component containing $\Sigma$, as conjectured by Reid.
topic: algebraic-geometry
tags:
- fundamental-groups
- birational-geometry
arxiv_id: 2612.32239v1
arxiv_url: https://arxiv.org/abs/2612.32239
arxiv_submitted: '2026-12-19'
arxiv_updated: '2026-12-19'
summary: 一般型極小曲面の数値条件から代数的基本群が有限となる場合を判定する。無限の場合には有限エタール被覆を経て、正の種数の曲線への射から基本群の同型を得る。
abstract_en: ''
summary_en: The authors separate surfaces below the Severi line according to the irregularity of their finite étale covers. In the infinite case a curve accounts for the algebraic fundamental group after passage to a cover. The proof uses a uniqueness statement for a threefold containing the canonical image.
abstract_ja: 滑らかな複素射影一般型極小曲面で標準因子の自己交点数が正則Euler標数の4倍を下回るとき、著者らはReidの基本群予想を解決する。証明の中で、標準像を通る二次超曲面の共通部分に関するもう一つの予想も扱う。
abstract_source_url: https://arxiv.org/abs/2612.32239
license_name: Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)
license_url: http://creativecommons.org/licenses/by-nc-nd/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.32239v1](https://arxiv.org/abs/2612.32239)
- **著者:** Xiang Chen, Yifan Chen, Songbo Ling, Han Zhang
- **初回投稿日:** 2026-12-19
- **最終更新日:** 2026-12-19
- **主分類・副分類:** math.AG（主分類）、副分類なし
- **ライセンス:** [Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)](http://creativecommons.org/licenses/by-nc-nd/4.0/)

## 要約

一般型曲面の数値的不等式が有限エタール被覆の取り方をどこまで制限するかを問う。対象は $K\_S^2<4\chi(\mathcal O\_S)$ を満たす滑らかな複素射影一般型極小曲面 $S$ である。

不正則な被覆があれば、Albanese写像を通じて曲線との関係が現れる。難しいのは、どの連結有限エタール被覆にも正則一次形式が存在しない場合である。

著者らは後者の場合に代数的基本群の有限性を示し、Reidの予想に答える。とくに幾何種数が零で標準因子の自己交点数が三の場合が含まれる。

## 背景と問題設定

$\pi\_1^{\mathrm{alg}}(S)$ は位相的基本群の副有限完備化である。すべての連結有限エタール被覆 $Y\to S$ に対して $q(Y)=h^1(Y,\mathcal O\_Y)=0$ となる条件を (N) と書く。従来は (N) のもとで $K\_S^2<3\chi(\mathcal O\_S)$ ならば群の位数が九以下と知られていた。

## 主結果

### 基本群の二分法（Theorem 1.1）

$K\_S^2<4\chi(\mathcal O\_S)$ のもとでは、次の二つのうちちょうど一方が成立する。

- (N) が成り立ち、$\pi\_1^{\mathrm{alg}}(S)$ は有限である。

- 連結有限Galoisエタール被覆 $S'\to S$ と、正の種数の滑らかな射影曲線への連結ファイバーを持つ全射 $S'\to B$ が存在し、$\pi\_1^{\mathrm{alg}}(S')\simeq\pi\_1^{\mathrm{alg}}(B)$ を誘導する。

### 標準像を通る二次式（Theorem 1.2）

標準写像が像 $\Sigma$ への双有理写像で、$K\_S^2<4p\_g(S)+q(S)-12$ とする。$\Sigma$ を含むすべての二次超曲面の共通部分には、$\Sigma$ を含む三次元既約成分がただ一つある。

### 幾何種数零の場合（Corollary 1.3）

$p\_g(S)=0$、$K\_S^2=3$ なら代数的基本群は有限となる。位相的基本群の有限性はこれより強い問題として残る。

## 証明の見取り図

標準像を余次元二の一般線形空間で切り、得られた点を通る二次式が各点の近くで滑らかな曲線を切り出すことを使う。(N) のもとで高次数のGaloisエタール被覆に移り、標準写像が双有理なら三次元成分の結果を適用する。双有理でない場合には標準像の有理性を使い、一様Jordan定理を介して次数が有界な被覆の一次ホモロジーの有限性に帰着する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.32239)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.32239v1) — §1, pp. 1–2
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.2, Corollary 1.3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.32239v1
- **確認したライセンス:** [Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)](http://creativecommons.org/licenses/by-nc-nd/4.0/)
- **source\_scope:** Abstract and Introduction
