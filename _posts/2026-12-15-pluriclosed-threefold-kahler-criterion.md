---
layout: paper
title: A Kähler criterion for compact pluriclosed threefolds
title_ja: 複素三次元のpluriclosed計量からKähler計量を得る判定条件
authors: Guangzhen Ren, Kai Tang
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: In this paper, we give a cohomological criterion for the existence of K\"{a}hler metrics on compact pluriclosed threefolds. We prove that such a threefold $X$ is K\"{a}hler if and only if some Gauduchon class on $X$ contains a $d$-closed representative. In this case, the Aeppli class of every pluriclosed metric on $X$ contains a K\"{a}hler form. As applications in dimension three, we prove the Fino--Vezzoni and Streets--Tian conjectures and answer a question of Dinew--Popovici.
topic: differential-geometry
tags:
- positivity
arxiv_id: 2612.20003v1
arxiv_url: https://arxiv.org/abs/2612.20003
arxiv_submitted: '2026-12-12'
arxiv_updated: '2026-12-12'
summary: コンパクト複素三次元多様体がpluriclosed計量をもつとする。あるGauduchon類に閉じた代表があれば、任意のpluriclosed計量と同じAeppli類にKähler形式が存在する。
abstract_en: ''
summary_en: Ren and Tang start with a pluriclosed metric and ask whether its Aeppli class contains a Kähler form. In dimension three a closed representative of one Gauduchon class suffices, even if that representative loses positivity. The argument separates the construction of a closed form from the recovery of positivity.
abstract_ja: 三次元では、双次数が異なる二つのAeppli類の間に正値性を移すことができる。これを用いて、balanced計量とpluriclosed計量を併せもつ場合やHermitian-symplectic計量をもつ場合にKähler性を導く。
abstract_source_url: https://arxiv.org/abs/2612.20003
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.20003v1](https://arxiv.org/abs/2612.20003)
- **著者:** Guangzhen Ren, Kai Tang
- **初回投稿日:** 2026-12-12
- **最終更新日:** 2026-12-12
- **主分類・副分類:** math.DG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

コンパクト複素三次元多様体 $X$ 上で、Hermite計量の基本形式 $g$ が $\partial\bar\partial g=0$ を満たすとき、これをpluriclosed計量という。問題は $g$ のAeppli類を変えずに正かつ閉じた形式を得られるかである。

手掛かりとなるのは、別の計量 $\gamma$ の二乗が定めるGauduchon類 $[\gamma^2]\_A$ である。ここで $\partial\bar\partial\gamma^2=0$ とする。この類の中に閉じた代表が一つあればよく、その代表に正値性は要求しない。

逆にKähler形式の二乗は条件を満たす。従って、pluriclosed計量が存在する三次元多様体のKähler性を、双次数 $(2,2)$ の一つの類で判定できる。

## 主結果

### Aeppli類の中での構成（Theorem 1.1）

上の条件のもと、任意のpluriclosed計量 $g$ に対して、ある滑らかな実一形式 $\lambda$ が存在し、
$$
\kappa=g+(d\lambda)^{1,1}
$$
はKähler形式となる。特に $[\kappa]\_A=[g]\_A$ が保たれる。

### 三次元での帰結（Corollaries 1.2–1.4）

balanced計量とpluriclosed計量が存在すれば、両者が別の計量でも $X$ はKählerとなる。これが三次元でのFino–Vezzoni予想である。Hermitian-symplectic計量のAeppli類にはKähler形式が存在し、Streets–Tian予想もこの次元で従う。また $\partial\bar\partial$ 補題が成立する場合にはpluriclosed計量の存在だけで十分である。

## 証明の見取り図

Bott–Chern群からAeppli群への自然な写像 $j\_1$ の核が非零なら、交点形式と極限操作から、Aeppli類が零の非零閉正カレント $T$ を作る。$\Gamma=\gamma^2$ とその閉代表 $\Gamma\_0$ について
$$
0<\int\_X T\wedge\Gamma=\int\_X T\wedge\Gamma\_0=0
$$
となるため $j\_1$ は単射である。次に楕円型作用素の指数とエネルギー恒等式を用いて $[g]\_A$ の閉代表を構成し、最後に $dd^c$ による補正で正値性を得る。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.20003)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.20003v1) — §1, pp. 1–3
- **Introduction中で言及された主要結果:** Theorem 1.1, Corollaries 1.2–1.4
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.20003v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
