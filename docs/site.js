// Point the download button at the newest installer, straight from GitHub releases.
// Without JavaScript (or if GitHub can't be reached) the button opens the releases page.
(function () {
  var btn = document.getElementById("dl");
  var label = document.getElementById("dl-label");
  var meta = document.getElementById("dl-meta");
  if (!btn || !window.fetch) return;
  meta.textContent = "Checking the latest version…";
  var mb = function (n) { return (n / 1048576).toFixed(1) + " MB"; };
  fetch("https://api.github.com/repos/databasedevil/tomahawk-releases/releases/latest", { headers: { Accept: "application/vnd.github+json" } })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (rel) {
      var exe = (rel.assets || []).filter(function (a) { return /-setup\.exe$/i.test(a.name); })[0];
      var version = String(rel.tag_name || "").replace(/^v/, "");
      if (!exe) throw new Error("no installer");
      btn.href = exe.browser_download_url;
      label.textContent = "Download Tomahawk " + version;
      var date = rel.published_at ? new Date(rel.published_at).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) : "";
      meta.textContent = "Windows 64-bit installer · " + mb(exe.size) + (date ? " · released " + date : "");
    })
    .catch(function () {
      meta.textContent = "Couldn't check the latest version; the button opens the releases page instead.";
      meta.classList.add("error");
    });
})();
