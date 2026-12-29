---
# Documentation: https://wowchemy.com/docs/managing-content/

draft: false

title: "Kalman Linear Attention: Parallel Bayesian Filtering For Efficient Language Modelling and State Tracking"
authors: 
  - Vaisakh Shaj 
  - Cameron Barker 
  - admin
  - Andras Szecsenyi 
  - Elliot J. Crowley 
  - Amos Storkey
# author_notes:
# - "Equal contribution"
# - "Equal contribution"
# date: 2023-04-27T21:01:09+03:00
date: 2026-02-11
doi: 

# Schedule page publish date (NOT publication's date).
publishDate: 2023-10-19T16:01:09+03:00

# Publication type.
# Legend: 0 = Uncategorized; 1 = Conference paper; 2 = Journal article;
# 3 = Preprint / Working Paper; 4 = Report; 5 = Book; 6 = Book section;
# 7 = Thesis; 8 = Patent
publication_types: ["1"]

# Publication name and optional abbreviated publication name.
publication: "Forty-Third International Conference on Machine Learning (ICML)"
card_venue: "ICML 2026" # label on the homepage card
#publication: arXiv preprint arXiv:2602.10743
#publication_short: "ICML 2026"


abstract: "State-space language models such as Mamba and gated linear attention (GLA) offer linear-complexity, parallelisable alternatives to transformers, but their linear state updates limit expressivity and robust state tracking. We close this gap from a probabilistic angle, casting sequence mixing as exact Bayesian filtering with the Kalman filter as the core primitive. Classical Kalman filters give principled state and uncertainty estimates but are viewed as inherently sequential; we show that reparameterising them in information form turns their updates into an associative scan - so the per-token recurrent update is non-linear (a Möbius/precision recursion) yet remains temporally parallel. The resulting Kalman Linear Attention (KLA) layer is a drop-in sequence mixer that performs time-parallel probabilistic inference, carries an explicit belief-state uncertainty, and is strictly more expressive than GLA-style linear updates at the same computational cost. This expressivity translates directly into stronger state tracking: KLA solves permutation-composition (A₅) tasks that linear SSMs and attention cannot, while staying scan-parallel. As a drop-in primitive it also matches or improves on modern SSMs and GLAs across synthetic token-manipulation and zero-shot commonsense benchmarks, and is among the first stacked Bayesian-filtering primitives trained at the billion-token scale."

# Summary. An optional shortened abstract.
summary: "A sequence-modelling layer based on Kalman filtering that trains in parallel and tracks state with fewer layers."

tags: [""]
categories: []
featured: true

# Standard identifiers for auto-linking
hugoblox:
  ids:
    doi: 10.48550/arXiv.2602.10743

# Custom links
links:
  - type: site
    url: https://kalman-linear-attention.github.io/
  - type: pdf
    url: https://arxiv.org/abs/2602.10743
  - type: code
    url: https://github.com/vaisakh-shaj/kalman-linear-attention
  #- type: dataset
  #  url: 
  #- type: slides
  #  url: 
  #- type: source
  #  url: 
  #- type: video
  #  url: 

# Featured image
# To use, add an image named `featured.jpg/png` to your page's folder. 
# Focal points: Smart, Center, TopLeft, Top, TopRight, Left, Right, BottomLeft, Bottom, BottomRight.
image:
  caption: ""
  focal_point: ""
  preview_only: false

# Associated Projects (optional).
#   Associate this publication with one or more of your projects.
#   Simply enter your project's folder or file name without extension.
#   E.g. `internal-project` references `content/project/internal-project/index.md`.
#   Otherwise, set `projects: []`.
projects: []

# Slides (optional).
#   Associate this publication with Markdown slides.
#   Simply enter your slide deck's filename without extension.
#   E.g. `slides: "example"` references `content/slides/example/index.md`.
#   Otherwise, set `slides: ""`.
slides: ""
---
