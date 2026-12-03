---
layout: paper
title: Negative powers of nef line bundles
title_ja: 数値次元1のnef直線束の負冪と正標数の豊富性
authors: Xinyu Du
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
- math.AC
arxiv_abstract: Let \(L\) be a nef line bundle of numerical dimension one on a smooth projective variety \(Y\) over an algebraically closed field of positive characteristic. If its nef dimension is greater than one, we prove that \(h^1(Y,P\otimes L^{-m})=O(\log(m+1))\), uniformly over numerically trivial line bundles \(P\). The bound is constant if the positive numerical ray of \(L\) contains no effective divisor class. For an effective ray we describe the contributing sections by the orders of a line bundle on successive thickenings. On Totaro's rational surfaces this gives \(\limsup_{m\to\infty} h^1(Y,L^{-m})/\log_p m=1/2\), whereas \(h^1(Y,L^{-p^a})=0\) for every \(a\ge0\). For a nef log canonical divisor \(D=K_X+\Delta\) of numerical dimension one on a projective threefold, the estimate implies semiampleness when \(\rho^*D\cdot(K_Y^2+c_2(T_Y))>0\) on a smooth resolution \(\rho:Y\to X\). This criterion includes characteristic three and arbitrary Cartier index. For a terminal threefold
  with nef \(K_X\), \(\nu(K_X)=1\) and \(n(K_X)=3\), we obtain \(\rho^*K_X\cdot c_2(T_Y)=0\) on a resolution that is an isomorphism over the smooth locus. If \(\Alb(Y)=0\) and all plurigenera vanish, the \'etale fundamental group of \(Y\) has order at most three.
topic: algebraic-geometry
tags:
- positivity
- positive-characteristic
- chern-classes
- minimal-model-program
arxiv_id: 2612.03310v1
arxiv_url: https://arxiv.org/abs/2612.03310
arxiv_submitted: '2026-12-02'
arxiv_updated: '2026-12-02'
summary: 正標数でnef直線束の負冪の一次コホモロジーを一様に評価する。三次元では、この対数的上界が第二Chern類を含む半豊富性の判定に結びつく。
abstract_en: Let \(L\) be a nef line bundle of numerical dimension one on a smooth projective variety \(Y\) over an algebraically closed field of positive characteristic. If its nef dimension is greater than one, we prove that \(h^1(Y,P\otimes L^{-m})=O(\log(m+1))\), uniformly over numerically trivial line bundles \(P\). The bound is constant if the positive numerical ray of \(L\) contains no effective divisor class. For an effective ray we describe the contributing sections by the orders of a line bundle on successive thickenings. On Totaro's rational surfaces this gives \(\limsup_{m\to\infty} h^1(Y,L^{-m})/\log_p m=1/2\), whereas \(h^1(Y,L^{-p^a})=0\) for every \(a\ge0\). For a nef log canonical divisor \(D=K_X+\Delta\) of numerical dimension one on a projective threefold, the estimate implies semiampleness when \(\rho^*D\cdot(K_Y^2+c_2(T_Y))>0\) on a smooth resolution \(\rho:Y\to X\). This criterion includes characteristic three and arbitrary Cartier index. For a terminal threefold with
  nef \(K_X\), \(\nu(K_X)=1\) and \(n(K_X)=3\), we obtain \(\rho^*K_X\cdot c_2(T_Y)=0\) on a resolution that is an isomorphism over the smooth locus. If \(\Alb(Y)=0\) and all plurigenera vanish, the \'etale fundamental group of \(Y\) has order at most three.
summary_en: ''
abstract_ja: 数値次元とnef次元が異なる場合にも負冪の一次コホモロジーの増加は遅い。Totaroの曲面では指数の列によって増加と消滅の両方が起こり、一様定数への改善には限界がある。
abstract_source_url: https://arxiv.org/abs/2612.03310
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.03310v1](https://arxiv.org/abs/2612.03310)
- **著者:** Xinyu Du
- **初回投稿日:** 2026-12-02
- **最終更新日:** 2026-12-02
- **主分類・副分類:** math.AG（主分類）; math.AC
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

正標数では消滅を一律に期待できない。論文は消滅の代わりに、冪指数とともにコホモロジー次元がどれほど増えうるかを問う。

数値的に自明な直線束で捻っても同じ上界が通用する。この一様性が三次元の対数標準因子への応用を支える。

## 背景と問題設定

底体は標数 $p>0$ の代数閉体である。数値次元が1でもnef還元の像の次元は1を超えうる。論文が扱うのはまさにこの差がある状況である。

## 主結果

### 一様上界（Theorem 1.1）

次元2以上の滑らかな射影多様体 $Y$ 上で $\nu(L)=1<n(L)$ とする。任意の数値的自明な $P$ と $m\ge1$ に対し
$$
h^1(Y,P(-mL))\le C(Y,L)+\log\_2(m+1).
$$
正の数値的半直線に非零の有効Cartier因子類がなければ定数で抑えられる。

### 上界の鋭さ（Theorem 1.2）

各正標数に滑らかな有理曲面と自己交点ゼロの曲線 $C$ があり、$h^1(S,\mathcal O\_S(-mC))/\log\_p m$ の上極限は $1/2$、一方 $m=p^a$ では一次コホモロジーは消える。

### 半豊富性判定（Theorem 1.3）

射影lc三次元対のnefな有理Cartier因子 $D=K\_X+\Delta$ が数値次元1とする。滑らかな射影解消 $\rho:Y\to X$ 上で $\rho^\ast D\cdot(K\_Y^2+c\_2(T\_Y))>0$ なら $D$ は半豊富である。

### 終端特異点の場合（Theorem 1.4）

射影終端三次元多様体で $K\_X$ がnef、$\nu(K\_X)=1$、$n(K\_X)=3$ なら、滑らかな部分上で同型な解消で $\rho^\ast K\_X\cdot c\_2(T\_Y)=0$ となる。さらに $\operatorname{Alb}(Y)=0$、$\kappa(X)=-\infty$ なら $|\pi\_1^{\mathrm{ét}}(Y)|\le3$ である。

## 証明の見取り図

数値的半直線に有効因子があるとき、因子の逐次的な無限小肥厚上に制限した直線束の位数を追う。寄与する切断の出現頻度が対数増大を与え、三次元では交点から来る増大と比較できる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.03310)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.03310v1) — Introduction（Theorems 1.1–1.4）。
- **Introduction中で言及された主要結果:** 一様上界（Theorem 1.1）、上界の鋭さ（Theorem 1.2）、半豊富性判定（Theorem 1.3）、終端特異点の場合（Theorem 1.4）
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.03310v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
