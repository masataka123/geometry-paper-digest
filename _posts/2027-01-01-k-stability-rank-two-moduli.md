---
layout: paper
title: K-stability of moduli spaces of rank-two bundles over curves
title_ja: 曲線上の階数2のベクトル束のモジュライ空間の K 安定性
authors: Ivan Cheltsov, Julius Ross
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: Let $C$ be a smooth complex projective curve of genus at least three and $L$ be a line bundle on $C$ of odd degree. We prove that the moduli space $X=SU_C(2,L)$ of stable rank-two vector bundles on $C$ with determinant $L$ is K-stable.
topic: algebraic-geometry
tags:
- k-stability
- moduli
- fano-varieties
- vector-bundles-sheaves
arxiv_id: 2612.49442v1
arxiv_url: https://arxiv.org/abs/2612.49442
arxiv_submitted: '2026-12-30'
arxiv_updated: '2026-12-30'
summary: 種数3以上の任意の滑らかな複素射影曲線で、奇数次の行列式を固定した階数2の安定束のモジュライ空間は K 安定となる。曲線の一般性を外す鍵は、Jacobian の2等分点の作用とその固定点集合にある。
abstract_en: Let $C$ be a smooth complex projective curve of genus at least three and $L$ be a line bundle on $C$ of odd degree. We prove that the moduli space $X=SU_C(2,L)$ of stable rank-two vector bundles on $C$ with determinant $L$ is K-stable.
summary_en: ''
abstract_ja: Fano 多様体である固定行列式モジュライ空間に対し、対称性を持つ付値の中心に Prym 多様体が含まれることを示す。Prym に沿う法方向の微分と有理曲線を利用し、付値による安定性判定に必要な狭義不等式を得る。
abstract_source_url: https://arxiv.org/abs/2612.49442
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.49442v1](https://arxiv.org/abs/2612.49442)
- **著者:** Ivan Cheltsov, Julius Ross
- **初回投稿日:** 2026-12-30
- **最終更新日:** 2026-12-30
- **主分類・副分類:** math.AG（主分類）、副分類なし
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

曲線 $C$ 上の安定ベクトル束をパラメータ付ける空間が、それ自身 Fano 多様体として K 安定になるかを問う。ここでの二つの安定性は、対象も判定方法も異なる。

階数が $2$ で行列式の次数が奇数のとき、Keller は種数 $3$ 以上の一般の曲線に対して退化を使って K 安定性を証明した。Cheltsov と Ross は同じ種数のすべての曲線に対する証明を与える。

そのために、位数 $2$ の直線束をテンソルする作用を使う。付値の中心に含まれる固定点集合に沿って、テータ関数の消滅の大きさを調べる。

## 背景と問題設定

$C$ は種数 $g\ge3$ の滑らかな複素射影曲線、$L\in\operatorname{Pic}(C)$ は奇数次とする。$X=SU\_C(2,L)$ では半安定性と安定性が一致する。$X$ は次元 $3(g-1)$ の滑らかな射影多様体で、豊富なテータ類 $H$ が Picard 群を生成し、$-K\_X=2H$ である。

## 主結果

### モジュライ空間の K 安定性（Theorem 1.1）

$X$ は K 安定である。これにより Keller および Xu–Zhuang の問いの階数 $2$、奇数次の場合が解決する。種数 $2$ の場合は二つの二次超曲面の完全交叉としての記述から既に知られていた。

### 付値の中心（Proposition 1.2）

$G=J(C)[2]$ は $[E]\mapsto[E\otimes a]$ で作用する。任意の $G$ 不変な特殊因子的付値 $v$ に対し、ある $0\ne a\in G$ が存在し、固定点集合 $P\_a=X^a$ は $P\_a\subseteq c\_X(v)$ を満たす。著者らはこの固定点集合を Prym と呼ぶ。

### 法方向の判定条件（Theorem 1.3）

一般に滑らかな複素射影多様体 $X$、豊富な直線束 $H$、余次元 $2h$（$h\ge1$）の滑らかな既約閉部分多様体 $P$ を考える。$V\_k=H^0(X,kH)$ の基底 $\mathcal B$ を動かして

$$
S\_{k,H}(w)=\max\_{\mathcal B}\frac{\sum\_{s\in\mathcal B}w(s)}{k\dim V\_k}
$$

とおく。$P$ の非常に一般の点で一様な法方向のシンボルの持ち上げ条件と曲線による生成条件を仮定する。すると $0<\delta<1/2$ と $k\_0\ge1$ が存在し、$P\subseteq c\_X(w)$ を満たすすべての因子的付値と $k\ge k\_0$ に対して

$$
S\_{k,H}(w)\le(1/2-\delta)A\_X(w)
$$

となる。$A\_X(w)$ は対数的食い違い係数である。

## 証明の見取り図

乗数イデアルの定める部分スキームに Nadel 消滅と正則 Lefschetz 固定点公式を適用して Prym を見いだす。Hitchin 接続の熱作用素から、微分の階数によらずテータのレベルを一定量だけ上げて法方向の微分を実現する。さらに両端が Prym 上にある Hecke 曲線の法方向が射影法空間を張ることを使う。

判定条件から $\lim\_{k\to\infty}S\_{k,H}(v)<A\_X(v)/2$ となる。$-K\_X=2H$ のためこれで K 多重安定性が従い、自己同型群の有限性によって K 安定性を得る。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.49442)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.49442v1) — §1, pp. 1–6
- **Introduction中で言及された主要結果:** Theorem 1.1、Proposition 1.2、Theorem 1.3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.49442v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
