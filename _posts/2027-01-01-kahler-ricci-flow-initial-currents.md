---
layout: paper
title: Kähler-Ricci Flow from Positive Closed Currents on Noncompact Complex Manifolds
title_ja: 非コンパクト複素多様体上の正閉カレントを初期値とする Kähler–Ricci 流
authors: Soumya Ganguly
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
- math.CV
arxiv_abstract: We study the correspondence between instantaneously complete K\"ahler-Ricci flows and their weak initial currents on noncompact complex manifolds. In every complex dimension, we prove that each such flow has a weak initial limit. This limit is a positive closed $(1,1)$-current with vanishing Lelong numbers. Two such flows with the same initial current agree throughout their common interval of existence. On manifolds admitting a complete negative K\"ahler-Einstein metric, we construct a canonical K\"ahler-Ricci flow from every such current. The flow is smooth for all positive times and, after normalization, converges smoothly on compact subsets to the complete K\"ahler-Einstein metric. We establish several geometric criteria for instantaneous completeness, including hyperconvexity in the Stein case. For relatively compact domains, we characterize Steinness by the existence of an instantaneously complete immortal flow from every such current, provided the complex Hessian of
  a bounded smooth function on the domain dominates an ambient K\"ahler metric. In particular, the correspondence holds on every bounded pseudoconvex domain in complex Euclidean space, without any boundary regularity assumption. In every complex dimension at least three, we construct non-Stein domains in complex Euclidean space that admit complete negative K\"ahler-Einstein metrics but no instantaneously complete flow from the Euclidean metric, even for a short time. In complex dimension two, if a domain in a Stein surface admits a complete negative K\"ahler-Einstein metric, then the domain is Stein, without any assumption of relative compactness.
topic: differential-geometry
tags:
- kahler-ricci-flow-solitons
- kahler-einstein-metrics
- noncompact-kahler-geometry
- stein-geometry
- pluripotential-theory
arxiv_id: 2612.49307v1
arxiv_url: https://arxiv.org/abs/2612.49307
arxiv_submitted: '2026-12-30'
arxiv_updated: '2026-12-30'
summary: 正の各時刻で完備な Kähler–Ricci 流は Lelong 数が消える弱初期値を持ち、それによって一意に決まる。逆に初期カレントから作る標準的な流れが完備となる条件を調べ、複素次元3以上での反例を与える。
abstract_en: ''
summary_en: Ganguly recovers an initial current from a flow that is complete at every positive time. An envelope construction in the opposite direction selects a canonical evolution whose smoothness and completeness require separate arguments. Examples in higher dimensions show that the same domain can support a complete negative Einstein metric while failing to admit an instantaneously complete flow from the Euclidean metric.
abstract_ja: 負の完備 Kähler–Einstein 計量が存在すれば、Lelong 数が消える正閉カレントから正の全時刻で滑らかな解を構成できる。規格化するとコンパクト集合上で Einstein 計量に滑らかに収束する。解の完備性には初期値や無限遠の幾何も関わり、有界擬凸領域では境界の滑らかさを仮定せずに完備解が得られる。
abstract_source_url: https://arxiv.org/abs/2612.49307
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.49307v1](https://arxiv.org/abs/2612.49307)
- **著者:** Soumya Ganguly
- **初回投稿日:** 2026-12-30
- **最終更新日:** 2026-12-30
- **主分類・副分類:** math.DG（主分類）、math.CV
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

初期計量が不完備であったり、初期値が距離を定めないカレントであったりしても、正の各時刻には完備な Kähler 計量となる流れを考える。

Ganguly はそのような流れから初期カレントを復元し、同じ初期カレントを持つ二つの流れが一致することを示す。逆向きには劣解の上限を使い、初期カレントだけで決まる発展を構成する。

正の時刻で滑らかになることと、完備になることには違いがある。複素次元 $3$ 以上では、初期値を零から Euclid 計量に変えると、同じ領域で完備解が存在しなくなる例がある。

## 背景と問題設定

連結複素多様体 $M^n$ 上で $\partial\_tg(t)=-\operatorname{Ric}(g(t))$ を考える。各 $t>0$ で計量が完備なとき、流れは即時完備であるという。以下、初期値のクラスとして全点で Lelong 数が零の正閉 $(1,1)$ カレント $T$ を考える。

## 主結果

### 弱初期値と一意性（Theorem 1.1）

滑らかな即時完備解は必ず上記のクラスの弱極限 $T$ を $t\downarrow0$ で持つ。二つの即時完備解が同じ $T$ を持てば共通の存在時間全体で一致する。特に零からの即時完備解の存在は $\operatorname{Ric}(\eta)=-\eta$ となる完備計量の存在と同値で、解は $g(t)=t\eta$ となる（Corollary 1.2）。

### 初期カレントからの構成（Theorem 1.3）

正の滑らかな体積形式 $\nu$ に対し $\theta\_\nu=i\partial\bar\partial\log\nu$ とする。定常方程式 $(\theta\_\nu+i\partial\bar\partial\varphi)^n=e^\varphi\nu$ に粘性劣解があるとする。この段階では任意の正閉カレント $T=\alpha+i\partial\bar\partial\psi$ について

$$
\partial\_t U=\log\frac{(\alpha+t\theta\_\nu+i\partial\bar\partial U)^n}{\nu},\qquad U(0)=\psi
$$

の許容劣解の上限 $U\_T$ も許容劣解である。$g\_T(t)=\alpha+t\theta\_\nu+i\partial\bar\partial U\_T$ は $T$ だけで決まり、即時完備解が存在すればそれと一致する。

### 正時刻での正則化（Theorem 1.4）

負の完備 Einstein 計量 $\eta$ が上の規格化で存在し、$T$ の Lelong 数が消えるとする。$g\_T$ は全時刻 $t>0$ で滑らかな Kähler–Ricci 流となり、

$$
g\_T(t)^n\ge t^n\eta^n,\qquad R\_{g\_T(t)}\ge-n/t
$$

を満たす。ここではまだ $g\_T(t)$ の完備性は結論しない。

### Stein 多様体での滑らかさ（Theorem 1.6）

Stein 多様体ではすべての上記初期値から滑らかな標準解が正の全時刻で得られること、零からの標準解が滑らかな計量となること、負の Kähler–Einstein 計量が存在すること、ある $\nu$ で $\theta\_\nu>0$ かつ $\theta\_\nu^n\ge\nu$ となることは同値である。ここで Einstein 計量は不完備でもよい。

### Carathéodory 計量による下界（Theorem 1.7）

連結 Stein 多様体で無限小 Carathéodory 擬計量 $F\_C$ が各点で非退化なら、標準解は滑らかで $|v|^2\_{(g\_T(t))\_{\mathbb R}}\ge t F\_C(x;v)^2$ が $v\in T\_xM$ に対し成り立つ。$F\_C$ は Einstein 定数 $-1$ の完備円板計量を用いる。規格化した解は負の Einstein 計量に局所滑らかに収束する。

### 体積形式と長時間極限（Theorem 1.8）

完備 Kähler 計量 $h$ と $\nu$ が $\operatorname{Ric}(h)\ge-Kh$、$\kappa h\le\theta\_\nu\le Ch$、$\theta\_\nu^n\ge\nu$ を満たすとする。ただし $K\ge0$、$C\ge\kappa>0$ とする。このとき $g\_0(t)=t\eta\_\ast$ かつ $t^{-1}g\_T(t)\to\eta\_\ast$ が局所滑らかに成り立つ。$\eta\_\ast$ は Einstein 定数 $-1$ の計量の中で体積形式が最大という条件で特徴付けられる。

### 即時完備解の収束（Theorem 1.9）

完備な $\eta$ が存在する場合、正の全時刻で定義された滑らかな即時完備解について

$$
t^{-1}g(t)\longrightarrow\eta\quad\text{in }C^\infty\_{\rm loc}(M),\qquad
\frac1t\int\_0^t\log\frac{g(s)^n}{s^n\eta^n}\thinspace ds\longrightarrow0\quad\text{in }L^q\_{\rm loc}(M)
$$

となる。後者は任意の $1\le q<\infty$ で成り立つ。

### 超凸性の役割（Theorem 1.11）

超凸 Stein 多様体では Theorem 1.6 の同値条件から負の完備 Einstein 計量の存在まで従う。これは定常方程式に Lelong 数が消える粘性劣解があること、またすべての上記初期値からの標準解が即時完備となることと同値である。

### 相対コンパクトな領域（Theorem 1.13）

$D\Subset X$ の閉包の近傍に Kähler 計量 $b$ があり、$D$ 上の有界な滑らかな関数が $i\partial\bar\partial\rho\ge\delta b$（$\delta>0$）を満たすとする。$D$ が Stein であること、負の完備 Einstein 計量があること、零から短時間の即時完備解があること、すべての上記初期値から正の全時刻で一意な即時完備解があることは同値である。特に有界擬凸領域 $D\subset\mathbb C^n$ では境界の正則性は不要である。

### 凸領域と Reinhardt 領域（Theorem 1.16）

凸領域では複素アフィン直線を含まないこと、$(\mathbb C\setminus\lbrace 0\rbrace )^n$ 内の対数像が凸な Reinhardt 領域では対数像が実アフィン直線を含まないことが判定条件となる。それぞれ負の Einstein 計量の存在、完備なものの存在、すべての上記初期値からの即時完備解の一意な大域存在と同値である。

### 強擬凸領域（Theorem 1.17）

滑らかな境界を持つ相対コンパクトな強擬凸領域 $D$ では、標準束 $K\_D$ に曲率が狭義正の滑らかな Hermitian 計量があることが、負の完備 Einstein 計量の存在およびすべての上記初期値からの即時完備解の一意な大域存在と同値になる。

### 初期値によって完備性が変わる例（Theorem 1.18）

$2\le k<n$ ごとに、多項式の零集合の補集合 $N\subset\mathbb C^n$ で、$Z=N\cap\lbrace z\_1=\cdots=z\_k=0\rbrace $ を除いた $M$ が非 Stein となり、負の完備 Einstein 計量を有限体積で持つ例がある。$T=i\partial\bar\partial|z|^2|\_M$ からの標準解は正の各時刻で滑らかだが不完備で、即時完備解は短時間でも存在しない。

### 補集合の制約（Theorem 1.19）

連結 Stein 多様体 $N$ の領域 $M$ で $\mathcal O(N)\to\mathcal O(M)$ が全単射とする。負の完備 Einstein 計量が $M$ にあれば、$N\setminus M$ は余次元 $2$ 以上の閉解析集合で孤立点を持たない。複素 Stein 曲面の領域では負の完備 Einstein 計量の存在から Stein 性が従う（Corollary 1.20）。

## 証明の見取り図

スカラー曲率の下界を局所質量の制御に使い初期値を復元する。計量の順序は一般に保存されないため、体積比の対数の時間積分を比較する。初期値が同じなら両方向の比較から積分が零となり一意性を得る。逆向きには粘性劣解の包絡を正則化し、領域の消耗列に沿った極限で完備性を示すために距離の下界を導く。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.49307)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.49307v1) — §1, pp. 2–11
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.3, 1.4, 1.6–1.9, 1.11, 1.13, 1.16–1.19、Corollaries 1.2, 1.20
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.49307v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
