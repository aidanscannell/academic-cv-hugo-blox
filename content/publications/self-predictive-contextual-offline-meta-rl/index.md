---
# Documentation: https://wowchemy.com/docs/managing-content/

draft: false

title: "Temporal Consistency Improves Generalization in Contextual Offline Meta Reinforcement Learning"
authors:
  - Mohammadreza Nakhaei
  - admin
  - Kevin Luck
  - Joni Pajarinen
# author_notes:
# - "Equal contribution"
# - "Equal contribution"
# date: 2023-04-27T21:01:09+03:00
date: 2026-03-03
#date: 2024-07-15
doi: 

# Schedule page publish date (NOT publication's date).
publishDate: 2026-03-03T16:01:09+03:00

# Publication type.
# Legend: 0 = Uncategorized; 1 = Conference paper; 2 = Journal article;
# 3 = Preprint / Working Paper; 4 = Report; 5 = Book; 6 = Book section;
# 7 = Thesis; 8 = Patent
publication_types: ["1"]

# Publication name and optional abbreviated publication name.
publication: "In The Fortieth Annual Conference on Neural Information Processing Systems (NeurIPS)"
publication_short: ""


abstract: "Offline meta-reinforcement learning seeks to learn a policy that generalizes to new related tasks online. Context-based methods infer a task representation from transition histories, yet learning an effective task representation without supervision remains challenging. Existing methods relying on contrastive learning learn discriminative task representations, but fail to identify task-specific dynamics, while relying on reconstruction can be insufficient to model long-horizon dependencies, limiting generalization to new tasks. We investigate the impact of temporal consistency in latent space on task representation learning, showing that enforcing multi-step predictions in latent space encourages task representations that are able to capture task-dependent dynamics while preventing representation collapse. We provide theoretical analysis characterizing sources of error in value estimation and show through extensive experiments on MuJoCo, Contextual DeepMind Control, and MetaWorld benchmarks that temporal consistency significantly improves both zero-shot and few-shot generalization. Code is available at https://github.com/MohammadrezaNakhaei/SPC."

# Summary. An optional shortened abstract.
summary: ""

tags: ["world-models","reinforcement-learning","offline-rl","meta-rl","representation-learning"]
categories: []
featured: false


hugoblox:
  ids:
    arxiv: 2603.02935

# Custom links
links:
  - type: pdf
    url: https://arxiv.org/pdf/2603.02935
  - type: code
    url: https://github.com/MohammadrezaNakhaei/SPC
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
