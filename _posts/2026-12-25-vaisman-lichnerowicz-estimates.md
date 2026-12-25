---
layout: paper
title: Lichnerowicz estimates and Vaisman rigidity on compact Hermitian surfaces
title_ja: コンパクト Hermitian 曲面の Lichnerowicz 評価と Vaisman 剛性
authors: Jieming Yang
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: We extend the K\"ahler Lichnerowicz estimate to compact Hermitian manifolds under a lower bound on the first Chern-Ricci form. On compact complex surfaces admitting no K\"ahler metrics, we establish Vaisman rigidity under a semipositivity condition involving the Gauduchon-Ricci curvature and torsion. We determine the sharp parameter range in which this condition, a lower bound on the curvature trace and an upper bound on the length of the Albanese circle yield the same eigenvalue estimate. For the Chern connection, deformations of Hopf metrics and their cyclic covers show that both rigidity and the estimate can fail under the corresponding corrected curvature bounds.
topic: differential-geometry
tags:
- curvature
arxiv_id: 2612.40467v1
arxiv_url: https://arxiv.org/abs/2612.40467
arxiv_submitted: '2026-12-24'
arxiv_updated: '2026-12-24'
summary: 第一 Chern–Ricci 形式の正の下界から Hermitian 計量の第一固有値を評価する。Kähler 計量を持たない曲面では、捩率で補正した曲率と Albanese 円の長さにより同じ評価を得るための鋭い条件を決定する。
abstract_en: We extend the K\"ahler Lichnerowicz estimate to compact Hermitian manifolds under a lower bound on the first Chern-Ricci form. On compact complex surfaces admitting no K\"ahler metrics, we establish Vaisman rigidity under a semipositivity condition involving the Gauduchon-Ricci curvature and torsion. We determine the sharp parameter range in which this condition, a lower bound on the curvature trace and an upper bound on the length of the Albanese circle yield the same eigenvalue estimate. For the Chern connection, deformations of Hopf metrics and their cyclic covers show that both rigidity and the estimate can fail under the corresponding corrected curvature bounds.
summary_en: ''
abstract_ja: コンパクト Hermitian 多様体で Kähler の場合と同じ定数の固有値評価を示し、等号を正則ベクトル場で特徴付ける。非 Kähler 曲面では Gauduchon 接続のパラメータに応じて Lee 形式の平行性を導く。Chern 接続の場合には Hopf 曲面の変形と巡回被覆で剛性や固有値評価が破れる。
abstract_source_url: https://arxiv.org/abs/2612.40467
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.40467v1](https://arxiv.org/abs/2612.40467)
- **著者:** Jieming Yang
- **初回投稿日:** 2026-12-24
- **最終更新日:** 2026-12-24
- **主分類・副分類:** math.DG（主分類）、副分類なし
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

コンパクト Kähler 多様体では、Ricci 形式の下界 $\epsilon\omega$ から関数の第一正固有値に対する下界 $2\epsilon$ が従う。Yang は第一 Chern–Ricci 形式を用いれば、与えた計量が Hermitian でも同じ係数が残ることを示す。

ただし第一 Chern–Ricci 形式が正なら、その形式自身が Kähler 計量を与える。そこで Kähler 計量を一つも持たない曲面では、別の接続と捩率による補正を用いる。

補正した形式の半正性から Lee 形式が平行になる範囲では、Albanese 円の長さが固有値に制約を与える。曲率のトレースだけではこの円に由来する小さな固有値を排除できない。

## 背景と問題設定

$\nabla$ を Chern 接続、$\nabla^B$ を Bismut 接続とし、$\nabla^s=(1-s)\nabla+s\nabla^B$ とする。$\rho$ と $\kappa$ はそれぞれ第一、第二 Ricci 形式を表す。$\tau=\Lambda\_\omega\partial\omega$ とし、曲面で

$$
\varrho\_{s,\mu}=\rho\_{\nabla^s}+\mu\bigl(|\tau|^2\omega-i\tau\wedge\bar\tau\bigr)
$$

を考える。$\lambda\_1$ は関数上の $d^\ast d$ の第一正固有値である。

## 主結果

### 第一 Chern–Ricci 形式による評価（Theorem 1.1）

コンパクト連結 Hermitian 多様体で $\rho\_\nabla\ge\epsilon\omega$、$\epsilon>0$ なら $\lambda\_1\ge2\epsilon$ である。等号は、非定数の滑らかな実関数 $u$ が存在し、$\iota\_v\omega=i\bar\partial u$ で定まる $(1,0)$ ベクトル場 $v$ が正則で $\iota\_v\rho\_\nabla=\epsilon i\bar\partial u$ を満たすことと同値である。

### 曲面での狭義不等式（Theorem 1.2）

コンパクト連結複素曲面上の非 Kähler な Gauduchon 計量について

$$
\kappa\_{\nabla^B}\ge\epsilon\omega-2\bigl(|\tau|^2\omega-i\tau\wedge\bar\tau\bigr)
$$

なら $\lambda\_1>2\epsilon$ となる。特に $\kappa\_{\nabla^B}\ge\epsilon\omega+c i\tau\wedge\bar\tau$ なら $c\ge0$ で十分であり、$c<0$ では $\lambda\_1/\epsilon$ に一様な正の下界はない。

### Vaisman 剛性（Theorem 1.4）

以下では $X$ は Kähler 計量を持たないコンパクト連結複素曲面、$\omega$ は Gauduchon 計量とする。$s>0$ なら $\mu\le 2s^2/(s+1)$、$s<0$ なら $\mu<2s$ とする。この範囲で $\varrho\_{s,\mu}\ge0$ なら Lee 形式 $\tau+\bar\tau$ が平行になり、$\omega$ は Vaisman 計量となる。また $b\_1(X)=1$ で、対角型一次 Hopf 曲面からの有限不分岐正則被覆が存在する。

### 周期条件の鋭い範囲（Theorem 1.5）

体積で正規化した Riemannian Albanese トーラスの第一正固有値を $p^2$ とする。上のパラメータ範囲で

$$
\varrho\_{s,\mu}\ge0,\quad \Lambda\_\omega\varrho\_{s,\mu}\ge\epsilon,\quad p^2\ge2\epsilon
\quad\Longrightarrow\quad\lambda\_1\ge2\epsilon
$$

がすべての該当する曲面、計量、$\epsilon>0$ で成立する必要十分条件は $4(2s-\mu)\ge9$ である。長さ $2\pi/p$ の円の固有関数を持ち上げると $\lambda\_1\le p^2$ となるので、周期条件が必要になる。

### Chern 接続の場合（Theorem 1.6）

$s=0$、$\mu<0$ で $\varrho\_{0,\mu}\ge0$ なら、第一 Betti 数と有限被覆については同じ結論を得る。このとき Vaisman 性、$d(\tau+\bar\tau)=0$、$\partial\tau=0$、ある $s\ne0$ と実数 $\nu$ での $\varrho\_{s,\nu}\ge0$ は互いに同値である。半正性だけで平行性までは従わない。

## 証明の見取り図

第一の評価では $\rho\_\nabla$ を Kähler 計量とし、元の体積形式に対する Futaki の重み付き評価を逆計量の比較で移す。§4 で捩率の積分評価と Chern 数の恒等式を組み合わせ、§5 で平行な Lee 形式の周期を使う。§6 では補正曲率とトレースを保つ変形を行い、巡回被覆上で $s=0$ の固有値評価が破れる例を与える。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.40467)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.40467v1) — §1, pp. 1–6
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.2, 1.4–1.6、Proposition 1.3
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.40467v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
