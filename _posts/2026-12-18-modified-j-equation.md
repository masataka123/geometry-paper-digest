---
layout: paper
title: On the modified $J$-equation
title_ja: 修正J方程式の可解性とトーリック多様体上の数値条件
authors: Ryosuke Takahashi
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: In this paper, we study the modified $J$-equation introduced by Li-Shi. We first show that, on compact K\"ahler manifolds, the solvability of the modified $J$-equation is equivalent to the coercivity of the modified $J$-functional. Motivated by this characterization, we formulate a Nakai-Moishezon type criterion for the existence of solutions to the modified $J$-equation on general compact K\"ahler manifolds. We then verify this conjectural criterion in the case of smooth projective toric varieties. This extends the work of Collins-Sz\'ekelyhidi and provides further evidence for the expected algebro-geometric nature of the modified $J$-equation. As a potential application, we combine our results with Delcroix-Jubert. Assuming our conjectural Nakai-Moishezon type criterion holds in general, we obtain a numerical sufficient condition for the existence of extremal K\"ahler metrics on arbitrary compact K\"ahler manifolds. Along the way, we prove that the reduced delta invariant
  depends continuously on the K\"ahler class, which extends Zhang's continuity theorem for the delta invariant to the reduced setting.
topic: differential-geometry
tags:
- csck-extremal-kahler-metrics
- toric-geometry
arxiv_id: 2207.04953v5
arxiv_url: https://arxiv.org/abs/2207.04953
arxiv_submitted: '2022-07-11'
arxiv_updated: '2026-12-16'
summary: 正則ベクトル場に付随するHamilton関数を組み込んだJ方程式を扱う。修正J汎関数の強圧性によって可解性を特徴づけ、トーリック多様体では部分多様体上の積分による判定を与える。
abstract_en: ''
summary_en: A Hamiltonian term changes the usual trace equation for two Kähler forms. Takahashi relates existence to the growth of an energy on invariant potentials. In the toric setting the test can be made on invariant subvarieties together with a scalar positivity condition.
abstract_ja: 二つのKähler類を固定すると、修正J方程式が解けるかどうかは補助的な不変計量の選び方によらない。一般化した方程式の劣解条件が、解析的な存在問題とトーリック部分多様体上の正値性を結び付ける。
abstract_source_url: https://arxiv.org/abs/2207.04953
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2207.04953v5](https://arxiv.org/abs/2207.04953)
- **著者:** Ryosuke Takahashi
- **初回投稿日:** 2022-07-11
- **最終更新日:** 2026-12-16
- **主分類・副分類:** math.DG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

コンパクト複素多様体 $X$ 上で、固定したKähler形式 $\omega$ のトレースを別のKähler計量で測る。通常のJ方程式はこの値が一定になる計量を求める。

修正版では定数に正則ベクトル場 $v$ のHamilton関数を加える。求める計量を変えると右辺も変わるため、部分多様体に制限するときにもこの項を追う必要がある。

著者は可解性を汎関数の増大度と結び付ける。さらにトーリックな場合には部分多様体による判定を証明する。一般の場合の数値判定は予想として述べられている。

## 背景と問題設定

$n=\dim X$ とし、実トーラス $T$ に不変な $\omega\in\alpha$ と $\hat\chi\in\beta$ を取る。$\operatorname{Im}v\in\operatorname{Lie}(T)$ とし、不変ポテンシャルに対し $\chi\_\varphi=\hat\chi+\frac{i}{2\pi}\partial\bar\partial\varphi>0$ と書く。$\iota\_v\chi\_\varphi=\frac{i}{2\pi}\bar\partial\theta\_v^X(\chi\_\varphi)$ を満たす関数を $\chi\_\varphi^n$ に関する平均が零となるように取る。

## 主結果

### 劣解による判定（Theorem 1.1）

$c>0$ とし、$b=(c\beta^n-n\alpha\cdot\beta^{n-1})/\alpha^n\geq0$ とする。方程式

$$
\operatorname{tr}\_{\chi\_\varphi}\omega+b\frac{\omega^n}{\chi\_\varphi^n}=c+\theta\_v^X(\chi\_\varphi)
$$

が解けるための必要十分条件は、ある不変な $\chi=\chi\_\psi$ が

$$
(c+\theta\_v^X(\chi))\chi^{n-1}-(n-1)\omega\wedge\chi^{n-2}>0
$$

を満たすことである。

### 強圧性（Theorem 1.2）

$c=c\_X=n\alpha\cdot\beta^{n-1}/\beta^n$ と置くと $b=0$ となる。この修正J方程式の可解性は修正J汎関数 $J\_v^\omega$ の強圧性と同値である。

### 代表元の変更（Theorem 1.3）

$\alpha$ の中で不変な $\omega$ を取り替えても可解性は変わらない。

### トーリックな判定（Theorem 1.7）

滑らかな射影トーリック多様体とその実トーラスに対してConjecture 1.4が成り立つ。すなわち $c\_X+\min\_X\theta\_v^X(\chi)>0$ であり、すべての既約トーリック部分多様体 $Y$ で $1\leq p=\dim Y<n$ のとき

$$
\int\_Y\big((c\_X+\theta\_v^X(\chi))\chi^p-p\omega\wedge\chi^{p-1}\big)>0
$$

となることが可解性と同値である。

## 証明の見取り図

部分多様体の近くでHamilton関数を制御しながら劣解を作る。局所的なポテンシャルを平滑化して貼り合わせ、トーラス作用による平均を用いて不変性を確保する。こうして数値条件から大域的な劣解の判定に帰着する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2207.04953)
- **Introduction:** [PDF](https://arxiv.org/pdf/2207.04953v5) — §1, pp. 2–7
- **Introduction中で言及された主要結果:** Theorems 1.1–1.3, 1.7、Conjecture 1.4
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2207.04953v5
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
