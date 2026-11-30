---
layout: paper
title: Uniqueness of asymptotically conical Kähler-Ricci flow
title_ja: 円錐から出発するKähler–Ricci流の一意性
authors: Longteng Chen
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: We study the uniqueness problem for the Kähler--Ricci flow with a conical initial condition. Given a complete gradient expanding Kähler--Ricci soliton on a noncompact manifold with quadratic curvature decay, including its derivatives, we establish that any complete solution to the Kähler--Ricci flow emerging from the soliton's tangent cone at infinity--appearing as a Kähler cone--must coincide with the forward self-similar Kähler-Ricci flow associated with the soliton, under the stated hypotheses. In particular, the curvature hypothesis requires only a $C/t$ bound on the Ricci tensor. This paper provides an answer to the question of the uniqueness of desingularization of Kähler cones via the Kähler--Ricci flow.
topic: differential-geometry
tags:
- kahler-ricci-flow-solitons
- noncompact-kahler-geometry
- monge-ampere-equations
arxiv_id: 2505.00167v2
arxiv_url: https://arxiv.org/abs/2505.00167
arxiv_submitted: '2025-04-30'
arxiv_updated: '2026-11-26'
summary: 漸近的に円錐状の勾配拡大型Kähler–Ricciソリトンを固定する。円錐頂点を除いた滑らかな初期収束、大域ポテンシャル、Ricci曲率評価と対称性を仮定すれば、同じ解消上の完備な流れはソリトンの自己相似解に一致する。
abstract_en: We study the uniqueness problem for the Kähler--Ricci flow with a conical initial condition. Given a complete gradient expanding Kähler--Ricci soliton on a noncompact manifold with quadratic curvature decay, including its derivatives, we establish that any complete solution to the Kähler--Ricci flow emerging from the soliton's tangent cone at infinity--appearing as a Kähler cone--must coincide with the forward self-similar Kähler-Ricci flow associated with the soliton, under the stated hypotheses. In particular, the curvature hypothesis requires only a $C/t$ bound on the Ricci tensor. This paper provides an answer to the question of the uniqueness of desingularization of Kähler cones via the Kähler--Ricci flow.
summary_en: ''
abstract_ja: 円錐は特異な初期値なので、滑らかな計量を初期値とする通常の一意性をそのまま適用できない。著者は一般の比較解が途中で自己相似性を失い得るかを、時間を対数化した方程式の問題として調べる。
abstract_source_url: https://arxiv.org/abs/2505.00167
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2505.00167v2](https://arxiv.org/abs/2505.00167)
- **著者:** Longteng Chen
- **初回投稿日:** 2025-04-30
- **最終更新日:** 2026-11-26
- **主分類・副分類:** math.DG（主分類）; 副分類なし
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

円錐を初期計量とすると、頂点では通常の滑らかな初期値問題が立てられない。その円錐を解消する拡大型ソリトンは一つの流れを与えるが、同じ円錐から出る一般の流れがそれに一致するかは別に調べる必要がある。

Chenは正時刻の完備解を比べ、円錐頂点の外で初期計量に滑らかに近づくことを課す。曲率の時間依存評価に加え、一つの正時刻での対称性と、大域的なポテンシャルの存在が仮定に入る。

これらの条件の下で、自己相似性は結論として得られる。時間を対数化した流れでポテンシャルの変化を調べれば、結局ソリトンからずれる自由度がないことが分かる。

## 背景と問題設定

円錐を解消する拡大型ソリトンの一意性は、自己相似な解の範囲に関する結果である。ここで比較する解には初めから自己相似性を課さない。その代わり、一つの正時刻でReebベクトル場による対称性を仮定する。

## 主結果

### 特異初期値からの一意性（Theorem A）

漸近円錐 $(C,g\_0)$ をもつ拡大型ソリトンに付随する解を $g(t)=t\Phi\_t^\ast g$ とする。比較解は同じ解消上で $\omega\_\varphi(t)=\omega(t)+i\partial\bar\partial\varphi(t)$ と書ける滑らかな完備解とする。論文の type III-star 条件（正時刻の各コンパクト時間区間で全曲率が空間一様に有界であり、全時間でRicciテンソルのノルムが $C/t$ 以下）、頂点外での $g\_0$ への局所滑らかな収束、およびある時刻で $JX$ がKilling場であるという条件の下で
$$
g\_\varphi(t)=g(t)\qquad(0<t<T)
$$
が成立する。ここで $X$ はソリトンベクトル場である。

## 証明の見取り図

正規化した時刻で複素Monge–Ampère型の方程式を立て、ポテンシャルの時間微分が満たす線形放物型方程式を使う。ドリフト項を反映した重み付きエネルギーでこの変化を制御し、正規化流が静止することから元の流れの自己相似性を回収する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2505.00167)
- **Introduction:** [PDF](https://arxiv.org/pdf/2505.00167v2) — 第1節、特に §§1.2–1.4
- **Introduction中で言及された主要結果:** Theorem A
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2505.00167v2
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
