---
layout: paper
title: The volume of foliations induced by non-isotrivial hyperelliptic fibrations
title_ja: 非等自明な超楕円ファイブレーションが定める葉層の体積
authors: Xin Lü, Jinhao Zhang
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: We prove that the volume of a foliation of general type induced by a non-isotrivial hyperelliptic fibration is at least $1/15$, and that this bound is sharp. Moreover, equality holds only when the genus of a general leaf is two. The main idea is to study Olver's signature map at the branch points of the hyperelliptic covering.
topic: algebraic-geometry
tags:
- foliations
- moduli
- birational-geometry
arxiv_id: 2612.30027v1
arxiv_url: https://arxiv.org/abs/2612.30027
arxiv_submitted: '2026-12-18'
arxiv_updated: '2026-12-18'
summary: 超楕円ファイブレーションが定める葉層の体積には、一般葉の種数によらない最良の下界がある。LüとZhangは分岐点の配置の変化を追い、種数が三以上ならば下界に達しないことも示す。
abstract_en: ''
summary_en: A genus-two example realizes the minimum volume across all non-isotrivial hyperelliptic fibrations. Lü and Zhang exclude equality in higher genus by tracking how the branch points vary. Their estimate also controls the degree of the Hodge class on the base.
abstract_ja: 非等自明な超楕円ファイブレーションの葉層の体積は少なくとも $1/15$ である。種数二では等号例があり、より高い種数では不等号は厳密になる。さらにモジュライ写像で引き戻したHodge類の次数にも一様な下界を得る。
abstract_source_url: https://arxiv.org/abs/2612.30027
license_name: arXiv.org perpetual, non-exclusive license
license_url: http://arxiv.org/licenses/nonexclusive-distrib/1.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2612.30027v1](https://arxiv.org/abs/2612.30027)
- **著者:** Xin Lü, Jinhao Zhang
- **初回投稿日:** 2026-12-18
- **最終更新日:** 2026-12-18
- **主分類・副分類:** math.AG（主分類）、副分類なし
- **ライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)

## 要約

曲面上の葉層の標準因子は、Zariski分解の正の部分が整数係数とは限らない。このため一般型という条件から体積の一様な正の下界を得るのは容易でない。

一般葉の種数を固定すれば、代数的に可積分な場合に体積の分母を制御できる。種数を動かすと従来の評価は零に近づきうる。

著者らは超楕円曲線の二重被覆の分岐点に着目し、種数二で知られていた最小値が全種数にわたっても最小であることを示す。

## 背景と問題設定

複素射影曲面上の葉層 $\mathcal F$ の被約モデルを $(X,\mathcal G)$ とする。体積は $\operatorname{vol}(\mathcal F)=\limsup\_{m\to\infty}2h^0(X,mK\_{\mathcal G})/m^2$ である。一般型の場合、$K\_{\mathcal G}=P+N$ をZariski分解とすると体積は $P^2$ に等しい。

非等自明な種数 $g$ のファイブレーション $f\colon S\to B$ に対し、Hodge類と全境界類の引き戻しの次数を $\lambda(f),\delta(f)$ と書く。$\kappa(f)=12\lambda(f)-\delta(f)$ とおく。

## 主結果

### 種数に依存しない最良下界（Theorem 1）

$f$ が超楕円ファイブレーションで $g\geq2$ なら、誘導される葉層について

$$
\operatorname{vol}(\mathcal F)=\kappa(f)\geq\frac1{15}
$$

となる。$g\geq3$ では厳密な不等式であり、種数二のLiu–Tanの例で等号が成り立つ。式 (1.1) の $\kappa(f)\leq12\lambda(f)$ から $\lambda(f)\geq1/180$ も従う。

## 証明の見取り図

次数 $d$ の有限ガロア底変換 $C\to B$ の後、$2g+2$ 個の分岐点を印した有理曲線の安定族の最小解消を $Y'$、切断の和を $R'$ とする。$D=K\_{Y'/C}+R'$ に対し、Olverの写像 $\sigma\colon Y'\dashrightarrow\mathbb P^1\times\mathbb P^1$ を使って

$$
d\mid\deg\sigma,\qquad \deg\sigma\leq24D^2,\qquad D^2\leq\frac{2g-1}{2g-2}d\thinspace \kappa(f)
$$

を得る。これで一様な下界が出る。鋭い定数を得るため、分岐点への作用が非推移的なら不変な対数微分を使う。推移的ならJacobianの消滅次数と分岐点の退化を併せて調べる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2612.30027)
- **Introduction:** [PDF](https://arxiv.org/pdf/2612.30027v1) — §1, pp. 1–4
- **Introduction中で言及された主要結果:** Theorem 1, 式 (1.1)
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2612.30027v1
- **確認したライセンス:** [arXiv.org perpetual, non-exclusive license](http://arxiv.org/licenses/nonexclusive-distrib/1.0/)
- **source\_scope:** Abstract and Introduction
