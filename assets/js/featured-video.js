// Plays featured videos (see layouts/_partials/views/article-grid.html) while they are on screen.
// Nothing is downloaded until then, and visitors who prefer reduced motion must press play.
(() => {
  // Page header: wrap the featured image so the video covers it but not its caption.
  const header = document.getElementById("featured-video-header");
  const image = document.querySelector("img.featured-image");
  if (header && image) {
    const wrap = document.createElement("div");
    wrap.className = "featured-media";
    image.replaceWith(wrap);
    wrap.append(image, header.content.cloneNode(true));
  }

  const autoplay = !matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll("video.featured-video").forEach((video) => {
    video.muted = true; // required for autoplay
    let wanted = autoplay;
    let visible = false;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "featured-video-toggle";
    const update = () => {
      button.textContent = wanted ? "❚❚" : "▶";
      button.setAttribute("aria-label", wanted ? "Pause video" : "Play video");
      if (wanted && visible) {
        video.play().catch((error) => {
          // AbortError only means it scrolled away while loading.
          if (error.name === "AbortError") return;
          wanted = false;
          button.textContent = "▶";
          button.setAttribute("aria-label", "Play video");
        });
      } else {
        video.pause();
      }
    };
    button.addEventListener("click", () => {
      wanted = !wanted;
      update();
    });
    // On cards the video sits inside a link; keep the button outside it.
    (video.closest("a") || video).parentElement.append(button);

    video.addEventListener("playing", () => video.classList.add("is-ready"), { once: true });
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    }, { threshold: 0.25 }).observe(video);
  });
})();
