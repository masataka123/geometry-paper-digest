---
layout: paper
title: Entire curves on surfaces of general type
title_ja: 一般型曲面上の整曲線
authors: Bin Guo, Lei Hou, Song-Yan Xie
arxiv_primary_category: math.CV
arxiv_categories:
- math.CV
- math.AG
arxiv_abstract: We prove the Green--Griffiths--Lang conjecture for smooth complex projective surfaces of general type. The images of all nonconstant entire curves form a finite union of rational and elliptic curves. From a Zariski dense entire curve we would obtain, by lifting and averaging disks, a measured family of leaves of a foliation. Almost every marked point would lie on a leaf biholomorphic to $\mathbb{C}$, with disk area asymptotic to a positive multiple of the radius. A parallel flag would force the circular mean of the log norm of every nonzero parallel normal vector to grow at least linearly. For one such vector, comparison with nearby leaves makes even the mean of the positive part sublinear along dyadic radii.
topic: several-complex-variables
tags:
- hyperbolicity
- foliations
arxiv_id: 2612.24584v1
arxiv_url: https://arxiv.org/abs/2612.24584
arxiv_submitted: '2026-12-15'
arxiv_updated: '2026-12-15'
summary: 一般型の滑らかな複素射影曲面に、像がZariski稠密な整曲線は存在するか。著者らはその存在を排除し、すべての非定数整曲線の像の和集合を有限個の有理曲線と楕円曲線で記述する。
abstract_en: ''
summary_en: The paper identifies the entire-curve locus of a smooth projective surface of general type. Its components are precisely the curves whose normalizations have genus at most one. To rule out a dense image, the authors compare growth along a flag of normal directions with the transverse variation of nearby leaves.
abstract_ja: 一般型曲面に対するGreen–Griffiths–Lang予想を扱う。稠密な整曲線を仮定して接方向への持ち上げを繰り返し、葉層に沿うカレントを得る。法方向の平行移動に対して二通りの増大評価が両立しないことから、整曲線の代数的退化を導く。
abstract_source_url: https://arxiv.org/abs/2612.24584
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.24584v1](https://arxiv.org/abs/2612.24584)
- **著者:** Bin Guo, Lei Hou, Song-Yan Xie
- **初回投稿日:** 2026-12-15
- **最終更新日:** 2026-12-15
- **主分類・副分類:** math.CV（主分類）; math.AG
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

複素平面から射影曲面への正則写像を整曲線という。一般型曲面にも有理曲線や楕円曲線が含まれうるため、非定数整曲線が一つもないとは限らない。

著者らは、これらの代数曲線だけで非定数整曲線の像をすべて説明できると示す。しかも曲面を固定すれば、必要な曲線は有限個で済む。

証明では、代数曲線の有限性と、どの代数曲線にも収まらない整曲線の排除を分ける。後者で鍵になるのは、葉の法方向のうち一方向の増大を、すべての方向に対する下界と比較することである。

## 背景と問題設定

$c\_1(X)^2>c\_2(X)$ の場合には、Bogomolovによる低種数曲線の有限性とMcQuillanによる整曲線の代数的退化が知られていた。著者らはこのChern数の条件を置かず、有限性にはOpenAIの幾何学的不等式を用いる。

## 主結果

### 整曲線の像の決定（Theorem 1.1）

滑らかで連結な一般型複素射影曲面 $X$ では、正規化の種数が0または1となる既約被約曲線は有限個である。その和集合を $B\_X$ とすると、

$$
B\_X=\bigcup\_{f\colon\mathbb C\to X\ \text{nonconstant holomorphic}}f(\mathbb C)
$$

が成り立つ。実際、像のZariski閉包が曲線なら写像はその正規化を経由する。逆に射影直線と楕円曲線には複素平面からの全射正則写像がある。Brodyの定理を併せると、$X$ が小林双曲的であることと $B\_X=\varnothing$ が同値になる。

## 証明の見取り図

稠密な整曲線を接方向に繰り返し持ち上げ、代数的な制約が初めて現れる段階で円板の平均を取る。得られたカレントが定める測度について、典型的な葉のパラメータ表示 $y$ は半径 $r$ の円板の面積が $m\_y(r)/r\to c>0$ を満たす。

法方向の平行な旗を使うと、任意の非零法ベクトル $x$ の平行移動の対数ノルム $h\_x$ について、増分の正部分の円周平均を $r$ で割った量 $L\_x(r)$ の下極限が正になる。一方、近くの葉との比較から、ある一つの $x$ では $L\_x(2^n)\to0$ となる。この矛盾で稠密な場合を排除する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.24584)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.24584v1) — §1, pp. 1–5
- **Introduction中で言及された主要結果:** Theorem 1.1
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.24584v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
