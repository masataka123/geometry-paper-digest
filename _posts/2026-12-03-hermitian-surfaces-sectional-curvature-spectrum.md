---
layout: paper
title: Holomorphic sectional curvature and spectral estimates on Hermitian surfaces
title_ja: エルミート曲面の正則断面曲率とスペクトル下界
authors: Jieming Yang
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: On compact connected Gauduchon surfaces, we give a integral curvature criterion for a positive lower bound on the first positive eigenvalue of the Hodge Laplacian on functions.
topic: differential-geometry
tags:
- curvature
arxiv_id: 2611.39400v1
arxiv_url: https://arxiv.org/abs/2611.39400
arxiv_submitted: '2026-11-29'
arxiv_updated: '2026-11-29'
summary: コンパクト連結Gauduchon曲面上で、捩率を含む方向別曲率条件から関数の第一正固有値を評価する。点ごとの条件が破れても正の下界を与えうる積分的な判定も導く。
abstract_en: On compact connected Gauduchon surfaces, we give a integral curvature criterion for a positive lower bound on the first positive eigenvalue of the Hodge Laplacian on functions.
summary_en: ''
abstract_ja: 正則断面曲率がスペクトルをどの程度制御するかを、ケーラー性を仮定せずに調べる。曲率の負の領域が局所的に生じても、Schrödinger作用素を介した積分評価は有効でありうる。
abstract_source_url: https://arxiv.org/abs/2611.39400
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2611.39400v1](https://arxiv.org/abs/2611.39400)
- **著者:** Jieming Yang
- **初回投稿日:** 2026-11-29
- **最終更新日:** 2026-11-29
- **主分類・副分類:** math.DG（主分類）; 副分類なし
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

第一正固有値の正値性それ自体はコンパクト性から従う。本論文が求めるのは、計量から読み取れる曲率量を使った具体的な下界である。

点ごとの下界と積分的な下界は同じ計量で効き方を異にする。局所摂動が方向別曲率を悪化させても後者の下界は正に保たれうる。

## 背景と問題設定

関数上のHodgeラプラシアンを $\Delta\_d$、捩率1形式を $\tau$ とする。Gauduchon条件は部分積分の際に現れるドリフト項を制御する。

## 主結果

### 方向別の曲率による評価（Theorem 1.1）

全ての非零な $(1,0)$ ベクトルについて
$$
\mathrm{HSC}\_0(v)\ge\kappa+\frac1{25}\left(7|\tau|^2+8\frac{|\tau(v)|^2}{|v|^2}\right)
$$
ならば第一正固有値は $\lambda\_1>448\kappa/225$ を満たす。捩率が消える場合には余分な補正がなくなる。

### 積分的判定（Introductionの式 (1.4)、Theorem 3.5）

曲率ポテンシャル $H\_\omega(x)=\min\_{|v|=1}\mathrm{HSC}\_0(v)-|\tau|^2(x)/2$ に対し $\sigma\_\omega=\lambda\_{\min}(\tfrac14\Delta\_d+H\_\omega)$ とすると $\lambda\_1>\sigma\_\omega$ である。ある方向での曲率が負でも、勾配エネルギーを含む変分商の下限から正の評価を得られる。

## 証明の見取り図

重み付き積分公式に異なる重みを入れ、捩率項をHessianの平方と合わせる。Gauduchon条件が積分後のドリフト項を消す。等号では固有関数の最大点で実Hessianの階数に非整数の値が要求されるため、不等号は厳密となる。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2611.39400)
- **Introduction:** [PDF](https://arxiv.org/pdf/2611.39400v1) — Introduction（Theorem 1.1、式 (1.4)）。
- **Introduction中で言及された主要結果:** 方向別の曲率による評価（Theorem 1.1）、積分的判定（Introductionの式 (1.4)、Theorem 3.5）
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2611.39400v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
