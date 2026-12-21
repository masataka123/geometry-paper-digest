---
layout: paper
title: A Numerical Vanishing Theorem for Nef Vector Bundles
title_ja: ネフベクトル束の数値的消滅定理
authors: Linwei Zhang
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: Let $E$ be a nef vector bundle on a smooth complex projective variety $X$, and put $L=\OO_{\PP_X(E)}(1)$. We prove that $H^q(X,\Omega_X^p\otimes E)=0$ if $\nu(L|_V)>2\dim V-p-q$ for every irreducible subvariety $V$ of $\PP_X(E)$ of dimension at least $\max\{p,q\}$. We deduce this from a vanishing theorem for the graded pieces of the Du Bois complex. We give examples showing that none of the dimensions in the hypothesis can be omitted in general. For nef line bundles on smooth complex projective varieties, our result answers the question of Esnault and Viehweg on replacing $b$-ampleness and Iitaka dimension by numerical conditions.
topic: algebraic-geometry
tags:
- vector-bundles-sheaves
- positivity
arxiv_id: 2612.28740v1
arxiv_url: https://arxiv.org/abs/2612.28740
arxiv_submitted: '2026-12-17'
arxiv_updated: '2026-12-17'
summary: ネフベクトル束を係数とする微分形式のコホモロジーの消滅を、射影束上の数値次元で判定する。調べるべき部分多様体の次元の範囲はコホモロジーの双次数から決まり、一般には狭められない。
abstract_en: ''
summary_en: The numerical dimension of the tautological line bundle on the whole projective bundle can miss a locus where positivity degenerates. Zhang identifies which dimensions of subvarieties must be tested for each cohomology group. A version for singular schemes allows these tests to be retained during induction.
abstract_ja: 滑らかな複素射影多様体上で、ネフベクトル束の普遍商直線束を部分多様体に制限して数値次元を測る。各制限に対する下界からLe Potier型の消滅を得る。特異な部分多様体も扱えるようにDu Bois複体の次数付き成分に対する消滅を示す。
abstract_source_url: https://arxiv.org/abs/2612.28740
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.28740v1](https://arxiv.org/abs/2612.28740)
- **著者:** Linwei Zhang
- **初回投稿日:** 2026-12-17
- **最終更新日:** 2026-12-17
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

滑らかな複素射影多様体 $X$ 上のネフベクトル束 $E$ に対し、$H^q(X,\Omega\_X^p\otimes E)$ はいつ消えるか。著者は一次元商をパラメータづける射影束 $Y=\mathbb P\_X(E)$ 上でこの問題を扱う。

普遍商直線束 $L=\mathcal O\_Y(1)$ が巨大でも、部分多様体上で正値性が失われ得る。例えば $X=\mathbb P^2$、$E=\mathcal O\oplus\mathcal O(1)$ では $\nu\_Y(L)=3$ だが $H^2(X,K\_X\otimes E)\simeq\mathbb C$ である。$Y$ を一点での $\mathbb P^3$ の爆発とみると、例外平面上で必要な条件が破れる。

本論文は各部分多様体上で必要となる数値次元の下界を与える。直線束の場合には、半豊富性に基づく条件を数値条件に置き換えるEsnault–Viehwegの問いに答える。

## 主結果

### 双次数ごとの消滅（Theorem 0.1）

$m=\dim X$、$n=\operatorname{rank}E$、$0\leq p,q\leq m$ とする。$\dim V\geq\max\lbrace p,q\rbrace $ を満たすすべての既約閉部分多様体 $V\subseteq Y$ について

$$
\nu\_V(L)=\nu(L|\_V)>2\dim V-p-q
$$

ならば $H^q(X,\Omega\_X^p\otimes E)=0$ である。$E$ が豊富なら $p+q>m+n-1$ というLe Potierの範囲を得る。$n=1$ かつ $p=m$ なら $q>m-\nu\_X(E)$ で十分である。

### 特異空間への拡張（Theorem 0.3）

純次元 $d$ の被約複素射影スキーム $T$ 上のネフ直線束 $M$ を取る。$p,q\geq0$、$a=\max\lbrace p,q\rbrace $ とし、

$$
B\_a(T,M)=\max\_{\dim V\geq a}\lbrace 2\dim V-\nu\_V(M)\rbrace
$$

とおく。最大値は $T$ の既約閉部分多様体について取り、空集合なら $-\infty$ とする。$p+q>B\_a(T,M)$ ならばDu Bois複体の次数付き成分について $\mathbb H^q(T,\underline{\Omega}\_T^p\otimes M)=0$ となる。

## 証明の見取り図

Le Potier同型で直線束に帰着する。$p+q=d+1$ の場合は特異点解消上の対数的消滅定理によって低次元の閉部分スキームへ移る。$p+q\geq d+2$ の場合は一般超平面切断 $H$ に対する公式

$$
B\_{a-1}(H,M|\_H)=\max\lbrace d-1,B\_a(T,M)-2\rbrace
$$

を使う。余法束列で双次数がともに1下がっても帰納法に必要な不等式が保たれる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.28740)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.28740v1) — Introduction, pp. 1–3
- **Introduction中で言及された主要結果:** Theorems 0.1, 0.3、Corollary 0.2
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.28740v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
