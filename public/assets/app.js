(() => {
  // APK download link. Jab APK GitHub Release (ya kisi aur public link) par upload ho jaye,
  // yahan uska seedha .apk URL daalein. Khali rehne par button "email se link maangein" ban jata hai.
  const APK_URL = "https://github.com/raj9268816040/servicebook-web/releases/latest/download/service-book.apk";
  const SUPPORT_EMAIL = "myjig.in@gmail.com";

  const dialog = document.getElementById("apkModal");
  const link = document.getElementById("apkLink");
  const note = document.getElementById("apkNote");

  if (APK_URL) {
    link.href = APK_URL;
    link.setAttribute("download", "");
    link.textContent = "APK download karein";
    note.textContent = "";
  } else {
    link.href = "mailto:" + SUPPORT_EMAIL + "?subject=" + encodeURIComponent("Service Book APK link chahiye");
    link.removeAttribute("download");
    link.textContent = "Email se APK link maangein";
    note.textContent = "Download link jald yahin chalu hoga. Tab tak email karein, hum link bhej denge.";
  }

  const open = () => (dialog.showModal ? dialog.showModal() : dialog.setAttribute("open", ""));
  const close = () => (dialog.close ? dialog.close() : dialog.removeAttribute("open"));
  document.querySelectorAll("[data-apk]").forEach(b => b.addEventListener("click", open));
  document.getElementById("closeApkModal").addEventListener("click", close);
  dialog.addEventListener("click", e => { if (e.target === dialog) close(); });
})();
