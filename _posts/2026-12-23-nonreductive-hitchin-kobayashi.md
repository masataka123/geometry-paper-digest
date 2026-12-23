---
layout: paper
title: Bundles with non-reductive structure group and Hitchin-Kobayashi correspondence
title_ja: 非簡約構造群をもつ主束とヒッチン・小林対応
authors: Oscar García-Prada, Diego Ruiz-Cases
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
- math.AG
arxiv_abstract: We propose a gauge-theoretical approach to the moduli problem of classifying holomorphic principal bundles with a connected complex non-reductive structure group over a compact K\"ahler manifold and prove a Hitchin-Kobayashi correspondence when the structure group is a parabolic subgroup of a connected reductive group. To do this, we first study holomorphic structures on bundles with a connected complex non-reductive structure group and use this to generalize the Chern-Singer correspondence to this setting. We then consider three different generalizations of the Hermitian Yang-Mills equation, one of which is a particular instance of a general equation introduced by Mundet i Riera. These generalized equations admit novel moment map interpretations, including a symplectic reduction in a non-central orbit and an infinite-dimensional version of the $\Omega$-moment maps for non-reductive group actions introduced by B\'erczi-Kirwan, and are shown to be equivalent when the structure
  group of the bundles is a parabolic subgroup of a connected complex reductive group. Using this equivalence, some natural stability conditions are proposed and a Hitchin-Kobayashi correspondence is established by appealing to results of Mundet i Riera and L\"ubke-Teleman.
topic: differential-geometry
tags:
- hermite-einstein-metrics
- stability
- moduli
arxiv_id: 2612.35430v1
arxiv_url: https://arxiv.org/abs/2612.35430
arxiv_submitted: '2026-12-21'
arxiv_updated: '2026-12-21'
summary: 非簡約群を構造群とする主束の正則構造を接続と微分形式の組で表す。放物型部分群の場合に、三つのゲージ方程式の可解性をそれぞれの多重安定性と結び付ける。
abstract_en: ''
summary_en: A reduction to a Levi subgroup leaves an extra differential form recording the unipotent part of a holomorphic bundle. The authors retain this form in a coupled gauge system and compare it with equations on an extended bundle. For a parabolic structure group, the comparison transfers a stability criterion from pairs to the original bundle under positivity restrictions on the parameters.
abstract_ja: レビ部分群に属する接続とユニポテント根基に値をとる形式を組み合わせ、正則構造に対するチャーン・シンガー対応を拡張する。放物型の場合には旗多様体のモーメント写像を介してヒッチン・小林対応を得る。
abstract_source_url: https://arxiv.org/abs/2612.35430
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.35430v1](https://arxiv.org/abs/2612.35430)
- **著者:** Oscar García-Prada, Diego Ruiz-Cases
- **初回投稿日:** 2026-12-21
- **最終更新日:** 2026-12-21
- **主分類・副分類:** math.DG（主分類）、math.AG
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

正則主束に対する通常のヒッチン・小林対応では、構造群の簡約性が重要な役割を果たす。構造群が非簡約なときに正則構造をどのデータで記述し、どの方程式を課せばよいかが本論文の問いである。

著者らは正則構造の記述を連結複素線形代数群に対して与える。簡約部分の接続だけでは失われる情報を、ユニポテント根基に由来する形式で補う。

安定性と可解性の対応まで示すのは、連結複素簡約群 $G$ の放物型部分群 $P$ の場合である。対応するモジュライ空間の代数幾何学的な構成は今後の課題に残る。

## 背景と問題設定

連結コンパクトケーラー多様体 $X$ 上の主束の構造群を $H=L\ltimes U$ とレビ分解する。$L$ への滑らかな簡約を $E\_L$、$U$ のリー代数を $\mathfrak u$ とする。正則構造は接続 $A$ と $\Phi\in\Omega^{0,1}(X,E\_L(\mathfrak u))$ の組で

$$
F\_A^{0,2}=0,\qquad\bar\partial\_A\Phi-\tfrac12[\Phi,\Phi]=0
$$

を満たすものに対応する（Corollary 4.19）。

## 主結果

### 連立方程式とモーメント写像（Theorem 7.19）

チャーン・シンガー対の空間上のゲージ群の作用に対し、次の連立方程式 (1.4) が $\Omega$ モーメント写像の方程式となる。

$$
\Lambda(F\_A+\pi\_{\mathfrak l}[\Phi,\tau(\Phi)])=c,\qquad \bar\partial\_A^\ast \Phi+i\Lambda\pi\_{\mathfrak u}[\Phi,\tau(\Phi)]=0 .
$$

ここで $\pi$ はレビ部分と根基への射影、$\tau$ はコンパクト実形に対応する対合である。放物型で根基が可換なら第二式は可積分条件と合わせて $\Phi$ の調和性を与える。

### 三つの対応（Theorems 8.37, 8.36, 8.38）

Introductionでは概略として次のように述べられている。$H=P$ とし、自由パラメータに所定の正値条件を課す。$G$ に拡大した束の接続を $B$、放物型簡約を表す旗束の切断を $\xi$ とする。非中心的な方程式 $\Lambda F\_B=c\_\xi$、旗多様体のモーメント写像を使う方程式 $\Lambda F\_B+\mu\_\eta(\xi)=\hat c$、および (1.4) の各々について、固定したゲージ同値類での解の存在は対応する多重安定性と同値である。解はユニタリゲージ変換を除いて一意である。

## 証明の見取り図

旗多様体上の不変ケーラー形式を選び、非中心的な曲率条件を切断付き主束の方程式に移す。レビ分解による表示とも比較し、三通りの安定性条件が一致することを示す。そこで Mundet i Riera および Lübke–Teleman による対応を適用する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.35430)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.35430v1) — §1, pp. 2–8
- **Introduction中で言及された主要結果:** Corollary 4.19, Theorem 7.19, Theorems 8.37, 8.36, 8.38
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.35430v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
