(() => {
  const script = document.currentScript;
  const manifest = window.memorialPdfPreviews;
  const base = new URL(".", script.src);
  const site = new URL("../", base);

  for (const link of document.querySelectorAll("a[href]")) {
    if (link.classList.contains("NavBar")) continue;
    const url = new URL(link.href, document.baseURI);
    if (!url.pathname.toLowerCase().endsWith(".pdf")) continue;
    if (link.closest('[aria-label="Groundbreaking article preview"]') ||
        (link.textContent.trim() === "Open the article as a PDF" &&
         /Groundbreaking/.test(url.pathname))) continue;

    const isLocal = url.origin === site.origin && url.pathname.startsWith(site.pathname);
    const info = isLocal ? manifest[decodeURIComponent(url.pathname.slice(site.pathname.length))] : null;
    const title = link.textContent.trim() || link.getAttribute("title") || "PDF";
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = "Preview PDF";
    details.append(summary);
    details.style.cssText = "margin:0.4em 0; font:14px Arial,sans-serif;";
    const viewport = document.createElement("div");
    viewport.style.cssText = "max-height:18rem; overflow:auto; width:100%; max-width:40rem; background:#fff; border:1px solid #586879; box-sizing:border-box;";
    viewport.tabIndex = 0;
    viewport.setAttribute("role", "region");
    viewport.setAttribute("aria-label", title + " PDF preview");
    details.append(viewport);
    const load = () => {
      if (viewport.hasChildNodes()) return;
      if (info) {
        for (let page = 1; page <= info[1]; page++) {
          const img = document.createElement("img");
          img.src = new URL(info[0] + "/" + page + ".jpg", base).href;
          img.alt = title + ", page " + page + " of " + info[1];
          img.loading = "lazy";
          img.style.cssText = "display:block; width:100%; height:auto; margin:0 auto 0.5em;";
          viewport.append(img);
        }
      } else {
        const frame = document.createElement("iframe");
        frame.src = url.href;
        frame.title = title + " PDF";
        frame.style.cssText = "width:100%; height:17rem; border:0;";
        viewport.append(frame);
        const note = document.createElement("p");
        note.textContent = "If the preview does not load, use the PDF link above.";
        viewport.append(note);
      }
    };
    details.addEventListener("toggle", () => { if (details.open) load(); });

    const block = link.closest("p,li") || link.closest("div,td") || link.parentElement;
    if (block === link.parentElement && block.matches("td,div")) link.after(details);
    else block.after(details);
    if (info && /(?:^|\/)id44\.html$/i.test(location.pathname)) {
      details.open = true;
      load();
    }
  }
})();
