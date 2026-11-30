---
layout: paper
title: Ulrich bundles exist for sufficiently large multiples of any polarization
title_ja: 十分大きいすべての偏極の倍数に対するUlrich束
authors: Izzet Coskun, Howard Nuer
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
- math.AC
- math.RT
arxiv_abstract: Let $X$ be an integral Cohen--Macaulay complex projective variety and let $H$ be an ample Cartier divisor on $X$. We prove that $X$ admits an Ulrich bundle for $mH$ if $m$ is a sufficiently large positive integer. This partially answers a celebrated question of Eisenbud and Schreyer on the existence of Ulrich sheaves. In view of recent counterexamples due to Anghel and Lopez showing that there exist varieties $X$ of dimension $n \geq 2$ and very ample divisors $H$ on $X$ for which there does not exist an Ulrich bundle for $H$, passing to multiples of the polarization is necessary. In dimension at least two, we also prove that $(X,mH)$ is Ulrich-wild for every sufficiently large $m$.
topic: algebraic-geometry
tags:
- vector-bundles-sheaves
- positivity
arxiv_id: 2611.36558v1
arxiv_url: https://arxiv.org/abs/2611.36558
arxiv_submitted: '2026-11-26'
arxiv_updated: '2026-11-26'
summary: 整な複素射影Cohen–Macaulay多様体と豊富なCartier因子を固定すると、十分大きいすべての倍数に対してUlrich束が存在する。次元が2以上なら、同じ偏極に関して直既約なUlrich束が任意に大きな次元の族をなす。
abstract_en: Let $X$ be an integral Cohen--Macaulay complex projective variety and let $H$ be an ample Cartier divisor on $X$. We prove that $X$ admits an Ulrich bundle for $mH$ if $m$ is a sufficiently large positive integer. This partially answers a celebrated question of Eisenbud and Schreyer on the existence of Ulrich sheaves. In view of recent counterexamples due to Anghel and Lopez showing that there exist varieties $X$ of dimension $n \geq 2$ and very ample divisors $H$ on $X$ for which there does not exist an Ulrich bundle for $H$, passing to multiples of the polarization is necessary. In dimension at least two, we also prove that $(X,mH)$ is Ulrich-wild for every sufficiently large $m$.
summary_en: ''
abstract_ja: Ulrich束の条件は、偏極で決まる連続した負の捻りでコホモロジーがすべて消えることである。一つの偏極で反例が存在しても、その偏極を十分大きな整数倍にしたときには存在が回復する。主張は倍数のある部分列に限らない。
abstract_source_url: https://arxiv.org/abs/2611.36558
license_name: Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0)
license_url: http://creativecommons.org/licenses/by-nc-sa/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2611.36558v1](https://arxiv.org/abs/2611.36558)
- **著者:** Izzet Coskun, Howard Nuer
- **初回投稿日:** 2026-11-26
- **最終更新日:** 2026-11-26
- **主分類・副分類:** math.AG（主分類）; math.AC, math.RT
- **ライセンス:** [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0)](http://creativecommons.org/licenses/by-nc-sa/4.0/)

## 要約

Ulrich束の存在は偏極に依存する。CoskunとNuerが問うのは、豊富な因子を固定したとき、その十分大きな整数倍の一つ一つで必要な束が見つかるかということである。

整な複素射影Cohen–Macaulay多様体上では答えは肯定的である。被覆上で選んだ束の間の写像から核を作り、押し出した束の複数の捻りで必要なコホモロジーが同時に消えるようにする。

さらに次元が2以上なら、十分大きい倍数の一つを固定しても、直既約なUlrich束の族の次元には上限がない。偏極を動かしたことによる自由度と、同一の偏極上で束そのものを動かす自由度が区別される。

## 背景と問題設定

Eisenbud–Schreyerの問いはUlrich層の存在を問う。局所自由な束に限れば、非常に豊富な偏極でも反例が知られている。本論文は偏極の正の整数倍を許すことで、特定の種類の滑らかな多様体を越えて存在を示す。

## 主結果

### 漸近的存在（Theorem 1.2）

$X$ が整な複素射影Cohen–Macaulay多様体、$H$ が豊富なCartier因子なら、各十分大きな $m$ に対し $mH$ に関するUlrich束 $E$ が存在する。$n=\dim X$ とすると、課される消滅は
$$
H^j(X,E(-imH))=0\qquad(1\le i\le n,\ 0\le j\le n)
$$
である。

### 表現型の複雑さ（Theorem 1.9）

$n\ge2$ ではすべての十分大きい $m$ で $(X,mH)$ はUlrich-wildである。偏極を固定しても、直既約なUlrich束の族の次元をいくらでも大きくできる。

## 証明の見取り図

有限平坦被覆上で束の全射を選び、その核を押し出す。必要な各捻りで始域・終域のコホモロジーを同じ次数に集中させ、そこで同型を誘導することを開条件として同時に課す。核の完全列から全消滅が従い、有限平坦な押し出しがそれを保つ。族の構成では偏極を固定し、写像を動かす空間の次元を評価する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2611.36558)
- **Introduction:** [PDF](https://arxiv.org/pdf/2611.36558v1) — 第1節、pp. 1–4
- **Introduction中で言及された主要結果:** Theorems 1.2、1.9
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2611.36558v1
- **確認したライセンス:** [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0)](http://creativecommons.org/licenses/by-nc-sa/4.0/)
- **source\_scope:** Abstract and Introduction
