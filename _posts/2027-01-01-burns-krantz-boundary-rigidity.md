---
layout: paper
title: Boundary rigidity and the Burns-Krantz conjecture
title_ja: Burns–Krantz 予想と境界一点での正則自己写像の剛性
authors: Cheng Lou, Jianyong Qiao, Hongyu Wang, Yumin Zhong
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
arxiv_abstract: In this paper we prove the Burns-Krantz conjecture with the optimal exponent $3$ and obtain a substantially stronger result for bounded domains. More precisely, let $\Omega\subset\mathbb{C}^n$ be a bounded domain and let $p\in\partial\Omega$ be a Dini-smooth boundary point. Without assuming pseudoconvexity or finite type, we prove that a holomorphic self-map $f$ of $\Omega$ is the identity if $f(z)-z=o(|z-p|^3)$ as $z$ approaches $p$ within a single non-tangential approach region. We also establish a boundary rigidity theorem under aninterior cone condition, without assuming boundary smoothness.
topic: several-complex-variables
tags: []
arxiv_id: 2612.49563v1
arxiv_url: https://arxiv.org/abs/2612.49563
arxiv_submitted: '2026-12-31'
arxiv_updated: '2026-12-31'
summary: 有界領域の Dini 滑らかな境界点で、正則自己写像が一つの非接錐内で恒等写像に三次の微小量まで一致すれば、領域全体で恒等写像となる。内部錐の開きだけを使う別の判定も与える。
abstract_en: ''
summary_en: Lou, Qiao, Wang and Zhong determine when a boundary estimate forces a holomorphic self-map to fix every interior point. For a bounded domain, control in just one approach region suffices at a Dini-smooth point. A separate estimate uses the angular opening of interior directions and applies without a smooth boundary.
abstract_ja: 局所的に滑らかで擬凸な有限型境界点において Burns–Krantz 予想を最適指数で解決する。有界領域なら境界の法線の連続度を仮定することで、擬凸性と有限型の条件を外せる。境界が滑らかでない場合には接近方向の角度に応じて十分な接触次数を示す。
abstract_source_url: https://arxiv.org/abs/2612.49563
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.49563v1](https://arxiv.org/abs/2612.49563)
- **著者:** Cheng Lou, Jianyong Qiao, Hongyu Wang, Yumin Zhong
- **初回投稿日:** 2026-12-31
- **最終更新日:** 2026-12-31
- **主分類・副分類:** math.CV（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

正則自己写像が境界の一点で恒等写像に十分高い次数で接すると、内部のすべての点が固定される。問題は必要な次数と、どの方向から近づくときに差を測るかである。

著者らは一つの非接近領域だけで三次の小さいオーダーを仮定する。有界領域では境界点の近くの擬凸性すら要求しない。

境界の微分可能性を仮定しない定理では、領域内に入る複素直線方向の角度を測る。この場合は領域内の全方向からの接近について仮定する。

## 背景と問題設定

領域 $\Omega\subset\mathbb C^n$、$p\in\partial\Omega$、正則写像 $f:\Omega\to\Omega$ をとる。$\delta\_\Omega(z)=\operatorname{dist}(z,\partial\Omega)$ とし、$a>1$ に対し $\Gamma\_a(p)=\lbrace z\in\Omega:|z-p|<a\delta\_\Omega(z)\rbrace $ とおく。凸領域での既知の結果を越えて、境界点近傍の条件から剛性を導けるかが問題となる。

## 主結果

### 三次の接触による剛性（Theorem 1.1）

次のいずれかの場合に、ある $a>1$ について

$$
f(z)-z=o(|z-p|^3)\quad(\Gamma\_a(p)\ni z\to p)
$$

ならば $f=\operatorname{id}\_\Omega$ となる。

- 境界が $p$ の近くで滑らかかつ擬凸で、$p$ が D’Angelo 有限型である。この場合に領域の有界性は不要である。
- $\Omega$ は有界で $p$ は Dini 滑らかである。すなわち境界は近傍で $C^1$ 級で、内向き単位法線は $|\nu(q)-\nu(p)|\le\omega(|q-p|)$ を満たす。ただし $\omega$ は非負単調非減少で $\int\_0^{r\_0}\omega(t)\thinspace dt/t<\infty$ とする。

単位円板でも指数を下げたり、同じ三次で $o$ を $O$ に置き換えたりすることはできない。

### 内部錐による判定（Theorem 1.2）

ある $\varepsilon,\rho>0$ について $0<t<\rho$ で $B(p+tu,\varepsilon t)\subset\Omega$ となる方向 $u$ 全体を $C\_p$ とする。ある単位ベクトル $v$ で $|\phi|<\theta/2$ のとき常に $e^{i\phi}v\in C\_p$ となる角度 $0<\theta\le2\pi$ の上限を $\Theta\_p$ とする。

$\Omega$ が有界で $\Theta\_p>0$ のとき、

$$
s>1+\frac{2\pi}{\Theta\_p},\qquad f(z)-z=O(|z-p|^s)\quad(\Omega\ni z\to p)
$$

なら $f=\operatorname{id}\_\Omega$ である。$C^1$ 境界では $\Theta\_p=\pi$ であり、任意の $s>3$ が使える。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.49563)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.49563v1) — §1, pp. 1–2
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.2、Definition 1.1
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.49563v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
