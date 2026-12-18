// Replace each REPLACE_WITH... value with the YouTube video ID (the part after v=).
// Example: https://www.youtube.com/watch?v=AbCd1234 -> AbCd1234
document.querySelectorAll('iframe[data-youtube]').forEach((frame) => {
  const id = frame.dataset.youtube;
  if (!id || id.startsWith('REPLACE_WITH')) {
    frame.insertAdjacentHTML('afterend', '<div class="video-placeholder">ADD YOUR YOUTUBE VIDEO ID IN THE HTML</div>');
    frame.remove();
    return;
  }
  // Muted autoplay preview. Clicking the transparent link above it opens the full YouTube video.
  frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&mute=1&controls=0&loop=1&playlist=${encodeURIComponent(id)}&playsinline=1&rel=0`;
});
document.querySelectorAll('[data-watch]').forEach((link) => {
  const id = link.dataset.watch;
  if (id && !id.startsWith('REPLACE_WITH')) link.href = `https://www.youtube.com/watch?v=${encodeURIComponent(id)}`;
  else link.removeAttribute('href');
});
document.querySelectorAll('[data-year]').forEach((el) => el.textContent = new Date().getFullYear());


// Typewriter reveal: main page copy is typed in when the page loads.
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  const targets = document.querySelectorAll(
    "main .eyebrow, main h1, main h2, main p, main .section-heading, main .project-meta, main .text-link, main .back-link"
  );

  const jobs = [];
  targets.forEach((element) => {
    // Preserve nested markup such as <em> and <span> while collecting its text nodes.
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.nodeValue && node.nodeValue.trim()) nodes.push(node);
    }
    if (!nodes.length) return;

    const originals = nodes.map((node) => node.nodeValue);
    nodes.forEach((node) => { node.nodeValue = ""; });
    element.classList.add("is-typing");
    jobs.push({ element, nodes, originals });
  });

  let jobIndex = 0;
  let nodeIndex = 0;
  let charIndex = 0;

  function typeNext() {
    if (jobIndex >= jobs.length) return;
    const job = jobs[jobIndex];
    const currentText = job.originals[nodeIndex];

    if (charIndex < currentText.length) {
      job.nodes[nodeIndex].nodeValue += currentText.charAt(charIndex);
      charIndex += 1;
      window.setTimeout(typeNext, currentText.charAt(charIndex - 1) === " " ? 22 : 34);
      return;
    }

    nodeIndex += 1;
    charIndex = 0;
    if (nodeIndex < job.nodes.length) {
      typeNext();
      return;
    }

    job.element.classList.remove("is-typing");
    jobIndex += 1;
    nodeIndex = 0;
    window.setTimeout(typeNext, 90);
  }

  // Start after the initial page paint.
  window.setTimeout(typeNext, 220);
})();
