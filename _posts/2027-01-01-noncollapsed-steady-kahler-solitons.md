---
layout: paper
title: Ricci flatness of strongly $κ$-noncollapsed steady gradient Kähler-Ricci solitons
title_ja: 強い非崩壊条件と定常勾配 Kähler–Ricci ソリトンの Ricci 平坦性
authors: Yuxing Deng, Jiaran Zhang
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: In this paper, we introduce a generalized Nash entropy on the normalized steady gradient Ricci soliton. With the help of this generalized Nash entropy, we prove that a complete steady gradient K\"ahler--Ricci soliton which is strongly $\kappa$-noncollapsed is Ricci-flat. In complex dimension two, a complete $\kappa$-noncollapsed steady gradient K\"ahler--Ricci soliton is Ricci-flat. In complex dimension at least three, we give counterexamples. More precisely, there are non-Ricci-flat steady gradient K\"ahler--Ricci solitons which are $\kappa$-noncollapsed but not strongly $\kappa$-noncollapsed in dimension at least three.
topic: differential-geometry
tags:
- kahler-ricci-flow-solitons
- noncompact-kahler-geometry
- curvature
arxiv_id: 2612.48628v1
arxiv_url: https://arxiv.org/abs/2612.48628
arxiv_submitted: '2026-12-30'
arxiv_updated: '2026-12-30'
summary: スカラー曲率を用いる強い非崩壊条件を課すと、完備な定常勾配 Kähler–Ricci ソリトンは Ricci 平坦となる。通常の非崩壊条件だけで同じ結論を得られるかは複素次元に依存する。
abstract_en: ''
summary_en: Deng and Zhang distinguish two volume conditions by the curvature quantity that determines the admissible radii. The stronger condition rules out non-Ricci-flat steady gradient Kähler solitons in all dimensions. Their examples show why a weaker hypothesis that works on complex surfaces does not suffice in higher dimensions.
abstract_ja: 一般化 Nash エントロピーの単調性と熱核評価を使って、強い非崩壊条件のもとで非零の Ricci 曲率を排除する。複素次元2では全曲率テンソルを使う通常の非崩壊条件でも十分だが、3以上の各次元で反例を構成する。
abstract_source_url: https://arxiv.org/abs/2612.48628
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.48628v1](https://arxiv.org/abs/2612.48628)
- **著者:** Yuxing Deng, Jiaran Zhang
- **初回投稿日:** 2026-12-30
- **最終更新日:** 2026-12-30
- **主分類・副分類:** math.DG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

閉多様体の Ricci 流の特異点を拡大したとき、Ricci 平坦でない定常勾配 Kähler–Ricci ソリトンが現れるか。著者らは特異点モデルが満たす強い非崩壊条件から、これを否定する。

非崩壊条件は、曲率が小さい球の体積に下限を与える。全曲率テンソルを測るか、スカラー曲率だけを測るかで、下限を要求する球の範囲が変わる。

複素曲面では弱い方の条件でも剛性が成り立つ。高次元では曲率が有界で Ricci 曲率が非負でもこの結論が崩れる。

## 背景と問題設定

完備連結な $(M^{2n},g,J,f)$ 上で $R\_{i\bar j}=\nabla\_i\nabla\_{\bar j}f$、$\nabla\_{\bar i}\nabla\_{\bar j}f=0$ とする。任意の $p\in M$、$r>0$ に対し

$$
\sup\_{B\_g(p,r)} R\le r^{-2}\Longrightarrow\operatorname{Vol}B\_g(p,r)\ge\kappa r^{2n}
$$

となるのが強い $\kappa$ 非崩壊条件である。左辺の $R$ を $|\operatorname{Rm}|$ に置き換えたものが通常の条件である。

## 主結果

### 強い非崩壊からの剛性（Theorem 1.2）

強い条件を全尺度で満たせば $\operatorname{Ric}(g)=0$ となる。曲率の正値性は仮定しない。特に閉多様体の Ricci 流から特異点モデルとして生じる定常勾配 Kähler–Ricci ソリトンは Ricci 平坦である（Corollary 1.3）。

### エントロピーの単調性（Theorem 1.4）

実次元 $m$ の完備定常勾配 Ricci ソリトンで $R+|\nabla f|^2=1$ とし、Ricci 平坦でないとする。$L=\Delta+\nabla\_{\nabla f}$ の測度 $e^f dV\_g$ に関する最小正熱核を $u(t,x,y)$、$q\_t(y)=e^{f(y)}u(t,x,y)$ とすると、

$$
N\_x(t)=-\int\_M q\_t\log q\_t\thinspace dV\_g-\frac m2\log(4\pi e t)
$$

は正の時間で局所絶対連続かつ単調非増加で、$N\_x(t)\le C(m)$ となる。この結果は複素構造を必要としない。

### 複素曲面での改善（Theorem 1.5）

$n=2$ では通常の $\kappa$ 非崩壊条件を全尺度で仮定すれば Ricci 平坦である。各 $n\ge3$ では通常の条件を満たす非 Ricci 平坦な例が存在する。

## 証明の見取り図

$\alpha=(J\nabla f)^\flat$ という一形式と完全形式の重み付き二乗距離を評価する。Ricci 平坦でなければ熱核のエントロピーの対数増大率が落ちる。他方、強い非崩壊と熱核の Harnack 評価から典型的な中心で体積の下界を得る。二つの増大率が矛盾する。複素曲面ではスカラー曲率の小さい点での局所曲率評価をさらに使う。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.48628)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.48628v1) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorems 1.2, 1.4, 1.5、Corollary 1.3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.48628v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
