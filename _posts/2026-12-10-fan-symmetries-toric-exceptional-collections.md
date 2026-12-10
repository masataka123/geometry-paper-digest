---
layout: paper
title: Fan symmetries and exceptional collections on toric Fano varieties
title_ja: トーリックFano多様体の扇の対称性を保つ完全例外列
authors: Bernd Johannes Wuebben
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: Every smooth projective complex toric Fano variety $X$ admits a full exceptional collection in $D^b\mathrm{Coh}(X)$ permuted by the automorphism group of its fan. Each object admits a linearization under its stabilizer, answering the question of Castravet and Tevelev for actions induced by fan automorphisms on $X$. We construct a fixed semisimple point of big quantum cohomology where, for each admissible lifted phase, the individual classes of such a collection form the integral Gamma asymptotic basis indexed by the primitive idempotents. Distinct objects with the same Euler eigenvalue are mutually orthogonal in every degree. We compare two mirror equivalences on the same Lefschetz thimbles. One identifies the fan action with toric pullback, and the other determines the individual classes by tests against disks associated with ample polytopes. The objects have models on the split variety over $\mathbb Q$. On each characteristic-zero form their Galois orbits give a semiorthogonal
  decomposition into categories of perfect modules over division algebras. Where the number of distinct Euler eigenvalues on the nonarchimedean fixed quantum base is maximal, the reduced Euler cover is the quotient of the primitive-idempotent cover by the fan group. Monodromy orbits in a fibre of this quotient index the local equivariant Hodge atoms.
topic: algebraic-geometry
tags:
- toric-geometry
- fano-varieties
arxiv_id: 2612.13018v1
arxiv_url: https://arxiv.org/abs/2612.13018
arxiv_submitted: '2026-12-07'
arxiv_updated: '2026-12-07'
summary: 滑らかな射影トーリックFano多様体について、扇の自己同型が対象を置換する完全例外列を構成する。各対象のGrothendieck群での類は、量子コホモロジーの漸近基底の個々の元と対応する。
abstract_en: ''
summary_en: Fan symmetries act both on the derived category of a toric Fano variety and on its quantum cohomology. Wuebben constructs exceptional objects on which these actions can be compared one by one. This comparison continues to distinguish objects when several primitive factors have the same Euler eigenvalue.
abstract_ja: 群作用を保ったまま導来圏の基底を選ぶには、同じ固有値をもつ対象も区別する必要がある。Wuebbenはこれらを全次数で互いに直交させ、扇の対称性が例外対象をどのように入れ替えるかを記述する。
abstract_source_url: https://arxiv.org/abs/2612.13018
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.13018v1](https://arxiv.org/abs/2612.13018)
- **著者:** Bernd Johannes Wuebben
- **初回投稿日:** 2026-12-07
- **最終更新日:** 2026-12-07
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

滑らかな複素射影トーリックFano多様体 $X$ の扇に作用する有限群 $G$ をとる。例外列が完全であれば、その対象は $D^b\mathrm{Coh}(X)$ を生成する。問題はその列の対象を群作用と両立して選べるかである。

群の固定点で量子コホモロジーを半単純化すると、同じ軌道に属する因子でEuler固有値が一致する。この重複があるため、固有値だけでは圏の各対象を識別できない。

著者は各原始冪等元に一つずつ例外対象を対応させる。個々の対象は安定化部分群に関して線形化でき、同じ固有値に属する異なる対象の間では全次数の射が消える。

## 主結果

### 対称性と漸近基底（Theorem 1.1）

大半径分枝の収束するbig量子コホモロジーに、$G$ で固定された半単純な点がある。その原始冪等元の集合を $S$、Euler場の量子積の各固有値を $u\_s$ とする。各許容持ち上げ位相に対し、完全例外列 $(E\_s)\_{s\in S}$ が存在して
$$
(f\_{g^{-1}})^\ast E\_s\simeq E\_{gs},\qquad
\operatorname{RHom}(E\_s,E\_{s'})=0\quad(s\ne s',\ u\_s=u\_{s'})
$$
を満たす。$f\_g$ は扇の作用から得られる自己同型である。符号を整えると各 $[E\_s]$ はGamma構造の漸近基底を与え、$\mathbb Z[S]\simeq K\_0(X)$ が整係数 $G$ 加群の同型となる。

## 証明の見取り図

扇の作用に関して不変なLaurent多項式のMorse変形をつくり、臨界点を量子代数の原始因子に対応させる。二つのミラー同値を同じLefschetz thimble上で比較する。一方が群作用を幾何的な引き戻しと同定し、他方が豊富な多面体に付随するテストを通じて各対象の整係数の類を決める。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.13018)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.13018v1) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Theorem 1.1 および序論で述べられる線形化・降下への応用
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.13018v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
