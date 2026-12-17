---
layout: paper
title: Analytic structure of Kähler limits under two-sided ricci curvature bounds
title_ja: Ricci曲率の両側評価をもつKähler多様体の極限の解析構造
authors: Jiwei Dai
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: We prove that every noncollapsed pointed Gromov--Hausdorff limit of complete k\"ahler manifolds with two-sided Ricci curvature bounds is a normal complex analytic space with Kawamata log terminal singularities.
topic: differential-geometry
tags:
- metric-limits
- singularities
- complex-analytic-spaces
- curvature
- l2-methods
arxiv_id: 2612.26793v1
arxiv_url: https://arxiv.org/abs/2612.26793
arxiv_submitted: '2026-12-16'
arxiv_updated: '2026-12-16'
summary: 完備Kähler多様体の非崩壊極限で、正則部分の複素構造はどこまで延びるか。Ricci曲率に一様な上下界があれば、偏極を仮定せずに極限全体がklt特異点をもつ正規複素解析空間になると示す。
abstract_en: We prove that every noncollapsed pointed Gromov--Hausdorff limit of complete k\"ahler manifolds with two-sided Ricci curvature bounds is a normal complex analytic space with Kawamata log terminal singularities.
summary_en: ''
abstract_ja: 基点での単位球の体積に正の一様下界を課し、Ricci曲率を上下から抑えた完備Kähler多様体列を考える。著者は、その基点付きGromov–Hausdorff極限に純次元の正規複素解析空間の構造を与え、解析的な滑らかな点と計量的正則点の一致、および特異点が川又対数的端末であることを示す。
abstract_source_url: https://arxiv.org/abs/2612.26793
license_name: CC0 1.0 Universal
license_url: http://creativecommons.org/publicdomain/zero/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.26793v1](https://arxiv.org/abs/2612.26793)
- **著者:** Jiwei Dai
- **初回投稿日:** 2026-12-16
- **最終更新日:** 2026-12-16
- **主分類・副分類:** math.DG（主分類）; 副分類なし
- **ライセンス:** [CC0 1.0 Universal](http://creativecommons.org/publicdomain/zero/1.0/)

## 要約

滑らかな多様体の列が距離空間に収束するとき、極限には特異点が生じうる。正則部分で極限の複素構造を得ても、それだけでは特異点を含む近傍で正則関数をどう定めればよいかは分からない。

本論文では、極限上で連続かつ正則部分で正則な関数を用いる。これらの関数が局所的に空間を複素解析集合として記述するのに十分であることを示す。

従来の偏極を用いる構成と異なり、Kähler類の整性を仮定しない。さらに標準束の冪の局所切断を制御して、特異点の種類まで決定する。

## 背景と問題設定

LiuとSzékelyhidiは、偏極のない場合にも各接錐を正規アフィン多様体として記述した。残る問題は、接錐を取る前の空間に複素解析構造を入れられるかである。本論文はRicci曲率の上界もある場合にこの問いに答える。

## 主結果

### 極限の正規性と特異点（Theorem 1.1）

極限 $Z$ は純次元 $n$ の正規複素解析空間となり、特異点はすべてkltである。ここで $(M\_i,g\_i,J\_i,p\_i)$ は複素次元 $n$ の連結完備Kähler多様体で、固定した $\Lambda\geq 0$ と $v>0$ に対して

$$
-\Lambda g\_i\leq \operatorname{Ric}(g\_i)\leq\Lambda g\_i,\qquad
\operatorname{Vol}\_{g\_i}B\_1(p\_i)\geq v,\qquad
(M\_i,d\_{g\_i},p\_i)\xrightarrow{\mathrm{pGH}}(Z,d,p)
$$

を満たす。ユークリッド接錐をもつ点の集合を $\mathcal R$ とし、部分列から得た複素構造 $J$ を固定する。開集合 $V\subseteq Z$ 上の構造層は

$$
\mathcal O\_Z(V)=\lbrace h\in C^0(V,\mathbb C)\mid \bar\partial\_J h=0\ \text{on }V\cap\mathcal R\rbrace
$$

である。滑らかな点の集合はちょうど $\mathcal R$ に一致する。したがって包含 $j\colon\mathcal R\to Z$ に対し、正規性とHartogsの延長定理から $\mathcal O\_Z=j\_\ast \mathcal O\_{\mathcal R}$ を得る。

## 証明の見取り図

接錐上の斉次正則関数を一つの尺度で近似し、三球不等式で小さい尺度での増大を制御する。接錐の一意性を仮定せず、各接錐に共通する正則関数の次数を使う。

正規化した曲率条件の下で、標準束の整数冪に値をとる閉な $(0,1)$ 形式 $\alpha$ に対し、体積比に下界のある半径 $r\leq 1$ の球を縮めて

$$
\bar\partial u=\alpha,\qquad
\int\_{B\_{cr}(x)}|u|^2\thinspace dV\leq Ar^2\int\_{B\_r(x)}|\alpha|^2\thinspace dV
$$

を得る。これを標準束の冪とその双対に適用し、切断のノルムを上下から抑える。この評価から局所写像の像の正規化がkltであることを導き、有界なKählerポテンシャルを使って写像の同じファイバー内の異なる点を分離する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.26793)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.26793v1) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorem 1.1, Propositions 1.2–1.4
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.26793v1
- **確認したライセンス:** [CC0 1.0 Universal](http://creativecommons.org/publicdomain/zero/1.0/)
- **source\_scope:** Abstract and Introduction
