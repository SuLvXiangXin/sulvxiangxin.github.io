if ("IntersectionObserver" in window) {
  const visiblePreviews = new Set();
  const minimumVisibleRatio = 0.25;

  function updatePlayback(video) {
    if (document.hidden || !visiblePreviews.has(video)) {
      video.pause();
      return;
    }

    // Assign the source only on the first visit to the preview.
    if (!video.hasAttribute("src")) {
      video.src = video.dataset.src;
    }

    if (video.paused) {
      video.play().catch(() => {
        // Autoplay may be blocked or interrupted by scrolling away.
      });
    }
  }

  const observer = new IntersectionObserver(entries => {
    for (const { target: video, intersectionRatio } of entries) {
      if (intersectionRatio >= minimumVisibleRatio) {
        visiblePreviews.add(video);
      } else {
        visiblePreviews.delete(video);
      }
      updatePlayback(video);
    }
  }, { threshold: minimumVisibleRatio });

  document.querySelectorAll("video.publication-preview").forEach(video => observer.observe(video));
  document.addEventListener("visibilitychange", () => visiblePreviews.forEach(updatePlayback));
}
