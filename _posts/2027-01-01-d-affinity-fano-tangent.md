---
layout: paper
title: Smooth projective D-affine varieties are Fano
title_ja: D アフィンな滑らかな射影多様体の Fano 性と接束の正値性
authors: Shang Li
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: 'The celebrated Beilinson--Bernstein localization theorem implies that every flag variety in characteristic zero is D-affine. In this paper, we focus on the inverse: how far a smooth projective D-affine variety over $\mathbb{C}$ is from being a flag variety. We show that a smooth projective D-affine variety over $\mathbb{C}$ is Fano, and has a nef and big tangent bundle. The main techniques of our proof consist of reduction to positive characteristic and analysis of Azumaya structure of crystalline differential operators in positive characteristic.'
topic: algebraic-geometry
tags:
- fano-varieties
- positivity
- vector-bundles-sheaves
- positive-characteristic
arxiv_id: 2612.48455v1
arxiv_url: https://arxiv.org/abs/2612.48455
arxiv_submitted: '2026-12-30'
arxiv_updated: '2026-12-30'
summary: 複素数体上の滑らかな射影 D アフィン多様体は Fano で、接束はネフかつ巨大となる。微分作用素の大域生成を正標数に移し、余接ベクトルを分離する関数を構成する。
abstract_en: 'The celebrated Beilinson--Bernstein localization theorem implies that every flag variety in characteristic zero is D-affine. In this paper, we focus on the inverse: how far a smooth projective D-affine variety over $\mathbb{C}$ is from being a flag variety. We show that a smooth projective D-affine variety over $\mathbb{C}$ is Fano, and has a nef and big tangent bundle. The main techniques of our proof consist of reduction to positive characteristic and analysis of Azumaya structure of crystalline differential operators in positive characteristic.'
summary_en: ''
abstract_ja: 大域切断で準連接 D 加群を復元できるという条件から、射影化した接束の tautological 直線束の正値性を導く。さらに Albanese 写像を調べて Fano 性を得る。旗多様体を特徴付ける問題は Campana–Peternell 予想に帰着する。
abstract_source_url: https://arxiv.org/abs/2612.48455
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.48455v1](https://arxiv.org/abs/2612.48455)
- **著者:** Shang Li
- **初回投稿日:** 2026-12-30
- **最終更新日:** 2026-12-30
- **主分類・副分類:** math.AG（主分類）、副分類なし
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

標数零の旗多様体では、微分作用素の層に関する加群を大域切断から復元できる。Beilinson–Bernstein の局所化定理に由来するこの性質を D アフィン性という。

逆に滑らかな複素射影多様体が D アフィンなら、旗多様体にどこまで近いか。Li は接束の正値性と反標準束の豊富性を導く。

鍵は、正標数で結晶微分作用素の中心に余接束上の関数が現れることである。大域微分作用素の情報から、接束のネフ性を曲線上で判定できるようになる。

## 背景と問題設定

滑らかな射影多様体 $X$ の微分作用素の層を $\mathcal D\_X$ とする。任意の準連接左 $\mathcal D\_X$ 加群 $\mathcal F$ に対して

$$
H^i(X,\mathcal F)=0\quad(i\ge1),\qquad
\Gamma(X,\mathcal F)=0\Longrightarrow\mathcal F=0
$$

が成り立つことが D アフィン性である。標数零で知られている旗多様体の例がすべてかどうかが Question 1.1 である。

## 主結果

### 接束の巨大性、ネフ性と Fano 性（Theorem 1.2）

複素数体上の滑らかな射影 D アフィン多様体 $X$ では $T\_X$ は巨大かつネフであり、$-K\_X$ は豊富である。特に $X$ は有理連結である。

ネフな接束を持つ複素 Fano 多様体は有理等質多様体 $G/P$ になるという Campana–Peternell 予想を仮定すると、旗多様体という結論まで得られる。Introduction は Jiang–Li の証明案に言及し、この最後の含意を条件付きで述べている。

## 証明の見取り図

豊富な直線束 $L$ に対して $\mathcal D\_X\otimes\_{\mathcal O\_X}L^{-1}$ の非零大域切断をとる。最高次の記号から、ある $m>0$ で $H^0(X,\operatorname{Sym}^m T\_X\otimes L^{-1})\ne0$ を得て巨大性を示す。

ネフ性には右加群としての全射 $\Gamma(X,\mathcal D\_X)\otimes\_{\mathbb C}\mathcal O\_X\to\mathcal D\_X$ を使う。これを正標数のファイバー $Y$ の結晶微分作用素に移す。Frobenius 捻りを施した余接束上の Azumaya 代数の構造から、各非零余接ベクトルで消えない正次数の斉次関数を得る。従って $\mathcal O\_{\mathbb P\_Y(T\_Y)}(1)$ のある正の冪が大域生成される。曲線上の次数を特殊化で比較し、$T\_X$ のネフ性を得る。

最後に D アフィン性から $\operatorname{Alb}(X)=0$ を示す。Langer によるエタール基本群の自明性と Demailly–Peternell–Schneider の構造定理を合わせると、$X$ 自身が Fano ファイバーとなる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.48455)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.48455v1) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Question 1.1、Theorem 1.2、Conjecture 1.3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.48455v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
