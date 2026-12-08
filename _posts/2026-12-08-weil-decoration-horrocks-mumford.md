---
layout: paper
title: The Weil Decoration of the Horrocks-Mumford Bundle
title_ja: 反射層を記述するWeil因子とHorrocks–Mumford束
authors: Klaus Altmann, Andreas Hochenegger, Frederik Witt
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: For a normal algebraic variety we generalise the relation between reflexive rank one sheaves and Weil divisors to reflexive sheaves of arbitrary rank and so-called Weil decorations. As an application, we define and study the celebrated Horrocks-Mumford bundle in terms of this formalism.
topic: algebraic-geometry
tags:
- vector-bundles-sheaves
arxiv_id: 2603.22979v3
arxiv_url: https://arxiv.org/abs/2603.22979
arxiv_submitted: '2026-03-24'
arxiv_updated: '2026-12-05'
summary: 正規多様体上の反射層を、その一般点での各ベクトルにWeil因子を対応させるデータで記述する。核・商に対する計算法から、射影四次元空間上のHorrocks–Mumford束を再構成する。
abstract_en: ''
summary_en: Divisors encode rank-one reflexive sheaves on a normal variety. The authors retain information in higher rank by attaching divisor coefficients to individual generic vectors. Kernel and quotient rules then make the classical Horrocks–Mumford bundle accessible to explicit computation.
abstract_ja: 階数1で知られる因子と反射層の関係を、ベクトルごとに各素因子での位数を記録する方法で高階数に広げる。モナドを使った計算と、局所的な留数体のデータからの逆構成が対応する。
abstract_source_url: https://arxiv.org/abs/2603.22979
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2603.22979v3](https://arxiv.org/abs/2603.22979)
- **著者:** Klaus Altmann, Andreas Hochenegger, Frederik Witt
- **初回投稿日:** 2026-03-24
- **最終更新日:** 2026-12-05
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

階数1の層なら、その有理切断の零点と極を因子で記録できる。高階数では一般点の異なるベクトルが素因子に沿って異なる挙動を示すため、一つの因子だけで同じ情報を保持することはできない。

著者らは各非零ベクトル $e$ に因子 $W(e)$ を付ける。層準同型も、このデータと両立する関数体上の線形写像として捉えられる。

この翻訳によって、モナドから層を取り出す操作を線形代数と素因子ごとの最適化に分けられる。

## 主結果

### 反射層の圏同値（Theorem A）

正規多様体上の反射層の圏はWeil decorationの圏と同値である。射に対応する一般点での写像 $\phi$ は $W\_E(e)\le W\_F(\phi(e))$ と両立する。一般点での階数だけでは消える余次元1の情報を、この不等式が保持する。

### 核と商（Theorem B）

捩れのない層への射の核では、元のデータを核の一般ファイバーに制限する。全射 $\mu:E\to E'$ では、素因子 $P$ ごとに
$$
W'(e')\_P=\max\_{\mu\_\eta(e)=e'}W(e)\_P
$$
となる。代表元の選び方が値を変えても、最大値は商のデータとして定まる。

### 階数2の構成（Theorem C）

単純正規交叉の被約因子の各成分 $P$ に非零の留数体元 $h\_P$ を指定する。対 $(f,g)$ の係数は通常 $\min(\operatorname{ord}\_P f,\operatorname{ord}\_P g)$ とし、指定した成分で $(f/g)(P)=h\_P$ のときだけ1を加える。この規則でWeil decorationが得られ、データを選ぶと $\mathbb P^4$ のHorrocks–Mumford束が復元される。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2603.22979)
- **Introduction:** [PDF](https://arxiv.org/pdf/2603.22979v3) — Introduction, pp. 1–2
- **Introduction中で言及された主要結果:** Theorems A–C
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2603.22979v3
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
