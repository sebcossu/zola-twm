// Search box, uses Zola's fuse_json index
(function () {
  var box = document.getElementById("search-box");
  var input = document.getElementById("search");
  var list = document.getElementById("search-results");
  var status = document.getElementById("search-status");
  var index = null;

  function load() {
    if (!index) {
      index = fetch(input.dataset.index).then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.json();
      });
      index.catch(function () { index = null; });
    }
    return index;
  }

  function snippet(body, word) {
    var at = Math.max(0, body.toLowerCase().indexOf(word));
    var from = at > 40 ? body.indexOf(" ", at - 40) + 1 : 0;
    return (from ? "..." : "") + body.slice(from, from + 100).trim() + (from + 100 < body.length ? "..." : "");
  }

  function show(pages, words) {
    list.replaceChildren();
    status.textContent = "";
    if (!words.length) return;
    var hits = pages.filter(function (p) {
      var text = (p.title + " " + p.body).toLowerCase();
      return words.every(function (w) { return text.includes(w); });
    });
    var inTitle = function (p) { return words.some(function (w) { return (p.title || "").toLowerCase().includes(w); }) ? 0 : 1; };
    hits.sort(function (a, b) { return inTitle(a) - inTitle(b); });
    hits.slice(0, 10).forEach(function (p) {
      var li = document.createElement("li"), a = document.createElement("a"), text = document.createElement("small");
      a.href = p.url;
      a.textContent = p.title;
      text.textContent = snippet(p.body, words[0]);
      li.append(a, text);
      list.append(li);
    });
    status.textContent = hits.length ? hits.length + " found" : "Nothing found";
  }

  function search() {
    var words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    load().then(function (pages) { show(pages, words); }, function () { status.textContent = "Search isn't available"; });
  }

  input.addEventListener("focus", load);
  input.addEventListener("input", search);
  input.form.addEventListener("submit", function (e) { e.preventDefault(); search(); });
  box.hidden = false;
})();
