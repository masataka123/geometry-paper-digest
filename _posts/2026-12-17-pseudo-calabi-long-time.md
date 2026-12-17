---
layout: paper
title: Long time existence of the pseudo-Calabi flow
title_ja: 擬Calabi流の長時間存在
authors: Xiuxiong Chen, Jingrui Cheng, Yulun Xu
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: We prove the conjecture of the first named author, posed in 2007, that the pseudo-Calabi flow exists for all time starting from any smooth K\"ahler metric on a compact K\"ahler manifold. The main analytic result is a H\"older estimate in a fixed background metric for a class of linearized complex Monge--Amp\`ere equations, together with a weighted Dirichlet integral estimate. We obtain both estimates before establishing uniform ellipticity. As an application, we give a flow proof of the theorem of Chen and Cheng that properness of the $K$-energy modulo automorphisms implies the existence of a constant scalar curvature K\"ahler (cscK) metric. Whenever the class contains a cscK metric, the flow converges smoothly and exponentially to a cscK metric from every smooth initial metric in the class.
topic: differential-geometry
tags:
- csck-extremal-kahler-metrics
- monge-ampere-equations
arxiv_id: 2612.25792v1
arxiv_url: https://arxiv.org/abs/2612.25792
arxiv_submitted: '2026-12-16'
arxiv_updated: '2026-12-16'
summary: コンパクトKähler多様体で任意の滑らかな初期計量から出発する擬Calabi流の長時間存在を示す。定スカラー曲率計量を含む類では、初期計量の近さを仮定せず指数収束も得る。
abstract_en: ''
summary_en: On a compact Kähler manifold the pseudo-Calabi evolution continues smoothly from every smooth initial metric. A key estimate controls the pressure in the geometry of a fixed background even while ellipticity may degenerate. If the class admits a constant scalar curvature representative, the flow approaches such a metric exponentially.
abstract_ja: 著者らは線形化された複素Monge–Ampère作用素に対し、一様楕円性を得る前に固定背景計量でのHölder評価と重み付き積分評価を導く。これを用いて擬Calabi流の有限時間での特異化を排除し、自己同型群を法とするKエネルギーの固有性から定スカラー曲率Kähler計量の存在と流の収束を得る。
abstract_source_url: https://arxiv.org/abs/2612.25792
license_name: Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)
license_url: http://creativecommons.org/licenses/by-nc-nd/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.25792v1](https://arxiv.org/abs/2612.25792)
- **著者:** Xiuxiong Chen, Jingrui Cheng, Yulun Xu
- **初回投稿日:** 2026-12-16
- **最終更新日:** 2026-12-16
- **主分類・副分類:** math.DG（主分類）; 副分類なし
- **ライセンス:** [Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)](http://creativecommons.org/licenses/by-nc-nd/4.0/)

## 要約

固定したKähler類でスカラー曲率を一定にする計量を求める方法の一つは、MabuchiのKエネルギーを減少させる流を考えることである。ポテンシャルの空間にDirichlet内積を入れると擬Calabi流を得る。

この流では、各時刻で楕円型方程式を解いて圧力項を決める。計量そのものが時間とともに変化するため、圧力の連続性を固定した尺度で評価できるかが問題になる。

著者らはこの評価を確立し、Chenが2007年に提起した長時間存在予想を証明する。極限となる定スカラー曲率Kähler計量が存在する場合には収束速度まで求める。

## 主結果

### 任意の初期計量からの長時間存在（Theorem 1.1）

コンパクトKähler多様体 $X$ 上で滑らかなKähler計量 $\omega$ を固定し、$g=\omega+dd^c\varphi$、$dd^c=i\partial\bar\partial$ とする。スカラー曲率を $S\_g$、その平均を $\bar S$ とすると、

$$
\partial\_t\varphi=\Delta\_g^{-1}(\bar S-S\_g),\qquad
g>0,\qquad \varphi(0)=0
$$

はすべての $t\geq0$ で滑らかな解をもち、計量 $g(t)$ は一意である。

### 定スカラー曲率計量への収束（Theorem 1.2、Corollary 1.3）

自己同型群の作用を法としてKエネルギーが固有なら、$[\omega]$ に定スカラー曲率Kähler計量が存在する。同じ類の任意の滑らかな初期計量から流はそのような計量へ滑らかに指数収束する。既知の固有性定理により、定スカラー曲率計量の存在を仮定してもこの収束が従う。

### 固定した背景計量での評価（Theorem 1.4）

$\Vert\varphi\Vert\_\infty+\Vert\log(g^n/\omega^n)\Vert\_\infty\leq A$ とする。滑らかな閉実 $(1,1)$ 形式 $\beta$ に対し $\Delta\_g Q=\operatorname{tr}\_g\beta$、$\Vert Q\Vert\_\infty\leq A$ を満たす滑らかな実関数は、ある $\alpha\in(0,1)$ について $\Vert Q\Vert\_{C^\alpha(X,\omega)}\leq C$ を満たす。$\alpha$ は背景と $A$ のみに依存し、$C$ はさらに $\beta$ に依存しうる。任意の $\varepsilon>0$ と滑らかな実関数 $u$ に対し

$$
\int\_X(\operatorname{tr}\_g\omega)u^2g^n
\leq\varepsilon\int\_X|\partial u|\_g^2g^n+C\_\varepsilon\int\_Xu^2g^n
$$

も成り立つ。

## 証明の見取り図

流を $\partial\_t\varphi=\log(g^n/\omega^n)-P$ と書くと、圧力は $\Delta\_g P=\operatorname{tr}\_g\operatorname{Ric}\_\omega-\bar S$ で決まる。著者らは補助計量 $\omega\_s=g/s+dd^c\varphi\_s$ を $s^n\omega\_s^n=e^{\varphi\_s}\omega^n$ で定める。Ricci形式に現れる正の項 $g/s$ を使ってNash不等式を導き、距離関数の近似を通じて異なる計量間で必要な評価を移す。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.25792)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.25792v1) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.2, 1.4, Corollary 1.3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.25792v1
- **確認したライセンス:** [Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)](http://creativecommons.org/licenses/by-nc-nd/4.0/)
- **source\_scope:** Abstract and Introduction
