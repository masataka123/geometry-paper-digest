---
layout: paper
title: A Liouville theorem for positive harmonic functions on Kähler--Ricci shrinkers
title_ja: 縮小ケーラー・リッチソリトンの正調和関数
authors: Jianyu Ou, Xingyu Song, Ling Wu
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: In this paper, we show that every positive harmonic function on a complete non-compact gradient K\"ahler--Ricci shrinker is constant. We also prove that the dimension of the space of harmonic functions of polynomial growth in K\"ahler-Ricci shrinker is finite.
topic: differential-geometry
tags:
- kahler-ricci-flow-solitons
- noncompact-kahler-geometry
arxiv_id: 2612.33155v1
arxiv_url: https://arxiv.org/abs/2612.33155
arxiv_submitted: '2026-12-20'
arxiv_updated: '2026-12-20'
summary: 完備な勾配型縮小ケーラー・リッチソリトン上で正の調和関数は定数になる。ファノファイブレーションのファイバー平均を用いて、多項式増大する調和関数の空間の次元も評価する。
abstract_en: In this paper, we show that every positive harmonic function on a complete non-compact gradient K\"ahler--Ricci shrinker is constant. We also prove that the dimension of the space of harmonic functions of polynomial growth in K\"ahler-Ricci shrinker is finite.
summary_en: ''
abstract_ja: 重みを付けない通常のラプラシアンについてリウヴィル型定理を示す。非コンパクトな場合には、増大次数を指定した調和関数の空間が有限次元であり、その次元は次数の多項式で抑えられる。
abstract_source_url: https://arxiv.org/abs/2612.33155
license_name: Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)
license_url: http://creativecommons.org/licenses/by-sa/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.33155v1](https://arxiv.org/abs/2612.33155)
- **著者:** Jianyu Ou, Xingyu Song, Ling Wu
- **初回投稿日:** 2026-12-20
- **最終更新日:** 2026-12-20
- **主分類・副分類:** math.DG（主分類）、副分類なし
- **ライセンス:** [Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)](http://creativecommons.org/licenses/by-sa/4.0/)

## 要約

縮小ソリトンにはポテンシャルに由来する重み付きラプラシアンが自然に現れる。本論文で扱う正調和関数は通常のラプラシアンの解である。

正であることだけから定数性を導くため、著者らはソリトンに付随するファノファイブレーションを使う。ファイバー方向に平均すると失われる情報を定量的に調べるのが要点である。

同じ平均操作は、符号を変えてよい調和関数についても役立つ。増大の速さを指定すれば、独立な関数の個数に上界を与えられる。

## 背景と問題設定

ソリトンのポテンシャルを $f$ とする。$\Delta u=0$ でも $\langle\nabla f,\nabla u\rangle$ は消えるとは限らない。さらに $|\nabla f|$ を含む局所評価は大きい球で弱くなり、重み付き調和関数に対する既知の定数性をそのまま移せない。

## 主結果

### 正調和関数（Theorem 1.1）

完備連結な勾配型縮小ケーラー・リッチソリトン $(M,g,J,f)$ 上では、$u>0$ かつ $\Delta u=0$ なら $u$ は定数である。有限ディリクレエネルギーは仮定しない。有界な調和関数にも定数を加えてこの結論を適用できる。

### 多項式増大する関数（Theorem 1.2）

さらに $M$ を非コンパクトとし、$o\in M$ を固定する。$|u(x)|\le C\_u(1+d\_g(o,x))^d$ を満たす実調和関数の空間を $H\_d(M)$ とする。ソリトンのみに依存する $C\_M,A\_M>0$ があり、

$$
\dim\_{\mathbb R}H\_d(M)\le C\_M(1+d)^{A\_M}\qquad(d\ge0)
$$

となる。

## 証明の見取り図

Sun–Zhang のファイブレーション $M\to Y$ で底が曲線なら体積増大から放物性を使える。高次元ではファイバー平均に関するスカラー方程式が直接には得られない。そこで平均による二乗ノルムの損失を評価し、$f$ の劣位集合で重み付きポアンカレ不等式を得る。非定数なら標準偏差が平均より速く増えることから正値性との矛盾を導き、次元評価には底空間での計数を用いる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.33155)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.33155v1) — §1, pp. 1–2
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.2
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.33155v1
- **確認したライセンス:** [Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)](http://creativecommons.org/licenses/by-sa/4.0/)
- **source\_scope:** Abstract and Introduction
