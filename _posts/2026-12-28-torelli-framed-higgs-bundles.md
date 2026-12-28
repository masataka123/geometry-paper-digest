---
layout: paper
title: A Torelli theorem for the moduli space of framed Higgs bundles
title_ja: 枠付き Higgs 束のモジュライ空間に対する Torelli 定理
authors: Sudarshan Gurjar, Marina Logares
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: Let $X$ be a smooth complex projective curve of genus at least two and let $D$ be a non-zero reduced effective divisor on $X$. We prove that, in any degree, the moduli space of stable $K_X(D)$-twisted Higgs bundles of rank $r\geq2$ framed along $D$ determines $r$ and the pair $(X,D)$. We describe the affinisation in terms of the Hitchin map, the framed residues and the group of principal divisors supported on $D$.
topic: algebraic-geometry
tags:
- higgs-nonabelian-hodge
- moduli
- vector-bundles-sheaves
arxiv_id: 2612.40945v1
arxiv_url: https://arxiv.org/abs/2612.40945
arxiv_submitted: '2026-12-24'
arxiv_updated: '2026-12-24'
summary: 枠付き Higgs 束のモジュライ空間から、曲線と枠を置いた点の集合、束の階数を復元する。枠を使って留数を行列として読めることが、モジュライ空間の正則関数の記述に効く。
abstract_en: ''
summary_en: A choice of frames turns each residue of a meromorphic Higgs field into a matrix of regular functions on the moduli space. The authors describe how these functions enlarge the information supplied by the Hitchin map. They recover the curve and its marked divisor from the geometry of the resulting affinisation.
abstract_ja: 種数二以上の複素射影曲線上で、被約な有効因子に沿う枠と単純極を許す Higgs 場を考える。安定な対象のモジュライ空間が同型ならば、標点付き曲線も同型となる。次数には互いに素という条件を置かない。
abstract_source_url: https://arxiv.org/abs/2612.40945
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.40945v1](https://arxiv.org/abs/2612.40945)
- **著者:** Sudarshan Gurjar, Marina Logares
- **初回投稿日:** 2026-12-24
- **最終更新日:** 2026-12-24
- **主分類・副分類:** math.AG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

滑らかな複素射影曲線 $X$ と相異なる点の和 $D$ を固定する。各点でベクトル束のファイバーに基底を選び、そこに単純極を許す Higgs 場を考える。

著者らは、このデータのモジュライ空間を抽象的な代数多様体として与えるだけで、$X$ と $D$ の組が復元できることを示す。復元には留数の行列成分や、標点だけに零点と極をもつ有理関数に対応する情報を使う。

束の階数も決まる一方、次数そのものは決まらない。次数 1 の枠付き直線束をテンソルすると、階数 $r$ のまま次数を $r$ だけ変えられるからである。

## 背景と問題設定

$X$ の種数は二以上、$D$ は非零の被約有効因子とする。階数 $r\ge 2$、次数 $d$ の束 $E$ に対し、枠と Higgs 場は
$$
\delta:E|\_D\xrightarrow{\sim}\mathcal O\_D^{\oplus r},\qquad
\theta\in H^0(X,\operatorname{End}(E)\otimes K\_X(D))
$$
である。安定性は $\theta$ 不変な非零真部分束 $E'$ に対する $\deg E'/\operatorname{rk} E'<d/r$ で定める。行列式は固定しない。

## 主結果

### 枠を置いた点の復元（Theorem 1.1）

任意の整数 $d,d'$ に対し、安定な三つ組のモジュライ空間に同型

$$
M\_X^{\mathrm{fr}}(D,r,d)\simeq M\_{X'}^{\mathrm{fr}}(D',r',d')
$$

があれば $r=r'$ であり、$f(D)=D'$ を満たす同型 $f:X\to X'$ が存在する。

### アフィン化（Theorem 3.4）

アフィン化は $B\times(\mathbb C^\times)^s$ に同型となる。$B$ は Hitchin 写像と枠に関する留数を合わせた写像の値域となるアフィン空間で、$s$ は台が $D$ に含まれる主因子の群の階数である。

## 証明の見取り図

スペクトル曲線が特異になる集合を $\Delta\subset B$ と書く。アフィン化写像の臨界値の閉包は $\Delta\times(\mathbb C^\times)^s$ である（Proposition 4.3）。一般の特異スペクトル曲線の特異点を $X$ に射影すると、この閉包から $X$ への有理写像を得る。正の種数の滑らかな射影曲線への有理写像がすべて一意にこれを経由することから $X$ を復元し、グラフの閉包の正規化における特異ファイバーの位置から $D$ を読み取る。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.40945)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.40945v1) — §1, pp. 1–2
- **Introduction中で言及された主要結果:** Theorem 1.1, Theorem 3.4, Proposition 4.3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.40945v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
