---
# Documentation: https://wowchemy.com/docs/managing-content/

draft: false

title: "Benchmarking Open-Ended Multi-Agent Coordination in Language Agents"
authors: 
  - Kale-ab Abebe Tessera
  - Andras Szecsenyi
  - Cameron Barker
  - Alexander Rutherford
  - Davide Paglieri
  - admin
  - Henry Gouk
  - Elliot J. Crowley
  - Tim Rocktäschel
  - Amos Storkey
# author_notes:
# - "Equal contribution"
# - "Equal contribution"
# date: 2023-04-27T21:01:09+03:00
date: 2026-06-06
doi: 

# Schedule page publish date (NOT publication's date).
publishDate: 2023-10-19T16:01:09+03:00

# Publication type.
# Legend: 0 = Uncategorized; 1 = Conference paper; 2 = Journal article;
# 3 = Preprint / Working Paper; 4 = Report; 5 = Book; 6 = Book section;
# 7 = Thesis; 8 = Patent
publication_types: ["1"]

# Publication name and optional abbreviated publication name.
#publication: "Proceedings of the 43rd International Conference on Machine Learning (ICML)"
publication: "In The Fortieth Annual Conference on Neural Information Processing Systems (NeurIPS), Track on Evaluations and Datasets"
card_venue: "NeurIPS 2026" # label on the homepage card
#publication_short: "ICML 2026"


abstract: "As language models are increasingly deployed as autonomous agents, they must coordinate with others over long horizons in open-ended interactive tasks. Yet existing evaluations rarely test these demands together, focusing instead on single-agent tasks, short interactions, or highly structured multi-agent settings. We introduce $alem$, a JAX-based benchmark for open-ended multi-agent coordination built on Craftax-like dynamics. Alem embeds procedurally generated coordination tasks, soft specialisation, communication, and controllable coordination difficulty into a long-horizon survival world with exploration, crafting, trading, and combat. We evaluate $13$ LLMs zero-shot within homogeneous teams, with trained MARL agents as reference points. Current LLM agents remain far from solving alem, averaging only ~6% normalised return, but their failures are not uniform. On the hardest coordination setting, zero-shot Gemini-3.1-Pro-High approaches MARL agents trained for one billion steps, while GPT-5.4-High achieves strong base-task reward but much lower coordination reward. This contrast shows that individual task competence does not imply coordination competence. Further experiments reveal that communication is the largest contributor to coordination, while memory and reasoning help when used to maintain multi-step plans. In heterogeneous teams, however, combining different models improves base-task progress but lowers coordination reward relative to their homogeneous counterparts. Overall, our results identify coordination as a distinct bottleneck for frontier LLM agents, separate from single-agent capabilities. Alem makes this bottleneck measurable and provides a controlled testbed for developing agents that communicate, allocate roles, and execute shared plans. Code is available at https://github.com/alem-world/alem-env, with LLM traces and a leaderboard at https://alem-world.github.io."

# Summary. An optional shortened abstract.
summary: "A benchmark for how well teams of LLM agents coordinate in long, open-ended game worlds."

tags: [""]
categories: []
featured: true

# Standard identifiers for auto-linking
hugoblox:
  ids:
    doi: 10.48550/arXiv.2606.08340

# Custom links
links:
  - type: pdf
    url: https://arxiv.org/abs/2606.08340
  - type: code
    url: https://github.com/alem-world/alem-env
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
