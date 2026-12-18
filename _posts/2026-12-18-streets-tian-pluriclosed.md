---
layout: paper
title: The verification of the Streets-Tian Conjecture
title_ja: Streets–Tian予想の証明
authors: Shuwen Chen, Fangyang Zheng
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: Let $M^n$ be a compact complex manifold with a pluriclosed metric $g_0$. In this article, we show that $M^n$ admits a K\"ahler metric if and only if all the smooth positive forms in the Aeppli class of the K\"ahler form of $g_0$ have uniformly bounded mass with respect to a fixed Hermitian metric. It is also equivalent to the condition that the volumes of all these forms are uniformly bounded. As an application, we confirm the Streets-Tian Conjecture in all dimensions, which states that a compact complex manifold admitting a Hermitian-symplectic metric must be K\"ahlerian (i.e., admitting a K\"ahler metric). Here a Hermitian-symplectic metric means a Hermitian metric whose K\"ahler form is the $(1,1)$-part of a closed $2$-form. The proof is based on the variational method that we developed in our earlier work on the Fino-Vezzoni Conjecture, with the balanced background metric there replaced by an arbitrary Hermitian metric.
topic: differential-geometry
tags:
- positivity
- symplectic-contact-geometry
arxiv_id: 2612.28035v1
arxiv_url: https://arxiv.org/abs/2612.28035
arxiv_submitted: '2026-12-17'
arxiv_updated: '2026-12-17'
summary: pluriclosed計量のAeppli類の中で、正形式の質量を一様に抑えられるかを問う。著者らはこの有界性がKähler計量の存在と同値であることを示し、Hermitian-symplectic計量をもつ場合に適用する。
abstract_en: ''
summary_en: The Aeppli class of a single pluriclosed metric detects whether a compact complex manifold is Kähler. Either a uniform mass bound or a uniform volume bound suffices. For a Hermitian-symplectic metric the top power of the ambient closed form supplies the volume bound.
abstract_ja: コンパクト複素多様体上の一つのpluriclosed計量を固定する。そのAeppli類の滑らかな正形式すべてについて、固定計量に対する質量の有界性、体積の有界性、多様体のKähler性の三条件が同値になる。閉実2形式の正の成分から体積上界が得られるため、Streets–Tian予想が任意次元で従う。
abstract_source_url: https://arxiv.org/abs/2612.28035
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.28035v1](https://arxiv.org/abs/2612.28035)
- **著者:** Shuwen Chen, Fangyang Zheng
- **初回投稿日:** 2026-12-17
- **最終更新日:** 2026-12-17
- **主分類・副分類:** math.DG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

閉実2形式の $(1,1)$ 成分が正であっても、その成分だけを取り出すと閉性は保証されない。Streets–Tian予想は、この状況で別の閉じた正の $(1,1)$ 形式が存在するかを問う。

著者らは一つのpluriclosed計量と同じAeppli類に属する正形式全体を考える。その体積が一様に抑えられることから、多様体のKähler性を導く。

先行するFino–Vezzoni予想の研究ではbalanced計量を背景に使った。本論文では任意のHermite計量を背景として変分法を適用する。

## 主結果

### 一つのAeppli類による判定（Theorem 1）

連結コンパクト複素多様体 $M^n$、$n\geq2$ 上で、基本形式が $\partial\bar\partial\omega\_0=0$ を満たす計量 $g\_0$ を固定する。滑らかな実1形式 $a$ を動かし、$\omega\_g=\omega\_0+(da)^{1,1}>0$ となる計量全体を $\mathcal H$ とする。$\int\_M\omega\_h^n=1$ を満たす背景計量 $h$ について

$$
\Lambda\_h=\sup\_{g\in\mathcal H}\int\_M(\operatorname{tr}\_h g)\omega\_h^n,\qquad
V=\sup\_{g\in\mathcal H}\int\_M\omega\_g^n
$$

とおく。$\Lambda\_h<\infty$、$V<\infty$、$M$ がKähler計量をもつことは同値である。質量の有界性は背景計量の選択によらない。上限には関数の複素Hessianを加える変形より広い範囲を使う。

### Hermitian-symplectic計量からの帰結（Corollary 2）

閉実2形式 $\Omega\_0=\alpha\_0+\omega\_0+\bar\alpha\_0$ の $(1,1)$ 成分 $\omega\_0$ が正なら、$M$ はKähler計量をもつ。ここで $\alpha\_0$ は $(2,0)$ 形式である。$\Omega\_0+da$ の最高外積を用いると

$$
\int\_M\omega\_g^n\leq\int\_M(\Omega\_0+da)^n=\int\_M\Omega\_0^n
$$

となり、体積の上界が得られる。

## 証明の見取り図

確率体積形式 $\mu$ に対する $\int\_M\log(\omega\_g^n/\mu)\thinspace \mu$ を最大化する問題を考える。背景計量と密度を調整して試験形式ごとに評価を得た後、凸性を使って一つの閉カレント $P$ にまとめる。$P\geq\omega\_0/n$、$\int\_M P\wedge\omega\_h^{n-1}\leq\Lambda\_h/n$ が成り立つので、Demailly–Păunの定理から $M$ は藤木類に属する。pluriclosed計量があるためChioseの定理で結論を得る。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.28035)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.28035v1) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorem 1、Corollary 2
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.28035v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
