(function () {
  var local = location.hostname === "localhost" || location.hostname === "127.0.0.1";

  function reveal() {
    document.documentElement.classList.remove("access-pending");
  }

  if (local) {
    document.querySelectorAll("a.lesson-item.is-soon").forEach(function (link) {
      link.classList.remove("is-soon");
      var meta = link.querySelector(".lesson-item__meta");
      if (meta) meta.remove();
    });
    reveal();
    return;
  }

  var root = new URL("./", document.currentScript.src);

  fetch(new URL("lessons.json", root), { cache: "no-store" })
    .then(function (response) {
      if (!response.ok) throw new Error("config");
      return response.json();
    })
    .then(function (config) {
      applyAccess(config);
      reveal();
    })
    .catch(function () {
      reveal();
    });

  function fileName(href) {
    try {
      return new URL(href, location.href).pathname.split("/").pop();
    } catch (error) {
      return "";
    }
  }

  function applyAccess(config) {
    var locked = {};
    (config.lessons || []).forEach(function (lesson) {
      if (!lesson.available) locked[lesson.file] = true;
    });

    document.querySelectorAll("a[href]").forEach(function (link) {
      var file = fileName(link.getAttribute("href"));
      if (!locked[file]) return;
      link.removeAttribute("href");
      link.setAttribute("aria-disabled", "true");
      link.classList.add("is-locked");
      if (link.classList.contains("lesson-item")) {
        link.classList.add("is-soon");
        var meta = link.querySelector(".lesson-item__meta");
        if (!meta) {
          meta = document.createElement("span");
          meta.className = "lesson-item__meta";
          link.appendChild(meta);
        }
        meta.textContent = "Скоро";
      }
    });

    var current = location.pathname.split("/").pop();
    if (!locked[current]) return;

    var main = document.querySelector("main");
    if (!main) return;
    main.hidden = true;

    var home = location.pathname.indexOf("/lessons/") !== -1 ? "../index.html" : "index.html";
    var note = document.createElement("main");
    note.className = "access-locked";
    note.innerHTML = '<p class="eyebrow">Скоро</p><h1>Занятие ещё не открыто</h1><p><a class="btn" href="' + home + '">К программе</a></p>';
    main.insertAdjacentElement("afterend", note);
  }
})();
