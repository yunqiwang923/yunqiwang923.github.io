/* Yunqi Wang – small helpers: mobile menu, spam-safe e-mail button, privacy-friendly videos */
(function () {
  // Mobile menu
  var nav = document.querySelector(".site-nav");
  var toggle = document.querySelector(".nav-toggle");
  if (nav && toggle) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // E-mail: the address is put together only in the browser, so simple spam bots can't read it.
  document.querySelectorAll("[data-mail-user]").forEach(function (el) {
    el.addEventListener("click", function (e) {
      e.preventDefault();
      var addr = el.getAttribute("data-mail-user") + "@" + el.getAttribute("data-mail-domain");
      window.location.href = "mailto:" + addr;
    });
  });

  // Videos: YouTube loads only after a click (GDPR). Use <div class="video-frame" data-youtube="VIDEO_ID">.
  document.querySelectorAll(".video-frame[data-youtube]").forEach(function (frame) {
    var id = frame.getAttribute("data-youtube");
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "video-consent";
    btn.style.background = "none";
    btn.style.border = "0";
    btn.style.cursor = "pointer";
    btn.style.fontFamily = "inherit";
    btn.innerHTML = '<span class="play" aria-hidden="true"></span><span></span>';
    btn.lastChild.textContent = frame.getAttribute("data-consent") || "";
    btn.setAttribute("aria-label", frame.getAttribute("data-label") || "Play video");
    btn.addEventListener("click", function () {
      var ifr = document.createElement("iframe");
      ifr.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0";
      ifr.title = frame.getAttribute("data-label") || "Video";
      ifr.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      ifr.allowFullscreen = true;
      frame.innerHTML = "";
      frame.appendChild(ifr);
    });
    frame.appendChild(btn);
  });
})();
