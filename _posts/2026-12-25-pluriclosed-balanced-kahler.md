---
layout: paper
title: Pluriclosed and balanced metrics on compact complex manifolds
title_ja: コンパクト複素多様体上の pluriclosed 計量と balanced 計量
authors: Diego Conti, Luigi Marigliano
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: 'We prove the Fino-Vezzoni conjecture: a compact complex manifold admitting a pluriclosed metric and a balanced metric is K\"ahler. We show that the total volume is bounded in the Aeppli class of the pluriclosed metric and we construct measurable maximizers for any prescribed volume form. We also construct a closed positive $(1,1)$-current whose absolutely continuous part has positive total volume. The bound and the existence of this current imply that the manifold belongs to the Fujiki class $\mathcal C$, by a criterion of Boucksom, Guedj and Lu. A theorem of Chiose then gives the conclusion.'
topic: differential-geometry
tags:
- pluripotential-theory
- positivity
arxiv_id: 2612.39756v1
arxiv_url: https://arxiv.org/abs/2612.39756
arxiv_submitted: '2026-12-23'
arxiv_updated: '2026-12-23'
summary: コンパクト複素多様体上に pluriclosed 計量と balanced 計量が別々に存在するとき、Kähler 計量を構成できるか。著者らは Aeppli 類の体積と正カレントを用いて Fino–Vezzoni 予想の別証明を与える。
abstract_en: 'We prove the Fino-Vezzoni conjecture: a compact complex manifold admitting a pluriclosed metric and a balanced metric is K\"ahler. We show that the total volume is bounded in the Aeppli class of the pluriclosed metric and we construct measurable maximizers for any prescribed volume form. We also construct a closed positive $(1,1)$-current whose absolutely continuous part has positive total volume. The bound and the existence of this current imply that the manifold belongs to the Fujiki class $\mathcal C$, by a criterion of Boucksom, Guedj and Lu. A theorem of Chiose then gives the conclusion.'
summary_en: ''
abstract_ja: pluriclosed 計量の Aeppli 類の中で体積の上限が有限であることを示し、指定した体積形式に対して可測な最大化解を得る。さらに絶対連続部分の体積が正となる閉正カレントを構成する。この二つの性質から Fujiki 類に入ることが従い、Chiose の定理が適用できる。
abstract_source_url: https://arxiv.org/abs/2612.39756
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.39756v1](https://arxiv.org/abs/2612.39756)
- **著者:** Diego Conti, Luigi Marigliano
- **初回投稿日:** 2026-12-23
- **最終更新日:** 2026-12-23
- **主分類・副分類:** math.DG（主分類）、副分類なし
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

一つの Hermitian 計量が pluriclosed かつ balanced ならば、その計量は Kähler である。Fino–Vezzoni 予想では二つの条件を別々の計量が満たしてよい。

著者らは pluriclosed 計量を固定した Aeppli 類の中で動かす。滑らかな体積最大化解が存在すれば、第一変分から balanced 条件が従う。難点はそのような滑らかな解の存在を前提にできないことである。

そこで体積形式を指定し、まず可測な解を構成する。さらに体積形式を解に応じて選び直し、Fujiki 類に属することを判定するための閉正カレントを得る。

## 背景と問題設定

複素次元 $n$ のコンパクト複素多様体 $X$ 上で $\partial\bar\partial\omega\_0=0$、$d(\gamma^{n-1})=0$ とし、$\int\_X\gamma^n=1$ に正規化する。曲面では $\gamma$ がすでに Kähler なので、主に $n\ge3$ を扱う。

著者らは三次元の Ren–Tang と任意次元の Chen–Zheng による証明に言及する。本論文の変分法では計量に点ごとの上界を課し、局所座標で平行移動したものと比較する。

## 主結果

### 二つの計量からの Kähler 性（Theorem A）

$\omega\_0$ と $\gamma$ が存在すれば $X$ は Kähler 計量を持つ。与えた二つの計量が一致する必要はない。

### 体積の上限と可測解

$S$ を $\omega\_0+\partial v+\bar\partial\bar v>0$、$v\in\Omega^{0,1}(X)$ の形の計量全体とする。$\int\_X\rho\gamma^n=1$ を満たす滑らかな正関数 $\rho$ ごとに、可測な形式 $A\_\rho$ が存在し、

$$
V=\sup\_{\omega\in S}\int\_X\omega^n<\infty,\qquad A\_\rho^n=V\rho\gamma^n
$$

がほとんど至る所で成り立つ。上限 $V$ は $\rho$ に依存しない。

## 証明の見取り図

$r=\omega^n/(\rho\gamma^n)$ に対して $-\frac1n\int\_X r^{-n}\rho\gamma^n$ を最大化する。退化して $r$ が小さくなる領域をこの汎関数が強く制御する。§§1–3 で有界な計量の極限を調べ、§4 で balanced 条件により $\int\_X\operatorname{tr}\_\gamma\omega\thinspace \gamma^n$ が一定になることを使って上界を外す。

可測解を切り取ると微分に誤差が生じる。§§5–6 では不動点論で密度を選び、誤差が消えるようにして閉正 $(1,1)$ カレント $T$ を得る。$\int\_X(T\_{\mathrm{ac}})^n>0$ と $V<\infty$ から Boucksom–Guedj–Lu の判定法で $X$ は Fujiki 類に入り、Chiose の定理と $\omega\_0$ の存在から結論が従う。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.39756)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.39756v1) — 冒頭の導入部, pp. 1–4（§1 の前）
- **Introduction中で言及された主要結果:** Theorem A、Lemma 6.3、Proposition 6.2
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.39756v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
