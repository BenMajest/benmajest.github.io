/* ==========================================================================
   Ben Majest — site behaviour
   Reads js/content.js and draws the pages. Content changes belong in
   content.js; this file should not need editing.
   ========================================================================== */

(function () {
  "use strict";

  var SITE = window.SITE || {};
  var NAME = SITE.name || "";
  var ROLE = SITE.role || "";

  var main = document.getElementById("main");
  var footer = document.querySelector(".site-footer");

  /* ---------- helpers ---------- */

  var ENTITIES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) { return ENTITIES[c]; });
  }

  function list(value) {
    return Array.isArray(value) ? value : value ? [value] : [];
  }

  function slugify(value) {
    return String(value || "")
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/['’‘]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function safeUrl(value) {
    var url = String(value || "").trim();
    return /^\s*(javascript|data|vbscript):/i.test(url) ? "" : url;
  }

  function isExternal(url) {
    return /^https?:\/\//i.test(url);
  }

  function linkHTML(text, url) {
    url = safeUrl(url);
    if (!url) return esc(text);
    var extra = isExternal(url) ? ' target="_blank" rel="noopener"' : "";
    return '<a href="' + esc(url) + '"' + extra + ">" + esc(text) + "</a>";
  }

  /* ---------- projects ---------- */

  var usedSlugs = {};
  var projects = list(SITE.projects).map(function (data, index) {
    var base = slugify(data.slug || data.title) || "project-" + (index + 1);
    var slug = base;
    var n = 2;
    while (usedSlugs[slug]) slug = base + "-" + n++;
    usedSlugs[slug] = true;
    return { data: data, slug: slug, index: index };
  });

  function metaLine(p) {
    return [p.client, p.category, p.year].filter(Boolean).join(" · ");
  }

  /* Muted tones for the placeholder frames shown until a still is added. */
  var TONES = [
    ["#8f8b84", "#3a3936"],
    ["#7e8a92", "#2c363d"],
    ["#9c907c", "#463e31"],
    ["#717c74", "#29312c"],
    ["#95837c", "#40312d"],
    ["#7d8090", "#2e3040"],
  ];

  function stillHTML(item, options) {
    var p = item.data;
    var still = safeUrl(p.still);
    if (still) {
      return '<img src="' + esc(still) + '" alt="' + esc(options.alt) + '"' +
        (options.eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async">';
    }
    var tone = TONES[item.index % TONES.length];
    return '<div class="ph" style="--a:' + tone[0] + ";--b:" + tone[1] + '" role="img" aria-label="' + esc(options.alt) + '">' +
      (options.label ? '<span class="ph-label">' + esc(options.label) + "</span>" : "") +
      "</div>";
  }

  /* ---------- video ---------- */

  /* Turns a pasted Vimeo / YouTube link (or a video file path) into something playable. */
  function parseVideo(value) {
    var url = safeUrl(value);
    if (!url) return null;
    var m;

    if (/vimeo\.com/i.test(url)) {
      m = url.match(/\/videos?\/(\d+)/i) || url.match(/vimeo\.com\/(?:channels\/[^\/?#]+\/|groups\/[^\/?#]+\/)?(\d+)/i);
      if (!m) return null;
      var id = m[1];
      var rest = url.slice(url.indexOf(id) + id.length);
      var h = rest.match(/^\/([0-9a-f]{8,})(?:[\/?#]|$)/i) || url.match(/[?&]h=([0-9a-f]+)/i);
      return {
        kind: "frame",
        src: "https://player.vimeo.com/video/" + id + "?autoplay=1&title=0&byline=0&portrait=0&dnt=1" + (h ? "&h=" + h[1] : ""),
      };
    }

    m = url.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/i);
    if (m) {
      return {
        kind: "frame",
        src: "https://www.youtube-nocookie.com/embed/" + m[1] + "?autoplay=1&rel=0&playsinline=1",
      };
    }

    if (/\.(mp4|webm|m4v|mov)(?:[?#]|$)/i.test(url)) return { kind: "file", src: url };

    return null;
  }

  function playerHTML(item) {
    var p = item.data;
    var video = parseVideo(p.video);
    var still = stillHTML(item, { alt: "Still from " + p.title, eager: true });
    if (!video) {
      return '<div class="player">' + still + '<span class="player-note">Video to come</span></div>';
    }
    return '<div class="player">' +
      '<button class="player-btn" type="button" data-play="' + esc(item.slug) + '" aria-label="Play ' + esc(p.title) + '">' +
      still +
      '<span class="play-icon" aria-hidden="true"><svg viewBox="0 0 10 12"><path d="M0 0l10 6-10 6z"/></svg></span>' +
      "</button></div>";
  }

  function startVideo(button) {
    var item = findProject(button.getAttribute("data-play"));
    var video = item && parseVideo(item.data.video);
    var player = button.parentNode;
    if (!video || !player) return;
    var el;
    if (video.kind === "file") {
      el = document.createElement("video");
      el.src = video.src;
      el.controls = true;
      el.autoplay = true;
      el.playsInline = true;
    } else {
      el = document.createElement("iframe");
      el.src = video.src;
      el.title = item.data.title + " — video";
      el.allow = "autoplay; fullscreen; picture-in-picture; encrypted-media";
      el.allowFullscreen = true;
      el.referrerPolicy = "strict-origin-when-cross-origin";
    }
    player.innerHTML = "";
    player.appendChild(el);
    el.focus({ preventScroll: true });
  }

  function findProject(slug) {
    for (var i = 0; i < projects.length; i++) if (projects[i].slug === slug) return projects[i];
    return null;
  }

  /* ---------- views ---------- */

  /* The contact details. The email address stands by itself, with no heading and no
     label. Any extra lines and links follow it, each with its own label so visitors
     can tell them apart. Empty when there is nothing to show. */
  function contactHTML() {
    var contact = SITE.contact || {};
    var email = String(contact.email || "").trim();
    var rows = "";
    list(contact.lines).forEach(function (line) {
      if (line && line.text) rows += "<dt>" + esc(line.label) + "</dt><dd>" + linkHTML(line.text, line.link) + "</dd>";
    });
    activeLinks().forEach(function (link) {
      rows += "<dt>" + esc(link.label) + "</dt><dd>" + linkHTML(prettyUrl(link.url), link.url) + "</dd>";
    });
    if (!email && !rows) return "";
    return '<section class="contact" aria-label="Contact">' +
      (email ? '<p class="contact-email">' + linkHTML(email, "mailto:" + email) + "</p>" : "") +
      (rows ? '<dl class="contact-list">' + rows + "</dl>" : "") +
      "</section>";
  }

  /* The line about Ben, under the work. Empty when content.js leaves it empty. */
  function bioHTML() {
    var text = String(SITE.bio || "").trim();
    return text ? '<p class="bio">' + esc(text) + "</p>" : "";
  }

  /* The one page. A featured project plays right here; any other project is a
     picture that opens a page of its own. The line about Ben sits underneath,
     and the contact details come last. */
  function viewHome() {
    var reels = "";
    var tiles = "";
    projects.forEach(function (item) {
      var p = item.data;
      var meta = metaLine(p);
      var caption = '<div class="caption"><span class="caption-title">' + esc(p.title) + "</span>" +
        (meta ? '<span class="caption-meta">' + esc(meta) + "</span>" : "") + "</div>";
      if (p.featured) {
        reels += '<section class="reel">' + playerHTML(item) + caption + "</section>";
      } else {
        tiles += '<li class="tile"><a href="#/work/' + esc(item.slug) + '">' +
          '<div class="frame">' +
          stillHTML(item, { alt: "Still from " + p.title, eager: !reels && !tiles, label: "Still to come" }) +
          "</div>" + caption + "</a></li>";
      }
    });
    var work = reels + (tiles ? '<ul class="grid">' + tiles + "</ul>" : "");
    return {
      title: "",
      html: '<h1 class="visually-hidden">' + esc([NAME, ROLE].filter(Boolean).join(" — ")) + "</h1>" +
        (work || '<p class="empty">Work coming soon.</p>') +
        bioHTML() +
        contactHTML(),
    };
  }

  function viewProject(item) {
    var p = item.data;
    var meta = metaLine(p);
    var paragraphs = list(p.description).map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("");
    var credits = list(p.credits).filter(function (c) { return c && c[0] && c[1]; }).map(function (c) {
      return "<dt>" + esc(c[0]) + "</dt><dd>" + esc(c[1]) + "</dd>";
    }).join("");
    var next = projects.length > 1 ? projects[(item.index + 1) % projects.length] : null;

    return {
      title: p.title,
      html: '<article class="project">' +
        playerHTML(item) +
        '<div class="project-info"><div>' +
        '<h1 class="project-title">' + esc(p.title) + "</h1>" +
        (meta ? '<p class="project-meta">' + esc(meta) + "</p>" : "") +
        (paragraphs ? '<div class="project-text">' + paragraphs + "</div>" : "") +
        "</div>" +
        (credits ? '<dl class="credits">' + credits + "</dl>" : "") +
        "</div>" +
        '<nav class="pager" aria-label="More work">' +
        '<a href="#/">← All work</a>' +
        (next ? '<a class="pager-next" href="#/work/' + esc(next.slug) + '"><span class="pager-label">Next</span> ' + esc(next.data.title) + " →</a>" : "") +
        "</nav></article>",
    };
  }

  function viewNotFound() {
    return {
      title: "Not found",
      html: '<section class="page"><h1 class="page-title">Not found</h1><div class="page-body">' +
        '<p>That page isn’t here. <a href="#/">See the work</a>.</p></div></section>',
    };
  }

  function activeLinks() {
    return list(SITE.links).filter(function (link) { return link && link.label && safeUrl(link.url); });
  }

  function prettyUrl(url) {
    return String(url).replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "");
  }

  /* ---------- router ---------- */

  function parseRoute() {
    var path = (window.location.hash || "").replace(/^#/, "").replace(/^\/+|\/+$/g, "");
    var parts = path ? path.split("/") : [];
    var slug = "";
    try { slug = decodeURIComponent(parts[1] || ""); } catch (e) { slug = parts[1] || ""; }

    /* The site is one page. The old About and Contact addresses lead to it too. */
    if (!parts.length || (parts.length === 1 && /^(work|about|contact)$/.test(parts[0]))) return { name: "work" };
    if (parts[0] === "work" && parts.length === 2) {
      var item = findProject(slug);
      return item ? { name: "project", item: item } : { name: "notfound" };
    }
    return { name: "notfound" };
  }

  var current = null;
  var workScroll = 0;

  function render(isFirst) {
    var route = parseRoute();
    if (current && current.name === "work") workScroll = window.scrollY;

    var view =
      route.name === "work" ? viewHome() :
      route.name === "project" ? viewProject(route.item) :
      viewNotFound();

    var wrap = document.createElement("div");
    wrap.className = "view view--" + route.name;
    wrap.innerHTML = view.html;
    main.innerHTML = "";
    main.appendChild(wrap);

    var home = [NAME, ROLE].filter(Boolean).join(" — ");
    document.title = view.title ? view.title + " — " + NAME : home;

    if (!isFirst) {
      var backToGrid = route.name === "work" && current && current.name === "project";
      window.scrollTo(0, backToGrid ? workScroll : 0);
      main.focus({ preventScroll: true });
    }
    current = route;
  }

  function renderFooter() {
    if (!footer) return;
    footer.innerHTML = "<span>© " + new Date().getFullYear() + " " + esc(NAME) + "</span>";
  }

  /* ---------- start ---------- */

  if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";

  main.addEventListener("click", function (event) {
    var button = event.target.closest ? event.target.closest("[data-play]") : null;
    if (button) startVideo(button);
  });

  window.addEventListener("hashchange", function () { render(false); });

  renderFooter();
  render(true);

  /* Exposed so the link reader can be checked from the browser console. */
  window.SITE_parseVideo = parseVideo;
})();
