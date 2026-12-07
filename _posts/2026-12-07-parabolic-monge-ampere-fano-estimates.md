---
layout: paper
title: A priori estimates for parabolic Monge-Ampere equations on Fano manifolds
title_ja: Fano多様体上の二つの放物型方程式の先験評価
authors: Nikita Klemyatin
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: Consider a Fano manifold $X$ with $\omega_0 \in c_1(X) - [\eta]$, where $\eta \geq 0$ is smooth. We establish a Harnack-type estimate and a new gradient estimate for the inverse Monge-Ampere flow and for the normalized twisted K\"ahler-Ricci flow. Using these estimates, we establish smooth convergence for both flows when the underlying manifold admits a twisted K\"ahler--Einstein metric. For the K\"ahler-Ricci flow starting from an invariant initial metric, our proof avoids the Perelman's estimates.
topic: differential-geometry
tags:
- fano-varieties
- kahler-einstein-metrics
- kahler-ricci-flow-solitons
- monge-ampere-equations
arxiv_id: 2612.05726v1
arxiv_url: https://arxiv.org/abs/2612.05726
arxiv_submitted: '2026-12-03'
arxiv_updated: '2026-12-03'
summary: 逆Monge–Ampère流とねじれケーラー・リッチ流について、ポテンシャルの上下を結び付ける評価を示す。ねじれケーラー・アインシュタイン計量が存在するとき、各流に適した初期条件から滑らかな指数収束が従う。
abstract_en: Consider a Fano manifold $X$ with $\omega_0 \in c_1(X) - [\eta]$, where $\eta \geq 0$ is smooth. We establish a Harnack-type estimate and a new gradient estimate for the inverse Monge-Ampere flow and for the normalized twisted K\"ahler-Ricci flow. Using these estimates, we establish smooth convergence for both flows when the underlying manifold admits a twisted K\"ahler--Einstein metric. For the K\"ahler-Ricci flow starting from an invariant initial metric, our proof avoids the Perelman's estimates.
summary_en: ''
abstract_ja: 二つの流れに共通する難点は、ポテンシャルの上限を押さえても下限が直ちには従わないことである。著者はリッチポテンシャルの先験的な制御を使わず、この隔たりを時空間の積分評価で埋める。
abstract_source_url: https://arxiv.org/abs/2612.05726
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.05726v1](https://arxiv.org/abs/2612.05726)
- **著者:** Nikita Klemyatin
- **初回投稿日:** 2026-12-03
- **最終更新日:** 2026-12-03
- **主分類・副分類:** math.DG（主分類）; 副分類なし
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

Fano 多様体上で計量を時間発展させ、ねじれケーラー・アインシュタイン方程式の解を得る二つの方法を比較する。流れの方程式は異なるが、一様評価を得る段階を共通化できる。

第一段階ではポテンシャルの一様有界性から高階微分の有界性を導く。第二段階では最小値の落ち込みを最大値で評価し、一様有界性自体を調べる。

極限計量の存在を仮定した応用では、逆流とリッチ流に課す対称性が異なる。特に後者の証明は Perelman の評価を使用しない。

## 背景と問題設定

滑らかな半正値形式を $\eta$ とし、初期ケーラー類を $c\_1(X)-[\eta]$ とする。ポテンシャルの正規化を固定した上で、時刻ごとの振幅と高階微分を一様に制御することが問題となる。

## 主結果

### 一様有界性からの正則性（Theorem 1.1）

いずれの流れでも $\Vert \varphi(t)\Vert \_{C^0}\le A$ が一様に成り立てば、リッチポテンシャルの $C^0$ ノルムと $\varphi$ の各 $C^k$ ノルムが有界となり、ねじれケーラー・アインシュタイン計量へ指数収束する。

### 時空間 Harnack 評価（Theorem 1.2）

$\varphi(0)=0$ とする。$\varepsilon>0$ ごとに背景データで決まる定数があり、$V=\int\_X\omega\_0^n$ として
$$
-\inf\_{X\times[0,T]}\varphi\le C\_{1,\varepsilon}\log\left(\sup\_{0\le t\le T}V^{-1}\int\_X e^{-(2+\varepsilon)\varphi(t)}\omega\_0^n\right)+C\_{1,\varepsilon}
\le C\_{2,\varepsilon}\bigl(\sup\_{X\times[0,T]}\varphi+1\bigr).
$$
極限計量の存在をこの評価には仮定しない。

### 滑らかな指数収束（Theorem 1.3）

$\operatorname{Ric}(\omega\_{\rm KE})=\omega\_{\rm KE}+\eta$ の解があれば、逆 Monge–Ampère 流は指定類の任意の初期計量から滑らかに指数収束する。ねじれリッチ流では $\operatorname{Aut}^0(X,\eta)$ の中心が有限で、初期計量が極大コンパクト部分群 $K$ に不変なら、一意な $K$ 不変解へ同様に収束する。

## 証明の見取り図

Harnack 評価では ABP 型の議論と Moser–Trudinger 不等式を組み合わせる。ポテンシャルの下限を得る段階にリッチポテンシャルの一様評価を先に要求しないため、後者を仮定する従来の議論とは論理の順序が異なる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.05726)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.05726v1) — Introduction の主定理とその証明方針。
- **Introduction中で言及された主要結果:** 一様有界性からの正則性（Theorem 1.1）、時空間 Harnack 評価（Theorem 1.2）、滑らかな指数収束（Theorem 1.3）
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.05726v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
