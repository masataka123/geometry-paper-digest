---
layout: paper
title: Functorial divisor rules and moduli of polarised varieties
title_ja: 関手的な因子の選択と偏極多様体のモジュライ
authors: Caucher Birkar
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: We study the problem of canonically choosing effective divisors from the geometry of a polarised variety, with the aim of constructing moduli morphisms and compactifications. We introduce functorial divisor rules, which assign effective divisors compatibly with families, allowing us to transform certain classes of polarised varieties into stable minimal models. Such rules induce morphisms to projective moduli spaces and, under suitable hypotheses, yield projective compactifications of the source moduli spaces. A general mechanism for producing these divisors is provided by cokernels of generically invertible morphisms of reflexive sheaves. We develop this approach using sheaves of principal parts and jet evaluation, including for varieties and pairs with klt singularities. We investigate the associated notion of jet stability and establish numerical, functoriality and reconstruction properties of jet divisors. The resulting moduli morphisms are quasi-finite whenever the source
  coarse moduli spaces are of finite type. We establish jet stability in a wide range of geometric settings, including infinite series of families of polarised K3 and abelian surfaces, general Fano-polarised Enriques surfaces, and Fano varieties of lines on general smooth cubic fourfolds, obtaining normal projective compactifications of the corresponding jet-stable moduli spaces. Further examples involving singular Calabi--Yau varieties, Fano varieties and toric varieties illustrate the scope of the construction.
topic: algebraic-geometry
tags:
- moduli
- vector-bundles-sheaves
- singularities
arxiv_id: 2612.25799v1
arxiv_url: https://arxiv.org/abs/2612.25799
arxiv_submitted: '2026-12-16'
arxiv_updated: '2026-12-16'
summary: 偏極の類から族と両立する有効因子を取り出し、安定極小モデルのモジュライへの射を構成する。ジェット評価の退化因子を使うと、偏極の復元に残る曖昧さを因子類群の捩れで記述できる。
abstract_en: ''
summary_en: Birkar constructs maps from moduli of polarised minimal models by marking each object with a geometrically determined divisor. Jet evaluation yields such a marking even on singular varieties. The divisor class recovers the polarisation up to bounded torsion, which controls the fibres of the moduli map.
abstract_ja: 偏極極小モデルに因子を関手的に付加する方法を導入し、射影的なモジュライ空間を利用してコンパクト化を得る。反射的層の間の写像の余核を用いることで、klt特異点を許す場合にもジェット因子を定義する。ジェット安定な族では、有限型の粗モジュライ空間から得られる射が準有限となる。
abstract_source_url: https://arxiv.org/abs/2612.25799
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.25799v1](https://arxiv.org/abs/2612.25799)
- **著者:** Caucher Birkar
- **初回投稿日:** 2026-12-16
- **最終更新日:** 2026-12-16
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

偏極の類には一般に多数の有効因子が対応する。安定極小モデルのモジュライを使うには、族を取り替えても整合するように因子を指定する必要がある。

著者は多様体上の切断が各点で何次までの微分情報を指定できるかに着目する。ジェット評価が一般点で同型なら、同型でなくなる場所に重複度を付けて因子を得る。

得られた因子から元の偏極をどこまで復元できるかがモジュライ射のファイバーの大きさを決める。論文では偏極K3曲面やアーベル曲面の族などを扱う。

## 主結果

### 射影的コンパクト化（Theorem 1.1）

偏極極小モデルのモジュライ関手 $\mathcal F$ の粗モジュライ空間 $M\_{\mathcal F}$ は被約、分離的かつ有限型とする。標的の数値データ $\Xi'$ が固定された関手的因子規則 $R$ は、安定極小モデルの射影的粗モジュライ空間への射 $\rho\_R\colon M\_{\mathcal F}\to M\_{\Xi'}$ を定める。

偏極を復元できれば幾何点上単射であり、したがって準有限である。局所閉埋め込みなら像の被約閉包が射影的コンパクト化になる。始域が正規で射が準有限なら、各成分の関数体で像の閉包を正規化して正規射影的コンパクト化を得る。

### 余核から作る因子（Theorem 1.2）

正規多様体 $X$ 上で同じ正の階数の連接反射的層の間の一般点で同型な写像 $\Phi\colon E\to F$ は、有効Weil因子 $D\_\Phi$ を定める。素因子 $P$ の一般点を $\eta\_P$ とすると

$$
\operatorname{mult}\_P D\_\Phi=\operatorname{length}\_{\mathcal O\_{X,\eta\_P}}(\operatorname{coker}\Phi)\_{\eta\_P}
$$

であり、$D\_\Phi=0$ と $\Phi$ が同型であることは同値である。

### ジェット因子と偏極の復元（Theorem 1.3）

$d$ 次元射影的klt多様体 $X$ 上の有理Cartierな整Weil因子類 $A$ について、$m$ 次ジェット評価が一般点で同型であることを $m$ ジェット安定性と呼ぶ。このときジェット因子は

$$
R\_m(X,A)\sim r\_{d,m}A+c\_{d,m}K\_X,\qquad
r\_{d,m}=\binom{d+m}{d},\quad c\_{d,m}=\binom{d+m}{d+1}
$$

を満たす。この式から偏極は $\operatorname{Cl}(X)[r\_{d,m}]$ を除いて決まる。境界のない偏極極小モデルのジェット安定な部分で、数値多項式は

$$
\sigma'(t)=(1+c\_{d,m}t)^d\sigma\left(\frac{r\_{d,m}t}{1+c\_{d,m}t}\right)
$$

に移る。有限型の粗モジュライ空間があれば得られる射は準有限であり、始域が分離的かつ正規ならTheorem 1.1を適用できる。

## 証明の見取り図

滑らかな部分でジェット評価の行列式を取り、余次元1での余核の長さによって正規多様体全体に因子を延ばす。族での因子の基底変換との両立と、因子類の式による復元を別々に調べてモジュライ射を構成する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.25799)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.25799v1) — §1, pp. 1–7
- **Introduction中で言及された主要結果:** Theorems 1.1–1.3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.25799v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
