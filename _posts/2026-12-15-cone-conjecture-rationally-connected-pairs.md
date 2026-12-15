---
layout: paper
title: On the cone conjecture and boundedness of rationally connected pairs
title_ja: 有理連結な対の錐予想と有界性
authors: Fulin Xu
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: Assuming existence of good minimal models of dimension at most $d$, we prove that for a rationally connected $\mathbb{Q}$-factorial klt Calabi-Yau pair $(X,\Delta)$ of dimension $d$, the Morrison-Kawamata cone conjecture holds for $(X,\Delta)$. Moreover, the set of rationally connected klt Calabi-Yau pairs of fixed dimension and index forms a log bounded family. In particular, these results hold unconditionally up to dimension $3$. Recently, abundance conjecture is claimed to be proved by OpenAI. Assuming that result is correct, these results hold in every dimension.
topic: algebraic-geometry
tags:
- minimal-model-program
- birational-geometry
- calabi-yau-geometry
- positivity
arxiv_id: 2612.18546v1
arxiv_url: https://arxiv.org/abs/2612.18546
arxiv_submitted: '2026-12-11'
arxiv_updated: '2026-12-11'
summary: 有理連結なklt Calabi–Yau対について、良い極小モデルの存在を仮定して錐予想と指数を固定したときの対数的有界性を示す。次元三以下ではこの仮定は既知であり、ネフな有理因子の半豊富性も従う。
abstract_en: ''
summary_en: Fulin Xu relates the action on divisor cones to boundedness of rationally connected log Calabi–Yau pairs. The proof uses good minimal models for log canonical pairs up to the dimension under consideration. This hypothesis is available in dimensions at most three. A consequence concerns the linear systems of nef rational divisors.
abstract_ja: 有効ネフ錐と有効可動錐への群作用を調べ、収縮の有限性と対の有界性をPicard数に関する帰納法で結びつける。境界係数に降鎖条件を課す場合にも対数的有界性を導く。
abstract_source_url: https://arxiv.org/abs/2612.18546
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.18546v1](https://arxiv.org/abs/2612.18546)
- **著者:** Fulin Xu
- **初回投稿日:** 2026-12-11
- **最終更新日:** 2026-12-11
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

Calabi–Yau対に現れる収縮や小さな双有理変換は、個々には無限に存在しうる。錐予想は、自己同型や擬自己同型で移り合うものをまとめたときに残る種類と、錐の基本領域の形を問う。

以下では複素数体上で考え、次元 $d$ 以下の射影的な対数的標準対 $(Y,B)$ で、$B$ が実境界かつ $K\_Y+B$ が擬有効ならば良い極小モデルが存在すると仮定する。これがAssumption 1.1である。

次元三以下ではこの仮定は既知である。著者は高次元についてOpenAIによるアバンダンス予想の証明の主張に言及するが、その正しさを前提とする帰結と、仮定を明示した定理を区別している。

## 主結果

### 錐の基本領域（Theorem 1.3）

$d$ 次元の有理連結な $\mathbb Q$-分解的klt Calabi–Yau対 $(X,\Delta)$ についてMorrison–川又の錐予想が成り立つ。有効ネフ錐には自己同型群、有効可動錐には擬自己同型群の作用に関する有理多面体基本領域がある。例えば前者では
$$
A^e(X)=\bigcup\_{g\in\operatorname{Aut}(X,\Delta)}g^\ast \Pi,\qquad
\operatorname{Int}\Pi\cap g^\ast \operatorname{Int}\Pi=\varnothing\quad(g^\ast \ne1).
$$
収縮やファイバー空間構造に対応する面、および小さな修正に対応する部屋は、それぞれの群作用を除いて有限個となる。

### 指数を固定した有界性（Theorem 1.4）

正整数 $d,N$ を固定する。$X$ が $d$ 次元有理連結で $N(K\_X+B)\sim0$ を満たす射影klt対 $(X,B)$ は対数的有界な族をなす。

### 係数を制限した有界性（Theorem 1.5）

$\Phi\subset[0,1]\cap\mathbb Q$ が降鎖条件を満たすとする。次元と有理連結性を上と同じに保ち、射影klt対の境界係数を $\Phi$ にとり $K\_X+B\sim\_{\mathbb Q}0$ としても対数的有界性が従う。

### 半豊富性（Corollary 1.6）

Theorem 1.3の対では任意のネフな有理因子が半豊富である。従って適切な正整数倍をとれば、その線形系は基点をもたない。

## 証明の見取り図

次元に関する帰納法の中で、境界が非零の場合にPicard数を制限する。小さな修正上で標識を付けた因子的収縮と森ファイバー空間を制御する結果（Theorem A）から錐予想（Theorem B）を得る。これを用いて小さな $\mathbb Q$-分解化のPicard数が有界な場合の対数的有界性（Theorem C）を示し、次のPicard数でTheorem Aに戻る。最後に境界が非零という条件を外す。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.18546)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.18546v1) — §1, pp. 2–5
- **Introduction中で言及された主要結果:** Assumption 1.1, Theorems 1.3–1.5, Corollary 1.6, Theorems A–C
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.18546v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
