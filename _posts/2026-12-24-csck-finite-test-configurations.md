---
layout: paper
title: A Note on CscK Metrics from Uniform K-Stability
title_ja: 一様K安定性から定スカラー曲率ケーラー計量を得る有限近似
authors: Shaosai Huang
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
- math.AG
arxiv_abstract: Let $(X, L)$ be a polarized projective manifold. For each sufficiently large and divisible $k$ and each prescribed length $S_k>0$, we construct a finite list of test configurations from weighted flags. Given any suitably invariant K\"ahler potential $y$ with vanishing Monge--Amp\`ere energy, Mabuchi $K$-energy $\mathbf{K}(y)\le 0$ and $R=\sup_X y\gg 0$, the Hilbert norm of $y$ on $H^0(X,kL)$ and $R$ select a test configuration from this list. To construct each test configuration in the list, we shift the flag polarization towards the product polarization before adding the log discrepancy term. The finite generation theorem for log canonical rings then yields an ample model. We show that the normalized weak geodesic ray determined by the selected test configuration stays $O(s/\sqrt{k})$-close to the geodesic segment $\gamma_s$ from $0$ to $y$ in the $d_1$-distance for $s\le S_k$. Moreover, the non-Archimedean $K$-energy of this test configuration is at most $\mathbf{K}(y)/R+O(k^{-1/2})$,
  while its reduced $J$-norm is at least the reduced supremum of $y$ divided by $R$, minus $O(k^{-1/2})$. Applied to the Chen--Cheng continuity path and the pseudo-Calabi flow, this gives alternative proofs that reduced uniform $K$-stability implies the existence of a constant scalar curvature K\"ahler (cscK) metric. The proofs avoid passing to a limiting geodesic ray and then approximating it by test configurations.
topic: differential-geometry
tags:
- k-stability
- csck-extremal-kahler-metrics
arxiv_id: 2612.37556v1
arxiv_url: https://arxiv.org/abs/2612.37556
arxiv_submitted: '2026-12-22'
arxiv_updated: '2026-12-22'
summary: 一つのケーラーポテンシャルから有限個の候補の中のテスト配置を選ぶ。その測地線半直線の近似精度とエネルギーの傾きを同時に評価し、簡約一様K安定性から定スカラー曲率計量の存在を導く。
abstract_en: ''
summary_en: A finite list of degenerations suffices to test certain long geodesic segments in the space of Kähler potentials. Huang controls the approximation error and the non-Archimedean energy with the same choice of degeneration. Under reduced uniform stability these bounds exclude the escape of low-energy potentials modulo the central torus.
abstract_ja: 指定された長さの区間で弱測地線を近似する代数的な退化を、切断空間のエルミート形式とポテンシャルの上限から決める。この構成を連続法と擬カラビ流に適用し、計量の存在と流れの収束を示す。
abstract_source_url: https://arxiv.org/abs/2612.37556
license_name: Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)
license_url: http://creativecommons.org/licenses/by-nc-nd/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.37556v1](https://arxiv.org/abs/2612.37556)
- **著者:** Shaosai Huang
- **初回投稿日:** 2026-12-22
- **最終更新日:** 2026-12-22
- **主分類・副分類:** math.DG（主分類）、math.AG
- **ライセンス:** [Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)](http://creativecommons.org/licenses/by-nc-nd/4.0/)

## 要約

定スカラー曲率ケーラー計量の存在を代数的安定性から導くには、ポテンシャルの空間での退化をテスト配置に結び付ける必要がある。

著者は遠くにある一つのポテンシャルを端点とし、そこに向かう測地線分の初めの部分を近似する。近似する区間の長さと切断の次数を先に指定すれば、必要なテスト配置は有限個で済む。

同じ配置について非アルキメデス的エネルギーの上界と簡約ノルムの下界が得られるため、安定性の不等式を直接使える。

## 背景と問題設定

偏極射影多様体 $(X,L)$ に連結簡約代数群 $G\subset\mathrm{Aut}\_0(X,L)$ が作用し、$rL$ に線形化を固定する。$K$ は極大コンパクト部分群、$T=Z(G)^\circ$ は中心の単位成分とする。基準計量は $K$ 不変にとり、モンジュ・アンペールエネルギーを0に正規化する。

## 主結果

### 測地線近似と傾き（Theorem 1.1）

十分大きい $r$ の倍数 $k$ と $S\_k>0$ ごとに、正規で豊富な $G$ 同変テスト配置の有限集合と閾値 $R\_0\ge\max\lbrace k,S\_k\rbrace $ がある。$K$ 不変な正規化ポテンシャル $y$ が $R=\sup\_X y\ge R\_0$、$\mathbf K(y)\le0$ を満たすとする。$R$ と $\mathrm{Hilb}\_k(y)$ から選ぶ配置 $\mathcal X$ の半直線は、$0$ から $y$ への測地線 $\gamma\_s$ に対し、$\Psi\_k=C/\sqrt{k}$ として

$$
d\_1(u\_s^{\mathcal X},\gamma\_s)\le s\Psi\_k\quad(0\le s\le S\_k)
$$

を満たす。さらに $\widehat J\_T$ を $T$ 軌道上で上限の下限をとる汎関数として

$$
\frac{\widehat J\_T(y)}R-\Psi\_k\le J\_T^{\mathrm{NA}}(\mathcal X)\le1+\frac2k,\qquad \mathbf K^{\mathrm{NA}}(\mathcal X)\le\frac{\mathbf K(y)}R+\Psi\_k .
$$

### 存在と収束（Corollary 1.2）

積型を含む全ての正規で豊富な $G$ 同変テスト配置で共通の $\delta>0$ に対し $\mathrm{DF}\ge\delta J\_T^{\mathrm{NA}}$ なら、定スカラー曲率ケーラー計量が存在する。$[\omega'/2\pi]=c\_1(L)$ を満たす任意の初期計量からの擬カラビ流もそのような計量へ滑らかに指数収束する。

## 証明の見取り図

重み付き旗の偏極を積型の方向へずらしてから対数差異を加え、有限生成定理により豊富なモデルを得る。旗とモデルによる誤差 $O(b/k)$ と $O(1/b)$ を $b=\lfloor\sqrt{k}\rfloor$ で釣り合わせる。旗の族のコンパクト性により有限個のモデルを選べる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.37556)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.37556v1) — §1, Theorem 1.1 と §§1.2–1.4
- **Introduction中で言及された主要結果:** Theorem 1.1, Corollaries 1.2, 1.3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.37556v1
- **確認したライセンス:** [Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)](http://creativecommons.org/licenses/by-nc-nd/4.0/)
- **source\_scope:** Abstract and Introduction
