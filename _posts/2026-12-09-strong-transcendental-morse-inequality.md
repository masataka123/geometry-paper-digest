---
layout: paper
title: Strong transcendental holomorphic Morse inequality on compact Kähler manifolds
title_ja: コンパクトKähler多様体上の強い超越的Morse不等式
authors: Bingxiao Liu, Xiaonan Ma, George Marinescu, Xiangsen Qin
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
- math.AG
- math.DG
arxiv_abstract: We study the strong version of Demailly's conjecture on the transcendental Morse inequality for compact K\"{a}hler manifolds, that is, the volume of a real $(1,1)$-Bott--Chern class is bounded from below by the index-at-most-one Morse integral of each of its smooth representatives. We first establish this conjecture for all projective manifolds, for all compact K\"{a}hler manifolds of dimension at most three and, more generally, under conditions on the base of the maximal rationally connected quotient. Then, assuming a canonical nonvanishing hypothesis which follows from results announced in OpenAI's recent preprints on the logarithmic Iitaka subadditivity and the log abundance, we extend the result to arbitrary compact K\"{a}hler manifolds and, by modification invariance, to compact manifolds of Fujiki class $\mathcal{C}$.
topic: several-complex-variables
tags:
- positivity
- pluripotential-theory
arxiv_id: 2612.11167v1
arxiv_url: https://arxiv.org/abs/2612.11167
arxiv_submitted: '2026-12-07'
arxiv_updated: '2026-12-07'
summary: 実Bott–Chern類の体積を滑らかな代表元の指数積分で下から評価する。射影多様体と3次元以下のコンパクトKähler多様体では無条件で証明し、一般次元の非射影の場合には標準類の非消滅仮説を用いる。
abstract_en: ''
summary_en: A smooth representative of a real Bott–Chern class need not be positive. The authors nevertheless bound its signed integral over the locus of index at most one by the volume of the class. They distinguish unconditional geometric cases from the general result that uses a canonical nonvanishing hypothesis.
abstract_ja: 負の方向が高々一つの部分から計算した積分が正なら、その類はbigとなる。最大有理連結商の底を調べることで、一般の場合に必要な仮定と、追加の仮定なしに扱える場合を分ける。
abstract_source_url: https://arxiv.org/abs/2612.11167
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.11167v1](https://arxiv.org/abs/2612.11167)
- **著者:** Bingxiao Liu, Xiaonan Ma, George Marinescu, Xiangsen Qin
- **初回投稿日:** 2026-12-07
- **最終更新日:** 2026-12-07
- **主分類・副分類:** math.CV（主分類）; math.AG, math.DG
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

$n$ 次元コンパクトKähler多様体 $X$ 上で、$\alpha\in H^{1,1}\_{BC}(X,\mathbb R)$ の滑らかな代表元を $u$ とする。$X(u,\le1)$ は非退化で負の固有値が高々一つの点の集合である。$u^n$ は指数1の部分で負になるため、この部分の寄与も含めた評価が問題となる。

Demaillyの予想は、この積分が類の体積を下から評価するというものである。特に積分が正なら、大きな正値性をもつ代表、すなわちKählerカレントが類に存在する。

論文ではまず滑らかな二つの代表の積分を直接比較する。射影性や最大有理連結商の底の性質を用いる段階と、未確定の一般仮説に依存する段階を区別している。

## 主結果

### Kähler多様体での評価（Theorem 0.1）

非単線織なコンパクトKähler多様体 $B$ の $c\_1(K\_B)$ が有効実因子のBott–Chern類で表されるという仮説(NV)を置く。任意の滑らかな閉代表 $u,v\in\alpha$ について
$$
\int\_{X(u,\le1)}u^n\le\int\_{X(v,0)}v^n,\qquad
\int\_{X(u,\le1)}u^n\le\operatorname{Vol}\_X(\alpha).
$$
左辺が正なら $\alpha$ はbigである。

### 双有理修正による拡張（Theorem 0.2）

修正で引き戻しても両積分と体積が変わらないことから、(NV)のもとで藤木クラス $\mathcal C$ のコンパクト複素多様体にも同じ結論が従う。

### 最大有理連結商による無条件の場合（Theorem 0.3）

底の滑らかなコンパクトKählerモデルを $B$、$d=\dim B$ とする。$X$ が射影的、$c\_1(K\_B)$ が有効実因子で表される、または $d\ge2$ かつ $H^0(B,\Omega\_B^{d-1})\ne0$ のいずれかで十分である。特に $d\le3$ は無条件で含まれる。

### 射影的な底への写像（Theorem 0.4）

射影多様体上では実類全体に対して結論が成り立つ。さらにKähler修正 $Z\to X$ と射影多様体への全射 $Z\to B$ があり、正則値上のファイバー $Z\_b$ で $H^0(Z\_b,\Omega^2\_{Z\_b})=0$ なら同じ評価を得る。

## 証明の見取り図

滑らかな代表 $v$ の正の領域の積分を $v$ について下限に移して体積と比較する。著者らは(NV)を導く近年のプレプリントに触れるが、一般の場合の主張には明示的に(NV)を仮定する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.11167)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.11167v1) — 序論, 特にpp. 2–4
- **Introduction中で言及された主要結果:** Theorems 0.1–0.4
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.11167v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
