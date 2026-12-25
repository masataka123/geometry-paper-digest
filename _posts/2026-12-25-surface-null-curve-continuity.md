---
layout: paper
title: 'Continuity of Monge--Ampère potentials in semipositive big classes: dimension two'
title_ja: 半正かつ巨大な類の Monge–Ampère ポテンシャルの連続性と曲面
authors: Quang-Tuan Dang, Lei Zhang, Bin Zhou
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
- math.DG
arxiv_abstract: Let \(X\) be a compact K\"ahler surface, and let \(\theta\) be a smooth closed semipositive real \((1,1)\)-form with \(\int_X\theta^2>0\). We give a proof of global continuity for Monge--Amp\`ere potentials with $L^p$ densities, $p>1$, by constructing a local barrier along the null curves of $\theta$. As a consequence, the $\theta$-plurisubharmonic envelope of every continuous obstacle is continuous.
topic: several-complex-variables
tags:
- monge-ampere-equations
- pluripotential-theory
- positivity
arxiv_id: 2612.40702v1
arxiv_url: https://arxiv.org/abs/2612.40702
arxiv_submitted: '2026-12-24'
arxiv_updated: '2026-12-24'
summary: 半正な背景形式が退化する曲線上で Monge–Ampère 方程式の解の連続性をどう示すか。コンパクト Kähler 曲面で曲線の交点行列から局所障壁を作り、連続な障害関数の包絡にも大域的な連続性を得る。
abstract_en: Let \(X\) be a compact K\"ahler surface, and let \(\theta\) be a smooth closed semipositive real \((1,1)\)-form with \(\int_X\theta^2>0\). We give a proof of global continuity for Monge--Amp\`ere potentials with $L^p$ densities, $p>1$, by constructing a local barrier along the null curves of $\theta$. As a consequence, the $\theta$-plurisubharmonic envelope of every continuous obstacle is continuous.
summary_en: ''
abstract_ja: 滑らかな閉半正実 (1,1) 形式の自己交点数が正であれば、指数が 1 より大きい可積分密度に対応する正規化解は曲面全体で連続となる。零曲線の収縮を局所的に利用するため、背景形式が大域的に Kähler 形式の引き戻しであるとの仮定を要しない。
abstract_source_url: https://arxiv.org/abs/2612.40702
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.40702v1](https://arxiv.org/abs/2612.40702)
- **著者:** Quang-Tuan Dang, Lei Zhang, Bin Zhou
- **初回投稿日:** 2026-12-24
- **最終更新日:** 2026-12-24
- **主分類・副分類:** math.CV（主分類）、math.DG
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

複素 Monge–Ampère 方程式の背景形式が半正のとき、その類の豊富な部分での連続性だけでは、退化する曲線上で解がどのように振る舞うかは分からない。

著者らは曲面上で背景形式の積分が零になる曲線に注目する。これらの曲線上で消える連続な障壁を作り、収縮先の局所的な近似を利用する。

Qin の滑らかな近似定理からも曲面の場合の結論が従う。本論文は曲面の交点理論を使う直接証明を与え、解の連続性と包絡の連続性を結び付ける。

## 背景と問題設定

コンパクト Kähler 曲面 $(X,\omega)$ で、滑らかな閉実 $(1,1)$ 形式 $\theta$ が $\theta\ge0$、$\int\_X\theta^2>0$ を満たすとする。$dd^c=i\partial\bar\partial$ とする。非 Kähler 軌跡 $E$ は $\int\_C\theta=0$ となる曲線 $C$ の合併である。半正性により $\theta$ はその接方向で消える。

## 主結果

### 正規化解と包絡の連続性（Theorem 1.1）

$1<p<\infty$、$0\le F\in L^p(X,\omega^2)$、$\int\_X F\omega^2=\operatorname{Vol}([\theta])$ とする。このとき

$$
\langle(\theta+dd^c\varphi)^2\rangle=F\omega^2,\quad
\varphi\in\operatorname{PSH}(X,\theta),\quad\sup\_X\varphi=0
$$

の解は $X$ 全体で連続である。左辺は非多重極積である。

また任意の $h\in C^0(X,\mathbb R)$ に対し、$h$ 以下の $\theta$ 多重劣調和関数の上限を上半連続正則化した包絡 $P\_\theta(h)$ も $X$ 全体で連続になる。

## 証明の見取り図

負定値な交点行列を使い、解消上の例外曲線の連結な配置 $Y$ の近くで、有効因子の切断のノルムの二乗を小さな正のべきに取る。こうして $q\ge0$、$q|\_Y=0$、$dd^c q\ge\theta$ となる連続関数を作る。形式は解消への引き戻しで読む。

$\varphi+q$ が多重劣調和になるので、Grauert の収縮と局所延長定理を用いて近傍で滑らかな減少近似を得る。Lemma 2.1 の一様収束と Lemma 2.3 を組み合わせて $Y$ 上の連続性を示す。包絡への移行では、障害関数との接触集合上での測度の等式を使う。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.40702)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.40702v1) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Theorem 1.1、Lemma 2.1、Proposition 2.2、Lemma 2.3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.40702v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
