---
layout: paper
title: Note on OpenAI's proof of the base of Lagrangian fibrations
title_ja: Lagrangeファイブレーションの底の滑らかさに関するOpenAIの証明
authors: Yoon-Joo Kim
arxiv_primary_category: math.AG
arxiv_categories:
- math.AG
arxiv_abstract: OpenAI proved that every Lagrangian fibration of a compact hyper-K\"ahler manifold has a base $\mathbb P^n$. This expository note summarizes the last section of their paper.
topic: algebraic-geometry
tags:
- hyperkahler-geometry
- singularities
arxiv_id: 2611.29056v2
arxiv_url: https://arxiv.org/abs/2611.29056
arxiv_submitted: '2026-11-21'
arxiv_updated: '2026-12-07'
summary: OpenAIによるLagrangeファイブレーションの底の決定のうち、最後に底の滑らかさを導く段階を解説する。商特異点をもつ底へのアーベル多様体からの有限全射を出発点とする。
abstract_en: OpenAI proved that every Lagrangian fibration of a compact hyper-K\"ahler manifold has a base $\mathbb P^n$. This expository note summarizes the last section of their paper.
summary_en: ''
abstract_ja: 射影超Kähler多様体の幾何から得られる仮定を、滑らかなスタックの安定化群の消滅に翻訳する。Kimは亜群と惰性スタックを用いた元の証明の論理を詳述する。
abstract_source_url: https://arxiv.org/abs/2611.29056
license_name: Creative Commons Attribution 4.0 International (CC BY 4.0)
license_url: http://creativecommons.org/licenses/by/4.0/
article_mode: Abstract・Introductionに基づく日本語要約
source_scope: Abstract and Introduction
published: true
---

## 書誌情報

- **arXiv:** [arXiv:2611.29056v2](https://arxiv.org/abs/2611.29056)
- **著者:** Yoon-Joo Kim
- **初回投稿日:** 2026-11-21
- **最終更新日:** 2026-12-07
- **主分類・副分類:** math.AG（主分類）; 副分類なし
- **ライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)

## 要約

OpenAIの結果はコンパクト超Kähler多様体のLagrangeファイブレーションの底を射影空間と同定する。Kimの解説の対象は、その証明の最後に商特異点の可能性を排除する命題である。

商特異点の存在を許したまま底を標準的な滑らかなスタックに置き換えると、粗モジュライ空間の特異性を安定化群の問題に移せる。

底が商特異点しかもたないことや有限被覆が存在することは前段階の入力であり、本稿で改めて示す部分ではない。

## 主結果

### ファイブレーションの底（Theorem 1.1）

射影超Kähler多様体 $X$ を複素次元 $2n$ とし、$f:X\to B$ をLagrangeファイブレーションとする。$B$ に商特異点しかなく、アーベル多様体 $A$ からの有限全射 $p:A\to B$ が存在すれば $B$ は滑らかである。

### スタックに関する命題（Theorem 1.2）

滑らかな固有Deligne–Mumfordスタック $\mathcal B$ の安定化群が余次元1で自明で、アーベル多様体からの有限平坦射をもつとする。粗空間がFanoであり、惰性スタックの恒等成分以外の各連結成分のスタックEuler標数が0なら、$\mathcal B$ は滑らかな射影多様体である。

## 証明の見取り図

持ち上げた写像から亜群とその差写像を考える。粗空間のFano性から得る結論と、惰性成分のEuler標数の消滅から得る結論が、非自明な安定化群がある場合に両立しないことを示す。

## 原論文との対応

- **Abstractページ:** [公式arXivページ](https://arxiv.org/abs/2611.29056)
- **Introduction:** [PDF](https://arxiv.org/pdf/2611.29056v2) — §1, pp. 1–2
- **Introduction中で言及された主要結果:** Theorems 1.1–1.2
- **論文構成・証明方針:** 上記Introductionで述べられた範囲に基づく。後続節の証明全体の検証は行っていない。
- **確認したarXivバージョン:** 2611.29056v2
- **確認したライセンス:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](http://creativecommons.org/licenses/by/4.0/)
- **source\_scope:** Abstract and Introduction
