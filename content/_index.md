---
# Leave the homepage title empty to use the site title
title: ''
date: 2022-10-24
type: landing

design:
  spacing: '6rem' # ignored by this theme version; see "Homepage section spacing" in assets/css/custom.css

sections:
  - block: resume-biography-3
    content:
      # Choose a user profile to display (a folder name within `content/authors/`)
      username: admin_home
      # Show a call-to-action button under your biography? (optional)
      #button:
      #  text: Download CV
      #  url: uploads/curriculum-vitae.pdf
      headings:
        about: 'Biography'
        education: ''
        interests: ''
    design:
      color: 'navy'
      avatar:
        size: medium # Options: small (150px), medium (200px, default), large (320px), xl (400px), xxl (500px)
        shape: circle # Options: circle (default), square, rounded
      columns: '1'
      css_class: "home-bio"
  # Papers with `featured: true`. Keep to about six; a featured.mp4 in the bundle plays on the card.
  - block: collection
    id: selected-publications
    content:
      title: Selected Publications
      count: 6
      filters:
        folders:
          - publications
        featured_only: true
      archive:
        enable: true
        text: All publications
    design:
      view: article-grid
      columns: 3
      show_read_time: false
      show_read_more: false
  - block: markdown
    id: news
    content:
      title: "Recent News"
      count: 2
      text: |
        <div class="container max-w-3xl w-full">
        {{< readfromfile "content/newslist.dat" 4 >}}
        <p class="mt-2"><a href="/news/">All news →</a></p>
        </div>
  - block: collection
    id: talks
    content:
      title: Recent & Upcoming Talks
      count: 6
      filters:
        folders:
          - talks
    design:
      view: talk-list
  #- block: collection
  #  id: papers
  #  content:
  #    title: Featured Publications
  #    filters:
  #      folders:
  #        - publications
  #      featured_only: true
  #  design:
  #    view: article-grid
  #    columns: 2
---
