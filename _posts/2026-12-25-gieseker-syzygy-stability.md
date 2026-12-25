---
layout: paper
title: Stability of syzygy bundles of Gieseker stable sheaves on surfaces
title_ja: 曲面上の Gieseker 安定層のシジジー束の安定性
authors: Soham Mondal
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: Let $E$ be a torsion-free sheaf on a smooth complex projective surface with an ample divisor $H$. We prove that the syzygy bundle of $E(m)$ is slope (semi)stable for all large $m$ if and only if $E$ is Gieseker (semi)stable. For large $m$ this gives a closed immersion of moduli spaces of stable sheaves. We also give counterexamples to a theorem of Misra and Ray.
topic: algebraic-geometry
tags:
- stability
- vector-bundles-sheaves
- moduli
arxiv_id: 2612.40463v1
arxiv_url: https://arxiv.org/abs/2612.40463
arxiv_submitted: '2026-12-24'
arxiv_updated: '2026-12-24'
summary: 滑らかな射影曲面上で高次の捻りをとると、評価写像の核の傾き安定性は元の層の Gieseker 安定性と同値になる。階数と Chern 類を固定して捻りの下限を一様にとり、安定層のモジュライ空間の閉埋め込みを得る。
abstract_en: ''
summary_en: The kernel of evaluation encodes a polynomial stability condition on the original sheaf through ordinary slope stability. Mondal obtains a uniform twist for fixed numerical data on a surface. This uniformity gives a finite map on projective moduli spaces and a closed immersion on the stable loci.
abstract_ja: 任意の階数の捩れのない層について、十分大きな捻りに伴うシジジー束の傾き安定性と半安定性をそれぞれ特徴付ける。元の束の傾き半安定性だけでは、単純な束でもシジジー束は半安定にならないことがある。
abstract_source_url: https://arxiv.org/abs/2612.40463
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.40463v1](https://arxiv.org/abs/2612.40463)
- **著者:** Soham Mondal
- **初回投稿日:** 2026-12-24
- **最終更新日:** 2026-12-24
- **主分類・副分類:** math.AG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

滑らかな複素射影曲面 $X$ 上の捩れのない層 $E$ を豊富な因子 $H$ で十分に捻る。大域切断から $E(m)$ への評価写像の核が安定になるためには、$E$ にどの安定性を課せばよいか。

著者は、核の傾き安定性をちょうど特徴付けるのが $E$ の Gieseker 安定性であることを示す。半安定性についても同様の同値がある。

局所自由でない $E$ からも曲面では核がベクトル束になる。捻りを一様に選べるので、層の族をベクトル束のモジュライ空間に写すことができる。

## 背景と問題設定

$E(m)=E\otimes\mathcal O\_X(mH)$ が大域生成されるとき、シジジー束を完全列

$$
0\to M\_{E(m)}\to H^0(X,E(m))\otimes\mathcal O\_X\to E(m)\to0
$$

で定める。傾きは $c\_1(E)\cdot H/\operatorname{rk}E$ であり、Gieseker 安定性では $\chi(E(t))/\operatorname{rk}E$ を十分大きな $t$ で比較する。後者は傾きが等しい部分層も区別し得る。

## 主結果

### 安定性の同値（Theorem 1.1）

非零の捩れのない層 $E$ が Gieseker 安定であることと、すべての十分大きな $m$ について $M\_{E(m)}$ が傾き安定であることは同値である。両側を半安定に置き換えても成立する。順方向の下限は $X,H$、階数、Chern 類だけで決まる。

### 傾き半安定性の限界（Proposition 1.2）

$\mathbb P^1\times\mathbb P^1$ 上で $H=\mathcal O(1,1)$ とし、$E=\mathcal O(2,0)\oplus\mathcal O(1,1)$ とすると、$E$ は傾き多重安定だが、すべての $m\ge0$ で核は傾き半安定でさえない。著者は単純な階数二の束の族でもこの現象を示し、Misra–Ray の主張への反例を与える。

### モジュライ空間の閉埋め込み（Theorem 1.4）

$v=(r,c\_1,c\_2)$ を固定し、

$$
v\_m=(\chi(E(m))-r,-c\_1(E(m)),c\_1(E(m))^2-c\_2(E(m)))
$$

とする。十分大きな $m$ に対して $E\mapsto M\_{E(m)}$ は半安定層のモジュライ空間の間の有限射 $\Phi\_m\colon M\_H(v)\to M\_H(v\_m)$ を定め、閉点上で単射となる。傾き安定部分の逆像は Gieseker 安定部分であり、そこへの制限は閉埋め込みである。

### 超曲面からの判定（Theorem 1.5）

次元二以上で $E$ を Gieseker 安定とし、§2 の (C1), (C2) を満たす十分大きな $n$ を固定する。十分大きな $a$ に対し、一般点 $x$ を通る $|aH|$ の稠密な部分集合の滑らかな各 $Y$ で $M\_{E(n+a)}|\_Y$ が傾き半安定なら、$X$ 上で $M\_{E(n+a)}$ は傾き安定となる。

## 証明の見取り図

曲面では Flenner の制限定理と曲線上の Butler の定理から必要な半安定性を得る。不安定化する部分層の $x$ でのファイバーに入る積 $s\varphi$ を、$Y$ を定める切断 $s$ を動かして比較する。Lemma 2.3 により一つの切断で得た部分空間を他の切断にも使える。そこで得る階数の評価が、Gieseker 安定性から来る切断数の評価と大きな $a$ で矛盾する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.40463)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.40463v1) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.4, 1.5、Proposition 1.2
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.40463v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
