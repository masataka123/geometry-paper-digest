---
layout: paper
title: K-stability and GIT for cubic hypersurfaces
title_ja: 三次超曲面のK安定性とGIT安定性
authors: Long Pan, Haoyu Wu
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: In this note, we prove that K-(semi/poly)stability of cubic hypersurfaces of dimension at least five coincide with the corresponding GIT stability. In particular, their K-moduli and GIT moduli stacks are isomorphic. The main step is to show that every K-semistable $\mathbb{Q}$-Gorenstein limit of smooth cubic hypersurfaces is again a cubic hypersurface. We establish Cartierness of the limiting hyperplane divisor using local log canonical thresholds and mixed intersections.
topic: algebraic-geometry
tags:
- k-stability
- moduli
- fano-varieties
arxiv_id: 2611.38756v1
arxiv_url: https://arxiv.org/abs/2611.38756
arxiv_submitted: '2026-11-28'
arxiv_updated: '2026-11-28'
summary: 5次元以上の三次超曲面について、定義方程式のGIT安定性から多様体のK安定性を判定する。退化先にも超平面埋め込みを復元することが、モジュライの境界を比較する鍵となる。
abstract_en: ''
summary_en: The parameter space of cubic equations comes with a stability test under changes of coordinates. Pan and Wu compare this test with the one defined by Fano degenerations. Their argument recovers the hyperplane embedding on a limiting variety, so the comparison also identifies boundary objects.
abstract_ja: 三次形式の座標変換で定まる商と、K半安定なFano多様体の退化で得られるモジュライを比較する。極限の超平面因子がCartierになることを示し、滑らかな三次超曲面の極限を再び三次方程式で記述する。
abstract_source_url: https://arxiv.org/abs/2611.38756
license_name: Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)
license_url: http://creativecommons.org/licenses/by-nc-nd/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2611.38756v1](https://arxiv.org/abs/2611.38756)
- **著者:** Long Pan, Haoyu Wu
- **初回投稿日:** 2026-11-28
- **最終更新日:** 2026-11-28
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)](http://creativecommons.org/licenses/by-nc-nd/4.0/)

## 要約

滑らかな三次超曲面を動かすと、方程式の係数は極限をもっても、Fano多様体のモジュライが選ぶ極限が同じ射影空間に埋め込めるとは限らない。著者らはこの二つの退化の記述が一致することを示す。

対象は次元 $n\ge5$ の三次超曲面である。半安定、多重安定、安定の三つの条件がそれぞれ対応し、対応は閉点だけでなくスタックにも及ぶ。

## 背景と問題設定

普遍族のCM偏極はGIT偏極の正の有理数倍であり、K安定性からGIT安定性へは比較ができる。逆向きで問題になるのは、抽象的な極限が三次形式のパラメータ空間から出てしまう可能性である。

## 主結果

### 二つのモジュライの一致（Theorem 1.1）

$X=V(f)\subset\mathbb P^{n+1}$ がK半安定、多重安定、安定であることは、各々 $[f]$ が $\operatorname{PGL}(n+2)$ の作用について対応するGIT条件を満たすことと同値である。自然な同型は
$$
\mathcal M\_{\mathrm{cubic}}^{K}\simeq\mathcal M\_{\mathrm{cubic}}^{\mathrm{GIT}}
$$
である。低次元の既知結果を合わせると、次元2以上の滑らかな複素三次超曲面はすべてK安定となる（Corollary 1.2）。

### 極限の超平面因子（Theorem 1.3）

滑らかな三次 $n$ 次元多様体のK半安定な $\mathbb Q$-Gorenstein極限では、極限の超平面因子 $L$ はCartierであり、完全線形系 $|L|$ は三次超曲面としての埋め込みを与える。数値関係 $-K\_X\sim(n-1)L$ と $L^n=3$ を、実際の射影モデルへ結びつける結果である。

## 証明の見取り図

著者らは混合交点数と一般ファイバーの幾何から、超平面系の像の次元が落ちる場合を排除する。像が最大次元なら、指数1被覆上で基底イデアルの対数標準閾値と特異点の体積評価を比較し、非Cartier点を除ける。最後にdel Pezzo多様体の分類を用いて埋め込みを得る。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2611.38756)
- **Introduction:** [PDF](https://arxiv.org/pdf/2611.38756v1) — §1, とくに §§1.1–1.2。
- **Introduction中で言及された主要結果:** Theorems 1.1, 1.3、Corollary 1.2。
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2611.38756v1
- **確認したライセンス:** [Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)](http://creativecommons.org/licenses/by-nc-nd/4.0/)
- **source\_scope:** Abstract and Introduction
