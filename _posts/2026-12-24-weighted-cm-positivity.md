---
layout: paper
title: Positivity of the CM Line Bundle on Weighted K-Moduli Spaces
title_ja: 重み付きKモジュライ空間上のCM直線束の豊富性
authors: Daniel Apsley
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: Weighted K-stability is an algebraic condition introduced to detect the existence of weighted soliton metrics, which generalize K\"ahler-Einstein metrics and K\"ahler-Ricci solitons. This notion can also be used to construct compact moduli spaces of Fano varieties. In this article, we define a weighted analogue of the CM line bundle on the moduli space of weighted K-polystable Fano varieties and prove that it is ample, to conclude that these moduli spaces are projective. In general, this polarization is an irrational \R-line bundle, and it is constructed by approximating the weight function by polynomials via the Stone-Weierstrass theorem. As applications, we show that the K-moduli spaces of Fano varieties admitting K\"ahler-Ricci soliton metrics and of log Fano cone singularities are projective schemes.
topic: algebraic-geometry
tags:
- fano-varieties
- k-stability
- positivity
- moduli
- kahler-ricci-flow-solitons
arxiv_id: 2612.37453v1
arxiv_url: https://arxiv.org/abs/2612.37453
arxiv_submitted: '2026-12-22'
arxiv_updated: '2026-12-22'
summary: 重み付きK多重安定な対のモジュライ空間に豊富な実CM直線束を構成する。重みが無理な係数を生む場合にも射影性を導き、ケーラー・リッチソリトンをもつファノ多様体に応用する。
abstract_en: ''
summary_en: The polarization associated with a weight function need not lie on a rational ray. Apsley constructs its numerical class by testing polynomial weights on families and passing to the limit. Ampleness on the good moduli space gives projectivity in the soliton setting.
abstract_ja: トーラスの重み空間上の関数を多項式で近似してCM類を定義する。曲線上の次数と重み付き安定性を結び付けてモジュライ空間への降下と豊富性を示し、対数ファノ錐特異点のモジュライにも適用する。
abstract_source_url: https://arxiv.org/abs/2612.37453
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.37453v1](https://arxiv.org/abs/2612.37453)
- **著者:** Daniel Apsley
- **初回投稿日:** 2026-12-22
- **最終更新日:** 2026-12-22
- **主分類・副分類:** math.AG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

重み付きK安定性を用いると、通常のK安定性の枠を超えて対数ファノ対を扱える。固有なモジュライ空間が得られたとき、そこに射影構造を与える偏極をどう作るかが問題となる。

重みを入れると、求める類は有理直線束の実数倍でさえない場合がある。著者は重み関数に関する近似を使い、数値類として偏極を構成する。

重みが定数なら通常のCM直線束に戻る。指数関数を選ぶとソリトン計量の存在に対応するモジュライ空間が得られる。

## 背景と問題設定

トーラス $T$、コンパクトな有理多面体 $P$、正の重み $g:P\to\mathbb R\_{>0}$、次元 $n$、体積 $V$ と標識 $N$ を固定する。重み付きK半安定対のスタックとその固有な良いモジュライ空間の構成は、序論で今後の研究 [BLXZ] に帰されている。

## 主結果

### 射影性（Theorem 1.1）

良いモジュライ空間 $M\_{n,V,N}^{g,P}$ 上に豊富な実直線束 $\Lambda\_{\mathrm{CM}}^g$ が存在し、$g\equiv1$ では通常の $\Lambda\_{\mathrm{CM}}$ と一致する。従ってこの空間は射影スキームである。

### 数値類の有限次元性（Theorem 1.2）

代数閉体上の有限型準分離代数スタック $\mathcal M$ について $N^1(\mathcal M)\_{\mathbb Q}$ は有限次元である。重みを近似して得る曲線上の次数を実直線束の数値類とみなす際に用いる。

### 二つの応用（Corollaries 1.3, 1.4）

$g=e^{\langle\xi,\cdot\rangle}$ とすると、固定した $\xi\in\mathrm{Lie}(T)$ に関するケーラー・リッチソリトンをもつファノ多様体のKモジュライ空間は射影的である。次元、正規化体積、標識を固定した対数ファノ錐特異点についても、[BLXZ] で予定されている有限射を用いて射影性を導く。

## 証明の見取り図

単項式には補助的なトーラス商の行列式展開を使い、多項式には線形性で拡張する。一般の重みを一様近似し、積型テスト配置の重み付きドナルドソン・二木不変量を用いて降下を示す。最後に重み付きの簡約一様安定性と Kollár の豊富性補題を組み合わせる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.37453)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.37453v1) — §1, pp. 1–5
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.2, Corollaries 1.3, 1.4
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.37453v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
