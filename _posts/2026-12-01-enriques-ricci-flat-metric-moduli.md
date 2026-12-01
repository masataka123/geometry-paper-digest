---
layout: paper
title: The fundamental group of the moduli space of Ricci-flat metrics on an Enriques surface
title_ja: Enriques曲面のRicci平坦計量の粗モジュライ空間の基本群
authors: Xikai Wei
arxiv_primary_category: math.DG
arxiv_categories:
- math.DG
arxiv_abstract: We prove that every connected component of the coarse moduli space of smooth Ricci-flat metrics on the Enriques manifold is simply connected. The metric Teichmüller space is not simply connected because its period domain contains a discriminant of real codimension two. We retain this topology in an action braid group and compute the coarse fundamental group by imposing smooth metric stabilizer relations. Bertini and Kantor involutions, together with the modular description of the Enriques period quotient and its canonical stack, reduce the calculation to a cyclic group of order four. An order-eight automorphism supplies a stabilizer whose image generates this group, and a sheet-reversing metric involution completes the proof.
topic: differential-geometry
tags:
- moduli
- fundamental-groups
- curvature
- hyperkahler-geometry
arxiv_id: 2611.37239v1
arxiv_url: https://arxiv.org/abs/2611.37239
arxiv_submitted: '2026-11-27'
arxiv_updated: '2026-11-27'
summary: Enriques曲面の基礎となる滑らかな四次元多様体上で、Ricci平坦計量の粗モジュライ空間の各連結成分が単連結であることを示す。周期空間には非自明なループがあり、計量の安定化群の関係式が商の基本群を消す。
abstract_en: We prove that every connected component of the coarse moduli space of smooth Ricci-flat metrics on the Enriques manifold is simply connected. The metric Teichmüller space is not simply connected because its period domain contains a discriminant of real codimension two. We retain this topology in an action braid group and compute the coarse fundamental group by imposing smooth metric stabilizer relations. Bertini and Kantor involutions, together with the modular description of the Enriques period quotient and its canonical stack, reduce the calculation to a cyclic group of order four. An order-eight automorphism supplies a stabilizer whose image generates this group, and a sheet-reversing metric involution completes the proof.
summary_en: ''
abstract_ja: K3二重被覆を利用すると、計量の周期領域では実余次元二の判別集合を回るループが残る。著者はこれを保持した群を先に計算し、実際の滑らかな計量を固定する対称性を課して粗空間の通常の基本群を求める。
abstract_source_url: https://arxiv.org/abs/2611.37239
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2611.37239v1](https://arxiv.org/abs/2611.37239)
- **著者:** Xikai Wei
- **初回投稿日:** 2026-11-27
- **最終更新日:** 2026-11-27
- **主分類・副分類:** math.DG（主分類）; 副分類なし
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

一つのEnriques曲面の上でRicci平坦計量を連続的に変え、微分同相で移るものを同一視する。この空間で出発点に戻る変形は、連続的に一定の変形まで縮められるだろうか。

難しさは、マーキングを残して計量を記述すると縮まらないループがある点にある。K3被覆を用いた周期表示で、実余次元二の判別集合の周りにメリディアンが生じる。

Weiはそれらを初めから消去せず、微分同相による作用と一緒に追跡する。滑らかな計量の等長変換が与える関係を順に課すことで、粗空間に移った段階ではすべてのループが縮むことを示す。

## 背景と問題設定

$E$ は複素Enriques曲面の基礎となる滑らかな四次元多様体である。標準非分岐二重被覆はK3曲面であり、Ricci平坦計量はそこに超Kähler計量として持ち上がる。商は全微分同相群による位相的な商とする。

## 主結果

### 粗モジュライ空間の単連結性（Theorem 1）

体積1で正規化した滑らかなRicci平坦計量の粗モジュライ空間の任意の連結成分 $M\_0$ について
$$
\pi\_1(M\_0)=\lbrace 1\rbrace .
$$
体積の正規化を外しても結論は同じである。ここで計算するのは通常の基本群であって、計量の等長変換をデータとして保持する群とは異なる。

## 証明の見取り図

Teichmüller空間を $T\_E$、一つの成分に作用する有効群を $\Gamma$ と書く。経路とその終点の作用を記録する群は $1\to\pi\_1(T\_E)\to B\_E\to\Gamma\to1$ に入る。Armstrongの定理で粗空間の基本群は安定化群たちの正規閉包による $B\_E$ の商になる。Bertini・Kantor対合と周期商の計算の後に残る位数四の巡回群を、位数八の自己同型に由来する安定化群の像などで消去する。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2611.37239)
- **Introduction:** [PDF](https://arxiv.org/pdf/2611.37239v1) — 第1節、pp. 1–3
- **Introduction中で言及された主要結果:** Theorem 1
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2611.37239v1
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
