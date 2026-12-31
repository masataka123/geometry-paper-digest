---
layout: paper
title: The Noether inequality for surfaces with maximal Albanese dimension
title_ja: 最大 Albanese 次元の曲面に対する鋭い Noether 不等式
authors: Jiabin Du, Songbo Ling, Xin Lü
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: Let $S$ be a minimal surface of general type with maximal Albanese dimension. We prove the sharp Noether inequality \begin{equation*} K_S^2\ge 4p_g(S)-8. \end{equation*} More precisely, we show that $K_S^2\ge 4p_g(S)-4$ unless $S$ is the product of a curve of genus two and one of genus at least two, or the symmetric square of a curve of genus three. In the first case $K_S^2=4p_g(S)-8$, and in the second $K_S^2=4p_g(S)-6$. This proves two conjectures posed by Manetti. As a consequence, we also determine the minimum of canonical volume among all minimal surfaces of general type and of maximal Albanese dimension with prescribed geometric genus and irregularity. This answers a question of Debarre.
topic: algebraic-geometry
tags:
- birational-geometry
arxiv_id: 2612.46764v1
arxiv_url: https://arxiv.org/abs/2612.46764
arxiv_submitted: '2026-12-29'
arxiv_updated: '2026-12-29'
summary: Albanese 像が曲面となる極小一般型曲面で、標準因子の自己交点数の下限を幾何種数だけで与える。強い方の下限を破る曲面は、特定の曲線の直積と種数3の曲線の対称平方に限られる。
abstract_en: ''
summary_en: The Albanese image is assumed to have dimension two. Du, Ling and Lü show that two explicit families account for every surface below the line of slope four and intercept minus four in the geography of minimal surfaces of general type. The resulting bounds also determine which Albanese dimensions can realize the smallest canonical self-intersection at given invariants.
abstract_ja: Albanese 次元が最大のとき、標準自己交点数は幾何種数の4倍から8を引いた値以上になる。この差の8を4に置き換えられない場合を分類し、幾何種数と不正則数を固定した際の最小値を決定する。
abstract_source_url: https://arxiv.org/abs/2612.46764
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.46764v1](https://arxiv.org/abs/2612.46764)
- **著者:** Jiabin Du, Songbo Ling, Xin Lü
- **初回投稿日:** 2026-12-29
- **最終更新日:** 2026-12-29
- **主分類・副分類:** math.AG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

一般型曲面で、独立な正則二形式が多いときに標準因子の自己交点数はどれだけ大きくなるか。Albanese 写像の像が二次元という条件のもとで、著者らは幾何種数 $p\_g$ の一次式による最良の下界を与える。

種数 $2$ の曲線と種数 $2$ 以上の曲線の直積が下界を達成する。直積以外にも、種数 $3$ の曲線の対称平方が小さな自己交点数を持つ。

この二つを取り除くと下界の定数項を $4$ だけ改善できる。どの不変量で例外が起こるかを使うと、幾何種数だけを固定した問題にも偶奇による違いが現れる。

## 背景と問題設定

滑らかな複素射影極小一般型曲面 $S$ の Albanese 写像を $a:S\to\operatorname{Alb}(S)$ とする。$p\_g=h^0(S,K\_S)$、$q=h^0(S,\Omega\_S^1)$ とおく。$\dim a(S)=2$ のとき Severi 不等式は

$$
K\_S^2\ge 4\chi(\mathcal O\_S)=4p\_g-4(q-1)
$$

を与える。$q$ が増えるほど右辺は小さくなる。そこで傾き $4$ を保ったまま $q$ に依存しない下界を求める。

## 主結果

### 最良の一次下界と例外（Theorem 1.1）

$\dim a(S)=2$ ならば $K\_S^2\ge 4p\_g-8$ である。さらに $K\_S^2\ge 4p\_g-4$ が成り立たない場合は次に尽きる。

- $S\simeq C\_1\times C\_2$、$g(C\_1)=2$、$g(C\_2)=q-2\ge 2$ で、$K\_S^2=4p\_g-8$。
- $S\simeq C^{(2)}$ は種数 $3$ の曲線の対称平方で、$q=p\_g=3$、$K\_S^2=4p\_g-6$。

また $q\ge 4$ で $K\_S^2=4p\_g-4$ とする。種数 $2$ 以上の曲線への連結ファイバーを持つファイブレーションがなければ、$(q,p\_g,K\_S^2)=(4,5,16)$ となり、$a$ は像への双有理写像である。

### 不変量を固定した最小値（Corollaries 1.2–1.5）

$p\_g\ge q$ のもと、最大 Albanese 次元では $q\ge 4$ かつ $p\_g=2q-4$ なら最小値は $4p\_g-8$、$(p\_g,q)=(3,3)$ なら $6$ である。残る $q\ge 2$、$p\_g\ge 2q-3$ の場合は $4p\_g-4$ となる。Albanese 次元が $1$ で $q\ge 1$、$p\_g\ge 2q-2$ なら $2p\_g+4(q-1)$、次元が $0$ なら $\max\lbrace 1,2p\_g-4\rbrace $ となる。

最大 Albanese 次元で $p\_g$ だけを固定すれば、偶数 $p\_g\ge 4$ では $4p\_g-8$、$p\_g=3$ では $6$、$p\_g=2$ または奇数 $p\_g\ge 5$ では $4p\_g-4$ が最小値となる。等号の分類は Manetti の二つの予想を解決する。また $a$ が像に双有理でなければ $K\_S^2\ge 4p\_g-4$ となる。さらに $q\ge 4$ で種数 $2$ 以上の曲線への連結ファイバーを持つファイブレーションがなければ $K\_S^2\ge4p\_g-3$ である。

## 証明の見取り図

$q\ge 3$ で種数 $2$ 以上の底を持つファイブレーションがない場合に、$a(S)$ の滑らかな極小モデル $T$ を考える。$\Delta\_S=K\_S^2-4\chi(\mathcal O\_S)$ とおくと、目標との差は $\Delta\_S-4(q-2)$ である。

$\deg a>1$ かつ $\frac92\chi(\mathcal O\_S)\le K\_S^2\le 4p\_g-4$ の範囲で、直像層を用いて $\Delta\_T<\Delta\_S$ を導く。これを既知の不等式と組み合わせ、$q=3$ では上端を除いて $p\_g(T)=2q(T)-3$ に帰着する。最小値の決定には Xiao の傾斜不等式も用いる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.46764)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.46764v1) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Theorem 1.1、Corollaries 1.2–1.5
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.46764v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
