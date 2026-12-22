---
layout: paper
title: Finite covers and quotient singularities
title_ja: 有限被覆と商特異点
authors: Zheng Xu
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: We prove that a normal variety admitting a finite smooth cover has only quotient singularities. In particular, the base of a Lagrangian fibration from a hyperk\"ahler manifold has only quotient singularities, recovering a recent result by OpenAI.
topic: algebraic-geometry
tags:
- singularities
- hyperkahler-geometry
- complex-analytic-spaces
arxiv_id: 2612.24504v2
arxiv_url: https://arxiv.org/abs/2612.24504
arxiv_submitted: '2026-12-15'
arxiv_updated: '2026-12-18'
summary: 滑らかな多様体から有限全射を受ける正規多様体の特異点を調べる。被覆次数が基礎体で可逆なら、各点はエタール局所的に線形な有限群作用の商となる。超Kähler多様体のLagrangeファイブレーションの底空間にも適用できる。
abstract_en: ''
summary_en: A finite map from a smooth source imposes a local restriction on the normal target. Xu identifies a linear quotient model after an étale localization when the degree is invertible. In the complex analytic setting the description holds for germs and applies to horizontal slices of Lagrangian fibrations.
abstract_ja: Gurjarの予想に対し、Xuは有限被覆のガロア閉包から余次元一の惰性群を取り除き、商を与える群を構成する。複素解析的な場合には、滑らかな芽から有限全射を受ける正規な芽を複素ベクトル空間の有限群による商として記述する。
abstract_source_url: https://arxiv.org/abs/2612.24504
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.24504v2](https://arxiv.org/abs/2612.24504)
- **著者:** Zheng Xu
- **初回投稿日:** 2026-12-15
- **最終更新日:** 2026-12-18
- **主分類・副分類:** math.AG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

滑らかな空間を有限群で割ると、商空間へ有限全射が得られる。逆に滑らかな空間からの有限全射があるとき、その像の特異点は商特異点に限られるだろうか。

Gurjarが複素多様体について提起したこの問いに対し、曲面ではBrieskornの結果があった。本論文は高次元でも肯定的な答えを与える。

与えられた被覆がガロアであるという仮定は置かない。局所的に別の中間環を取り出し、その上に作用する有限群から商表示を得る。

## 背景と問題設定

有限被覆 $f\colon Y\to X$ で、$Y$ が滑らか、$X$ が正規であるとする。分岐因子がある場合にも、商表示を与える群として余次元一で自由に作用するものを選べるかが問題となる。

## 主結果

### 代数的な局所模型と解析的な芽（Theorem 1.2）

代数閉体 $k$ 上で $\dim X=n$ とし、$\deg f$ は $k$ で可逆とする。各閉点 $x\in X$ に対し、$(X,x)$ と $(\mathbb A\_k^n/D,\bar 0)$ は共通のエタール近傍を持つ。ここで $D\subseteq\mathrm{GL}\_n(k)$ は余次元一で自由に作用する有限群で、$|D|$ も $k$ で可逆である。

複素解析的な芽の有限全射 $f\colon(Y,y)\to(X,x)$ については、同じ滑らかさと正規性のもとで $(X,x)\simeq(\mathbb C^n,0)/D$ となる。

### Lagrangeファイブレーション（Corollary 1.3）

超Kähler多様体からのLagrangeファイブレーション $g\colon M\to X$ の底空間は商特異点しか持たない。$M$ の水平切片に主定理を適用することで、OpenAIによる結果を別の方法で得る。

## 証明の見取り図

完備局所環の有限拡大 $R\subseteq S$ に帰着する。分数体のガロア閉包における整閉包を $B$、ガロア群を $G$、高さ一の惰性群で生成される部分群を $N$ とする。$T=B^N$ とおくと $R=T^{G/N}$ となる。

核心は $S$ が $T$ 上自由であることにある。自由でないと仮定すると、正規化トレースと恒等写像の差を $1$ に送る線形形式が得られる。一方、惰性群から来る合同式により両者の像は剰余体で一致する。この矛盾から自由性を得て、正則な $T$ 上の作用を線形化する。最後にArtin近似を用いる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.24504)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.24504v2) — §1, pp. 1–2
- **Introduction中で言及された主要結果:** Theorem 1.2, Corollary 1.3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.24504v2
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
