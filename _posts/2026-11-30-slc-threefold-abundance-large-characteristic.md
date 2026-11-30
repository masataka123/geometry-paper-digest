---
layout: paper
title: Abundance for semi log canonical threefolds in positive characteristic
title_ja: 標数42より大きい体上の半対数的標準三次元対のアバンダンス
authors: Sheng Qin
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: We work over an algebraically closed field $k$ of characteristic $p>42$. We prove the abundance conjecture for semi log canonical threefolds over $k$. As a key step, we prove the finiteness of $B$-pluricanonical representations for surfaces over $k$.
topic: algebraic-geometry
tags:
- minimal-model-program
- positive-characteristic
- singularities
arxiv_id: 2611.35857v1
arxiv_url: https://arxiv.org/abs/2611.35857
arxiv_submitted: '2026-11-26'
arxiv_updated: '2026-11-26'
summary: 代数閉体上の射影的な半対数的標準三次元対で、標数が42より大きければ、ネフな対数標準因子は半豊富である。著者は貼り合わせに必要な曲面の多重標準表現の像の有限性も示す。
abstract_en: ''
summary_en: Qin studies the generation of log pluricanonical systems on threefolds that may be nonnormal. A finiteness theorem for the action of birational symmetries on surface sections supplies the gluing input. The characteristic bound enters the surface argument through the use of tame covers.
abstract_ja: 非正規な三次元空間の正規化で切断を作っても、そのまま元の空間の切断になるとは限らない。曲面上の双有理変換が切断にどう作用するかを制御することにより、この降下の問題を扱う。
abstract_source_url: https://arxiv.org/abs/2611.35857
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2611.35857v1](https://arxiv.org/abs/2611.35857)
- **著者:** Sheng Qin
- **初回投稿日:** 2026-11-26
- **最終更新日:** 2026-11-26
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

対数標準因子がすべての曲線と非負に交わるとき、その正の倍数の切断で基点のない線形系を作れるか。Qinは、非正規な空間も許す半対数的標準三次元対について、標数が42を超える場合にこれを示す。

正規化をとると、多様体の枝の上で切断を扱えるようになる。問題は、枝を元どおりに貼り合わせたとき、そこで得た切断が元の空間に降りるかどうかである。

ここに曲面の双有理変換が現れる。切断の空間に誘導される変換の像が有限であることを別の定理で示し、貼り合わせに用いる。

## 背景と問題設定

半対数的標準特異点は安定多様体のコンパクト化にも現れる。複素数体上の多重標準表現の有限性には微分形式の積分やHodge理論による証明があるが、それを正標数に直接移すことはできない。

## 主結果

### 三次元対の半豊富性（Theorem 1.1）

代数閉体の標数が $p>42$ で、$(X,B)$ が射影的な半対数的標準三次元対なら、$K\_X+B$ がネフであるとき、十分割り切れる正の倍数 $m(K\_X+B)$ の切断がその直線束を生成する。

### 曲面の表現の有限性（Theorem 1.4）

同じ体上の射影的な対数的標準曲面対 $(S,B)$ で $K\_S+B$ がネフなら、$m(K\_S+B)$ がCartierとなる各正整数について、次の表現の像は有限である。
$$
\rho\_m:\mathrm{Bir}(S,B)\longrightarrow\mathrm{Aut}\bigl(H^0(S,m(K\_S+B))\bigr).
$$
対象は群そのものの位数ではなく、切断空間に誘導される作用である。

## 証明の見取り図

藤野の方法で三次元の貼り合わせを曲面の有限性に帰着させる。曲面ではモデルの変更後、対数標準因子の飯高次元で場合を分ける。次元が零のときは指数の上界と標数仮定から馴分岐の指数一被覆をとり、K3曲面やアーベル曲面上の作用へ還元する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2611.35857)
- **Introduction:** [PDF](https://arxiv.org/pdf/2611.35857v1) — 第1節、pp. 1–3を中心とする定理文と証明概略
- **Introduction中で言及された主要結果:** Theorems 1.1、1.4
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2611.35857v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
