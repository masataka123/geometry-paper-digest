---
layout: paper
title: Invariance of plurigenera under the good Zariski decomposition assumption
title_ja: 良い因子的Zariski分解の下での多重種数の不変性
authors: Yi Li, Sheng Rao
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: 'For a smooth family of compact Kähler manifolds over a disk, we prove that all plurigenera of the fibers are constant, assuming the good divisorial Zariski decomposition. This settles Siu''s conjecture on deformation invariance of plurigenera for compact Kähler manifolds under that assumption. The main new ingredient is a termination result: on a compact Kähler manifold with pseudo-effective canonical class, a minimal model program terminates after finitely many divisorial contractions and flips, with a good minimal model. Following an idea of Kollár and using the extension theorem of Hacon--Xie and Hacon--Li--Rao, we extend this minimal model program to a family. Hence, by Levine--Kollár--Mori''s deformation invariance of plurigenera for varieties in the Fujiki''s class $\mathcal{C}$ with terminal singularities and semiample canonical diviors, the plurigenera are locally constant in this family and hence the original smooth fiberwise Kähler family.'
topic: algebraic-geometry
tags:
- minimal-model-program
- birational-geometry
- positivity
arxiv_id: 2611.36175v1
arxiv_url: https://arxiv.org/abs/2611.36175
arxiv_submitted: '2026-11-26'
arxiv_updated: '2026-11-26'
summary: LiとRaoは、良い因子的Zariski分解の存在を仮定して、円板上の滑らかなコンパクトKähler多様体の族で全多重種数が一定になることを示す。鍵は各ファイバーの極小モデルプログラムを有限回で終え、その手順を近傍の族へ延長することにある。
abstract_en: 'For a smooth family of compact Kähler manifolds over a disk, we prove that all plurigenera of the fibers are constant, assuming the good divisorial Zariski decomposition. This settles Siu''s conjecture on deformation invariance of plurigenera for compact Kähler manifolds under that assumption. The main new ingredient is a termination result: on a compact Kähler manifold with pseudo-effective canonical class, a minimal model program terminates after finitely many divisorial contractions and flips, with a good minimal model. Following an idea of Kollár and using the extension theorem of Hacon--Xie and Hacon--Li--Rao, we extend this minimal model program to a family. Hence, by Levine--Kollár--Mori''s deformation invariance of plurigenera for varieties in the Fujiki''s class $\mathcal{C}$ with terminal singularities and semiample canonical diviors, the plurigenera are locally constant in this family and hence the original smooth fiberwise Kähler family.'
summary_en: ''
abstract_ja: 多重種数は多重標準形式の空間の次元である。射影性をもたないファイバーに対しても、半豊富な標準束をもつモデルに移れば既知の変形不変性が使える。本論文は、そのモデルに到達する過程を族で扱える形にする。
abstract_source_url: https://arxiv.org/abs/2611.36175
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2611.36175v1](https://arxiv.org/abs/2611.36175)
- **著者:** Yi Li, Sheng Rao
- **初回投稿日:** 2026-11-26
- **最終更新日:** 2026-11-26
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

固定した正整数 $m$ に対し、ファイバー上の $m$ 重標準形式の空間の次元が変形で跳ぶかどうかを問う。対象は各ファイバーがKählerである滑らかな族であり、族全体の射影性は要求しない。

著者らの方針は、標準因子を扱いやすいモデルに一度移ることである。そのためには収縮やフリップが有限回で終わることと、それらが問題のファイバーの近傍でも行えることの両方が要る。

良い因子的Zariski分解についての仮定が、この過程を支える。得られる変形不変性はすべての $m$ についてのものだが、分解の存在自体はこの定理の前提に残る。

## 背景と問題設定

仮定1.2は、単純正規交差境界 $B$ の係数が区間 $[0,1]$ にあり $K\_X+B$ が擬有効なら、適切な変更後の引き戻しが、半豊富な部分と因子的負部分の和に有理線形同値になるという存在仮定である。これを用いるため、Siu予想に対する結論は条件付きである。

## 主結果

### 多重種数（Theorem 1.3）

すべての整数 $m\ge1$ について $P\_m(X\_t)=\dim H^0(X\_t,mK\_{X\_t})$ は $t$ に依存しない。Kähler性はファイバーごとに課す。全空間上のKähler形式も、ファイバーのMoishezon性も仮定しない。

### 有限回で得られる良い極小モデル（Theorem 1.4）

同じ存在仮定の下で、$K\_X$ が擬有効なコンパクトKähler多様体から有限列の $K\_X$ 負な因子的収縮とフリップにより、末端特異点をもつ強く $\mathbb Q$ 分解的なコンパクトKähler空間 $M$ に達する。その $K\_M$ は半豊富である。

## 証明の見取り図

スケーリングを伴う極小モデルプログラムで負部分を有限回で収縮すると、なお続き得る操作は余次元一で同型なフリップに限られる。良い分解を用いてその停止を示す。一つのファイバーで得た有限列を拡張定理により底の近傍に持ち上げ、終点の族の多重標準形式を元の族と比較する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2611.36175)
- **Introduction:** [PDF](https://arxiv.org/pdf/2611.36175v1) — 第1節、pp. 1–4
- **Introduction中で言及された主要結果:** Assumption 1.2、Theorems 1.3–1.4
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2611.36175v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
