---
layout: paper
title: Mixed Monge-Ampere masses of real order and log canonical thresholds
title_ja: 実数次数の混合Monge–Ampère質量と対数的標準閾値
authors: Pham Hoang Hiep
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
arxiv_abstract: We define mixed Monge-Ampere masses of real order for plurisubharmonic functions in the local Cegrell class. We give an integral representation of these masses and prove their log-convexity with respect to the order. We obtain sharp lower bounds for weighted log canonical thresholds and characterize the ideals of finite colength attaining the lower bound for the log canonical threshold in terms of integer mixed masses. We determine the least residual mass for a prescribed first representing measure. When all the weighted log canonical thresholds are prescribed, we determine the least mixed masses of integer order. Using Demailly's approximation theorem, we give formulas for the general and toric infima of the mixed masses of real order and compare them. We also give conditions under which the same toric indicator minimizes the mixed masses of all real orders for prescribed thresholds and the weighted log canonical thresholds for prescribed mixed masses.
topic: several-complex-variables
tags:
- pluripotential-theory
- singularities
- monge-ampere-equations
arxiv_id: 2612.29182v1
arxiv_url: https://arxiv.org/abs/2612.29182
arxiv_submitted: '2026-12-17'
arxiv_updated: '2026-12-17'
summary: 多重劣調和関数の混合Monge–Ampère質量を実数次数へ拡張し、整数次数では区別できない特異性を検出する。重み付き対数的標準閾値と質量の一方を固定し、他方が取り得る最小値を調べる。
abstract_en: ''
summary_en: Two monomial ideals can agree in every integer mixed mass and still give different values between consecutive integers. Hiep describes these intermediate values through measures attached to a plurisubharmonic germ. The resulting extremal problems reveal when a toric model suffices to realize the least possible threshold.
abstract_ja: 実数次数の質量を測度のモーメントで表し、次数に関する対数凸性と閾値の下界を示す。閾値の全体を指定したときの整数次数の最小質量はトーリックな関数で実現できるが、逆向きの極値問題では一般の場合とトーリックな場合に差が生じる。
abstract_source_url: https://arxiv.org/abs/2612.29182
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.29182v1](https://arxiv.org/abs/2612.29182)
- **著者:** Pham Hoang Hiep
- **初回投稿日:** 2026-12-17
- **最終更新日:** 2026-12-17
- **主分類・副分類:** math.CV（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

$\mathbb C^2$ の原点で $I=(x^2,y^3)$ と $J=(x^2,xy,y^4)$ を考える。両者の一次質量は2、二次質量は6である。それでも $1<t<2$ では

$$
e\_t(J)=2^{t-1}+4^{t-1}<2\cdot3^{t-1}=e\_t(I)
$$

となる。整数次数での値だけからは中間の質量を復元できない。

著者は多重劣調和関数の特異性を実数次数の質量の族として捉える。各単位区間で質量を表す測度を構成し、測度の集中と対数的標準閾値の不等式の等号を結び付ける。

逆に、重みを変えたときの閾値をすべて指定して質量を最小化する問題も扱う。極値を実現する関数は、どの次数を最小化するかによって異なり得る。

## 背景と問題設定

$n\geq2$ とし、原点近傍の局所Cegrellクラスに属する負の多重劣調和関数 $u$ と $g(z)=\log\Vert z\Vert $ を取る。$v\_\theta=-(-u)^\theta(-g)^{1-\theta}$ とおき、$0\leq j<n$ を整数、$0\leq\theta\leq1$ として

$$
e\_{j+\theta}(u)=\int\_{\lbrace 0\rbrace }(dd^cu)^j\wedge dd^cv\_\theta\wedge(dd^cg)^{n-j-1}
$$

と定める。$\widehat e\_s(u)$ は $\max(u,ag)$ の質量の $a\to\infty$ での極限である。$t>-n$ に対し $c\_t(u)$ は $\Vert z\Vert ^{2t}e^{-2cu}$ が原点で局所可積分となる $c>0$ の上限を表す。

## 主結果

### 表現測度（Theorem A）

$e\_1(u)>0$ なら質量は有限かつ正で、次数について対数凸である。各 $0\leq j<n$ に対して $[e\_1(u),\infty)$ 上の一意な有限正測度 $\sigma\_j^u$ が存在し、

$$
e\_{j+s}(u)=\int r^s\thinspace d\sigma\_j^u(r)\qquad(0\leq s<1)
$$

となる。最後の測度の一次モーメントは $\widehat e\_n(u)$ である。

### 閾値からの評価（Theorem B）

$e\_1(u)>0$ かつ $\widehat e\_n(u)<\infty$ なら、ほとんど至る所での閾値の微分を使って $0\leq s\leq n$ に対し

$$
\exp\left(-\int\_{-n}^{s-n}\log c'\_t(u)\thinspace dt\right)
\leq\sup\_{a>0}\frac{e\_n(\max(u,ag))}{a^{n-s}}\leq\widehat e\_s(u)
$$

を得る。

### 質量からの評価と等号（Theorem C）

実現可能な質量関数 $F$ を $(0,n)$ 上で固定し、$F(1)>0$ とする。閾値の下限を $c\_{\ast ,t}(F)$ と書く。質量1に正規化した各表現測度の和から質量 $n+t$ を小さい $r$ の側から取り、$1/r$ を積分した値を $R\_F(n+t)$ とすると、$-n<t\leq0$ で $c\_{\ast ,t}(F)\geq R\_F(n+t)$ となる。

特に原点の極大イデアルを根基とするイデアル $I$ について、Corollary 1.2は

$$
c\_0(\log|I|)=\sum\_{j=1}^n\frac{e\_{j-1}(I)}{e\_j(I)}
\quad\Longleftrightarrow\quad
\overline I=\overline{(z\_1^{d\_1},\ldots,z\_n^{d\_n})}
$$

を与える。右辺はある局所座標と正整数 $d\_i$ についての整閉包の等式である。

### 第一表現測度の実現（Theorem D）

$n\geq3$ とし、$[d,\infty)$ 上の全質量 $d>0$ の測度 $\mu$ を固定する。$\sigma\_1^u=\mu$ が実現可能であることと $\int r^{n-1}d\mu(r)<\infty$ は同値である。$D\_\mu(s)=\int\_{(d,\infty)}(r-s)\_+/(r-d)\thinspace d\mu(r)$ とおくと、最小残余質量は

$$
L\_n(\mu)=d^n+n\int\_d^\infty\big(s^{n-1}-(s-D\_\mu(s))^{n-1}\big)\thinspace ds
$$

となる。

### 最小残余質量での閾値（Theorem E）

Theorem Dの最小値で定まる質量関数を $F\_\mu$ とする。$B\_\mu(s)=\sup\_{r>d}\mu(\lbrace r\rbrace )(r-s)\_+/(r-d)$ とすれば

$$
\frac1{c\_{\ast ,t}(F\_\mu)}=\min\_{s\geq d}\max\left\lbrace \frac{s}{n+t},\frac{D\_\mu(s)}2,B\_\mu(s)\right\rbrace .
$$

一つの円周不変な芽で全重みの最小値を実現できる。

### 閾値を指定する逆問題（Theorem F）

$s\geq-1$ で $f(s)=c\_s(u)$ を指定する。実現可能性は $f$ が正の非減少凹関数、$f(s)/(n+s)$ が非増加で、

$$
J(f)=(n-1)^n\int\_{-1}^\infty f(s)^{-n}\thinspace ds<\infty
$$

となることと同値である。残余質量の範囲は $[J(f),\infty)$ となる。全重み $s>-n$ で実現可能な閾値を指定すると、各整数次数の最小質量はそれぞれトーリックな指示関数で実現される。

### 最小値での決定性（Theorem G）

$e\_1(u)>0$ かつ $\widehat e\_n(u)=J(c\_\bullet(u))<\infty$ なら、$e\_1(u)=(n-1)/c\_{-1}(u)$ であり、$0\leq s\leq n-1$ で $\widehat e\_s(u)=e\_1(u)^s$ となる。最後の区間の表現測度も閾値から決まる。

### 最後の表現測度（Theorem H）

$d>0$ とし、$n-1$ 次まで $G\_\sigma(s)=d^s$ とする。最後の区間では全質量 $d^{n-1}$、有限一次モーメントの $[d,\infty)$ 上の測度 $\sigma$ で $G\_\sigma(n-1+\theta)=\int r^\theta d\sigma$ とする。$H(a)=\int\_d^a\sigma((r,\infty))^{-1/(n-1)}dr$ とおくと

$$
c\_{\ast ,t}(G\_\sigma)=\min\_{a\geq d}\frac{n+t+(n-1)H(a)}a
$$

となり、すべての最小値を一つのトーリックな指示関数が実現する。

### 二方向の最小化（Theorem H′）

式(1.13)では最初の $p=n-1$ 区間に順に $0<d\_1\leq\cdots\leq d\_p$ を用い、$F(j+\theta)=d\_1\cdots d\_j d\_{j+1}^\theta$ とする。最後は $[d\_p,\infty)$ 上の全質量 $d\_1\cdots d\_p$、有限一次モーメントの測度で補う。このとき $f(t)=c\_{\ast ,t}(F)$ とすると、逆に $f$ を指定した最小質量も全次数で $F$ に一致し、同じトーリックな指示関数で両方を実現できる。

### トーリックな制限による差（Theorem I）

$n\geq3$ とし $t\_n=n-(n-1)/(1+\sqrt{3-1/n})^2$ とおく。トーリックに実現可能な $F$ で $F(1)>0$ のものを動かすと、$-n<t\leq t\_n$ では

$$
\sup\_F\frac{c^{\mathrm{tor}}\_{\ast ,t}(F)}{c\_{\ast ,t}(F)}
=\max\lbrace 1,\min\lbrace n,n+t\rbrace \rbrace
$$

となる。特に $t=0$ で上限は $n$ だが、その値は達成されない。

## 証明の見取り図

実数次数の質量を表現測度に移し、各測度の全質量と一次モーメントを隣り合う整数次数に対応させる。逆数関数へのJensenの不等式を介して整数次数の評価と結び付ける。一般の芽とトーリックな芽の極値の比較にはDemailly近似が使われる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.29182)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.29182v1) — §1, pp. 1–11
- **Introduction中で言及された主要結果:** Example 1.1、Theorems A–IとH′、Corollary 1.2
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.29182v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
