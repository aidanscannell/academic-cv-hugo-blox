---
# Documentation: https://wowchemy.com/docs/managing-content/

draft: false

title: Efficient Reinforcement Learning by Guiding World Models with Non-Curated Data
authors:
  - Yi Zhao
  - admin
  - Wenshuai Zhao
  - Yuxin Hou
  - Tianyu Cui
  - Le Chen
  - Dieter Büchler
  - Arno Solin
  - Juho Kannala
  - Joni Pajarinen
# author_notes:
# date: 2023-04-27T21:01:09+03:00
date: 2026-01-25
doi: 

# Schedule page publish date (NOT publication's date).
publishDate: 2025-05-18T16:01:09+03:00

# Publication type.
# Legend: 0 = Uncategorized; 1 = Conference paper; 2 = Journal article;
# 3 = Preprint / Working Paper; 4 = Report; 5 = Book; 6 = Book section;
# 7 = Thesis; 8 = Patent
publication_types: ["1"]

# Publication name and optional abbreviated publication name.
#publication: "arXiv preprint arXiv:2502.19544v2"
publication: "In The Fourteenth International Conference on Learning Representations (ICLR)"
card_venue: "ICLR 2026" # label on the homepage card
#publication_short: ""


abstract: "Leveraging offline data is a promising way to improve the sample efficiency of online reinforcement learning (RL). This paper expands the pool of usable data for offline-to-online RL by leveraging abundant non-curated data that is reward-free, of mixed quality, and collected across multiple embodiments. Although learning a world model appears promising for utilizing such data, we find that naive fine-tuning fails to accelerate RL training on many tasks. Through careful investigation, we attribute this failure to the distributional shift between offline and online data during fine-tuning. To address this issue and effectively use the offline data, we propose two techniques: i) experience rehearsal and ii) execution guidance. With these modifications, the non-curated offline data substantially improves RL's sample efficiency. Under limited sample budgets, our method achieves nearly twice the aggregate score of learning-from-scratch baselines across 72 visuomotor tasks spanning 6 embodiments. On challenging tasks such as locomotion and robotic manipulation, it outperforms prior methods that utilize offline data by a decent margin."

# Summary. An optional shortened abstract.
summary: "Pre-training a world model on messy, reward-free data nearly doubles the score of learning from scratch when samples are limited."

tags: ["world-models", "reinforcement-learning"]
categories: []
featured: true

hugoblox:
  ids:
    doi: 10.48550/arXiv.2502.19544

# Custom links
links:
  - type: pdf
    url: https://arxiv.org/abs/2502.19544
  - type: code
    url: https://github.com/zhaoyi11/ncrl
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
