---
layout: paper
title: Good minimal models and termination with scaling for compact Kähler pairs
title_ja: コンパクトケーラー対の良い極小モデルとスケーリングの停止
authors: Zhengyu Hu, Kefeng Liu
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: The good divisorial Zariski decomposition (GZD) asserts that if $(X,B)$ is a log smooth compact K\"ahler pair with boundary $\mathbb{Q}$-divisor $B$ and $K_X+B$ is pseudoeffective, then on some modification $\mu\colon W\to X$ the divisorial Zariski decomposition $\mu^*(K_X+B)\sim_{\mathbb{Q}} P+N$ has semiample positive part $P$. This was proved by OpenAI in a preprint. Assuming (GZD), we prove that a log canonical pair $(X,B)$ on a normal compact K\"ahler space has a good minimal model or a Mori fibre space. We also prove that any minimal model program for $K_X+B$ with K\"ahler scaling terminates if $(X,B)$ is a divisorial log terminal pair and $X$ is globally strongly $\mathbb{Q}$-factorial. In both results the boundary $B$ may have real coefficients.
topic: algebraic-geometry
tags:
- minimal-model-program
- birational-geometry
- singularities
arxiv_id: 2611.41013v1
arxiv_url: https://arxiv.org/abs/2611.41013
arxiv_submitted: '2026-11-30'
arxiv_updated: '2026-11-30'
summary: 良い因子Zariski分解の定理を入力として、コンパクトケーラー空間上の対数標準対に良い極小モデルまたは森ファイバー空間を構成する。dlt対ではケーラー類によるスケーリング付き極小モデルプログラムの停止も示す。
abstract_en: ''
summary_en: Hu and Liu ask what a good divisorial decomposition implies for a Kähler pair with real boundary. They pass from rational to real coefficients through a decomposition of the weight space of a log canonical ring. This leads both to good models and to termination for every program satisfying their scaling hypotheses.
abstract_ja: 有理境界に対する半豊富な正部分の存在から、実係数の境界を扱う極小モデル理論へ進む。nefな対数標準因子については、射影空間上の豊富な実因子の引き戻しという形まで得られる。
abstract_source_url: https://arxiv.org/abs/2611.41013
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2611.41013v1](https://arxiv.org/abs/2611.41013)
- **著者:** Zhengyu Hu, Kefeng Liu
- **初回投稿日:** 2026-11-30
- **最終更新日:** 2026-11-30
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

コンパクトケーラー空間の双有理幾何では、射影多様体上で使う曲線との交点だけでは垂直因子の係数を捉えきれない。著者らはこの問題を解きながら、対数標準対の極小モデルとスケーリング付きプログラムの停止を扱う。

前提となる良い因子Zariski分解（GZD）は、対数滑らかな有理境界で $K\_X+B$ が擬有効なら、変更 $\mu$ 上で $\mu^\ast(K\_X+B)\sim\_{\mathbb Q}P+N$ の正部分 $P$ を半豊富に取れるという主張である。論文はOpenAIの先行プレプリントのこの結果を入力とする。

## 背景と問題設定

有理係数に対して得られた分解を、実境界を動かしても使える形にする必要がある。著者らは対数標準環の重みを使い、係数空間を有理多面体に分ける。

## 主結果

### 良い極小モデルまたは森ファイバー空間（Theorem 1.1）

正規コンパクトケーラー空間上のlc対には、良い極小モデルまたは森ファイバー空間が存在し、到達する空間もコンパクトケーラーである。dltの場合は元の空間からの写像を双有理収縮に取れる。

### nefな場合の豊富性（Corollary 1.2）

$K\_X+B$ がnefならば、正規射影多様体への収縮 $g:X\to Z$ と豊富な実因子 $H$ が存在し、
$$
K\_X+B\sim\_{\mathbb R}g^\ast H
$$
となる。有理境界ならば、ある正の整数倍がCartierかつ基点自由である。

### スケーリングの停止（Theorem 1.3）

空間が大域的に強く $\mathbb Q$-因子分解的で対がdltとする。$c\_1(K\_X+B)+\omega$ がnefとなるケーラー類 $\omega$ でスケーリングすると、どの選択のプログラムも停止する。擬有効なら良い極小モデルに、それ以外なら森ファイバー空間に達する。

## 証明の見取り図

GZDから環の有限生成性を介して各多面体上で実係数の分解を得る。等次元化の後、ファイバー成分のGauduchon次数で垂直因子を比較する。十分小さい二つの連続するスケーリング係数でモデルを照合することで、既に極小となった段階を特定する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2611.41013)
- **Introduction:** [PDF](https://arxiv.org/pdf/2611.41013v1) — §1のGZD、主定理および証明方針。
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.3、Corollary 1.2。
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2611.41013v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
