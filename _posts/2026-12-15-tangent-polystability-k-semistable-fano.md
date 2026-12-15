---
layout: paper
title: Polystability of the tangent sheaf of K-semistable Fano varieties
title_ja: K半安定Fano多様体の接層の多重安定性
authors: Chenyang Xu, Ziquan Zhuang
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: We give an algebro-geometric proof of the fact that the tangent sheaf of any K-semistable Fano variety is slope polystable. Along the way, we also prove an optimal version of generalized Le Potier-Simpson theorem.
topic: algebraic-geometry
tags:
- fano-varieties
- k-stability
- stability
- vector-bundles-sheaves
- foliations
arxiv_id: 2612.20209v1
arxiv_url: https://arxiv.org/abs/2612.20209
arxiv_submitted: '2026-12-12'
arxiv_updated: '2026-12-12'
summary: K半安定なFano多様体の接層が反標準偏極に関してスロープ多重安定になることを示す。部分層から生じる葉層を反標準切断環のフィルトレーションに結びつけ、スロープが等しい場合に直和分解を得る。
abstract_en: We give an algebro-geometric proof of the fact that the tangent sheaf of any K-semistable Fano variety is slope polystable. Along the way, we also prove an optimal version of generalized Le Potier-Simpson theorem.
summary_en: ''
abstract_ja: 接層の不安定化を仮定すると、代数的に可積分な葉層が現れる。その葉空間上の直像層を用いてK半安定性の不等式を適用し、等号の場合には準エタール被覆上で積構造を導く。証明の過程で、捩れのない層の大域切断数について最良の上界も得る。
abstract_source_url: https://arxiv.org/abs/2612.20209
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.20209v1](https://arxiv.org/abs/2612.20209)
- **著者:** Chenyang Xu, Ziquan Zhuang
- **初回投稿日:** 2026-12-12
- **最終更新日:** 2026-12-12
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

Fano多様体 $X$ のK半安定性は、反標準切断環のフィルトレーションを通して判定できる。一方、接層 $T\_X$ のスロープ安定性は部分層の次数と階数で決まる。著者らは、部分層が定める有理写像を介して二つの判定を結びつける。

従来の計量を経由する議論では、K半安定性から接層の半安定性が、K多重安定性から接層の多重安定性が従っていた。本論文は前者の仮定のもとで後者の結論まで導く。

鍵となるのは、部分層のスロープが接層のスロープに等しい場合である。切断環の二つの数値評価が同時に等号になると、葉層は直和因子となる。

## 主結果

### 接層の分解（Theorem 1.1）

K半安定なFano多様体 $X$ の接層 $T\_X$ は、$-K\_X$ に関してスロープ多重安定である。すなわち、同じスロープをもつ安定層の直和に分解する。$X$ の滑らかさは仮定しない。

### 大域切断の上界（Theorem 1.2）

任意標数の体上の正規射影 $n$ 次元多様体 $X$、非常に豊富な直線束 $L$、階数 $r>0$ の捩れのない連接層 $E$ をとる。$L$ に関する最大スロープが非負なら

$$
h^0(X,E)\le r L^n\binom{\mu\_{\max}(E)/L^n+n}{n}.
$$

等号は $(X,L)=(\mathbb P^n,\mathcal O(1))$ かつ $E\simeq\mathcal O(k)^{\oplus r}$ の場合に限り成り立つ。最大スロープが負なら大域切断は零である。

### 葉層と切断環（Theorem 1.3）

$n$ 次元Fano多様体 $X$ の代数的に可積分な葉層 $F$ が定める有理写像 $f:X\dashrightarrow Y$ をとり、$d=\dim Y>0$ とする。$rK\_X$ がCartierとなる正整数 $r$ を選ぶ。$f$ の不定性を解消する $\pi:X'\to X$、$g=f\circ\pi$ に対し、$g\_\ast \pi^\ast (-K\_X)^{n-1}$ に関する直像層のHarder–Narasimhanフィルトレーションから、$R(X,-rK\_X)$ のフィルトレーション $\mathcal F\_{\mathrm{HN}}$ を得る。

$$
S(\mathcal F\_{\mathrm{HN}})\ge\frac{dr}{n}(-K\_X)^n,\qquad
\mu(\mathcal F\_{\mathrm{HN}})\le r(K\_F-K\_X)\cdot(-K\_X)^{n-1}.
$$

後者には $\mu\_{\min}(F)\ge0$ を仮定する。前者が等号なら、$Y$ を双有理モデルに取り替えた後に有限射 $\phi:X\to Y\times Z$ があり、豊富な有理因子 $L\_1,L\_2$ に対し $-K\_X\sim\_{\mathbb Q}\phi^\ast (p\_Y^\ast L\_1+p\_Z^\ast L\_2)$ となる。両方が等号なら、準エタールGalois被覆 $\psi:Y'\times Z'\to X$ 上で $\psi^{[\ast ]}F=p\_{Z'}^\ast T\_{Z'}$ となり、$F$ は $T\_X$ の直和因子である。

### 一般の体積評価（Theorem 1.4）

連結ファイバーをもつ正規射影多様体間の有理写像で、$X$ 上の巨大な直線束 $L$ と $Y$ 上の巨大かつ可動な実因子 $M$ をとる。正交点積 $\alpha=\langle M^{d-1}\rangle$ で直像層のスロープを測ると、

$$
S(\mathcal F\_{\mathrm{HN}})\ge
\frac{d}{n}\frac{\operatorname{vol}\_X(L)\operatorname{vol}\_Y(M)}
{\langle(\pi^\ast L)^{n-1}\rangle\cdot g^\ast M}.
$$

### 超平面切断（Theorem 1.5）

正規射影多様体 $Y\subset\mathbb P^N$ 上の捩れのない層 $E$ と $V\subset H^0(Y,E)$ について、一般超平面 $i$ 枚の完全交差への制限像を $V\_i$ とする。$1\le j\le d$ で
$$
\dim V\_{d-j}\le\dim V\_{d-j+1}\left(1+\frac{\mu\_{\max}(E)}{j\deg Y}\right)
$$
となる。これを反復するとTheorem 1.2の二項係数が現れる。

### 対数標準スロープ（Theorem 1.6）

$\mathbb Q$-分解的なklt弱Fano多様体で可動曲線類 $\beta$ が $\mu\_{\min,\beta}(F)\ge0$ を満たすなら、$\alpha=g\_\ast \pi^\ast \beta$ に対し $\mu(\mathcal F\_{\mathrm{HN},\alpha})\le r(K\_F-K\_X)\cdot\beta$ である。ここで $\mu$ は切断環のフィルトレーションの対数標準スロープである。

### 直像の最大スロープ（Theorem 1.7）

滑らかな射影多様体間の射 $f:X\to Y$ をとる。各ファイバーは連結で、その次元は一定とする。さらに、$f$ が誘導する葉層は上の最小スロープ条件を満たすとする。捩れのない連接層 $E$ について $\mu\_{\max,f\_\ast \beta}(f\_\ast E)\le\mu\_{\max,\beta}(E)$ となる。

## 証明の見取り図

最大不安定化部分層やJordan–Hölderフィルトレーションの部分層から葉層 $F$ を得る。切断数の評価で $S$ を下から、直像の弱正値性で対数標準スロープを上から抑える。K半安定性による $S\le\mu$ を間に入れると

$$
\frac{(-K\_F)\cdot(-K\_X)^{n-1}}{n-d}\le\frac{(-K\_X)^n}{n}
$$

となる。左辺が右辺に等しいとき、途中の評価もすべて等号となるため、Theorem 1.3の分解が使える。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.20209)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.20209v1) — §1, pp. 1–9
- **Introduction中で言及された主要結果:** Theorems 1.1–1.7, 式 (1.2), (1.4), (1.6)
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.20209v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
