---
layout: paper
title: Algebraic approximation of minimal Kähler varieties
title_ja: 極小コンパクトKähler多様体の代数的近似
authors: Christopher Hacon, Pengchao Wang
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: We show that if $X$ is a normal compact K\"ahler variety with canonical singularities and nef canonical divisor, then $X$ admits an algebraic approximation. We also show the existence of a thirteen-dimensional compact K\"ahler variety with log canonical singularities and trivial canonical bundle which has no algebraic approximation.
topic: algebraic-geometry
tags:
- minimal-model-program
- singularities
- hodge-theory
arxiv_id: 2612.29544v1
arxiv_url: https://arxiv.org/abs/2612.29544
arxiv_submitted: '2026-12-17'
arxiv_updated: '2026-12-17'
summary: 標準特異点をもち標準因子がネフな正規コンパクトKähler空間に対し、射影的なファイバーが稠密な局所自明変形を構成する。対数的標準特異点まで許すと、標準束が自明でも近似できない例がある。
abstract_en: We show that if $X$ is a normal compact K\"ahler variety with canonical singularities and nef canonical divisor, then $X$ admits an algebraic approximation. We also show the existence of a thirteen-dimensional compact K\"ahler variety with log canonical singularities and trivial canonical bundle which has no algebraic approximation.
summary_en: ''
abstract_ja: 極小Kähler空間に関するPeternellの予想を標準特異点の場合に示す。標準層の反射冪が射影的な底から来る場合には底への射も保てる。一方、対数的標準特異点をもつ13次元の例では、どの小変形にも射影的なファイバーが現れない。
abstract_source_url: https://arxiv.org/abs/2612.29544
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.29544v1](https://arxiv.org/abs/2612.29544)
- **著者:** Christopher Hacon, Pengchao Wang
- **初回投稿日:** 2026-12-17
- **最終更新日:** 2026-12-17
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

コンパクトKähler空間 $X$ を射影多様体の極限として表せるか。一般の高次元ではVoisinの反例があるが、極小モデルに限ればどうかというのがPeternellの問いである。

著者らは標準特異点をもつ場合に、特異点の局所解析型を変えずに射影的なファイバーを稠密にする。標準因子の倍数で定まる射を変形後にも残すことが鍵になる。

一方、特異点の仮定を緩めると、近似そのものが失敗する。二つの結果は極小性に加えて特異点の種類が重要であることを示す。

## 主結果

### 強い代数的近似（Theorem 1.2）

正規コンパクトKähler空間 $X$ が標準特異点をもち $K\_X$ がネフなら、滑らかな解析的芽 $(S,0)$ 上の固有平坦な局所自明変形 $\pi:\mathcal X\to(S,0)$ で、$\mathcal X\_0\simeq X$ かつ射影的なファイバーを与える点が十分小さい底に稠密となるものが存在する。

### 対数的標準特異点での反例（Theorem 1.3）

対数的標準特異点をもち $\omega\_X\simeq\mathcal O\_X$ である13次元の正規コンパクトKähler空間で、任意の固有平坦変形において十分近いファイバーがすべて非射影的となる例が存在する。

### 底への射を保つ近似（Theorem 1.4）

標準特異点をもつ正規コンパクトKähler空間から正規射影多様体への連結ファイバーをもつ全射 $f:X\to Z$ を考える。ある正整数 $r$ と $Z$ 上の直線束 $L$ に対し

$$
\omega\_X^{[r]}=(\omega\_X^{\otimes r})^{\vee\vee}\simeq f^\ast L
$$

ならば、強い局所自明な代数的近似を $F:\mathcal X\to Z$ が $F|\_{\mathcal X\_0}=f$ を満たすように取れる。

## 証明の見取り図

Kähler類との縮約で垂直方向の反射的多重ベクトル場を構造層の高次順像と結び付ける。$H^2(X,\mathbb C)\to H^2(X,\mathcal O\_X)$ の全射性により貼り合わせの障害を消し、底への射を保つ変形を作る。底の射影性とファイバー積分を使い、稠密なパラメータで解消上の有理Kähler類を得る。アバンダンス定理により $K\_X$ が半豊富となる場合にこの構成を適用する。

反例では剛直なCalabi–Yau錐特異点を使って小変形を局所自明に制限する。射影的な変形を仮定すると偏極をもたない有理Hodge構造が現れ、矛盾する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.29544)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.29544v1) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Definition 1.1、Theorems 1.2–1.4
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.29544v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
