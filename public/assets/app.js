(() => {
  // Download buttons seedha GitHub Release ke APK link par jaate hain (index.html mein href).
  // Naya version aane par GitHub par nayi release banayein, file ka naam service-book.apk rakhein.
  const bar = document.getElementById("topbar");
  if (!bar) return;
  const onScroll = () => bar.classList.toggle("solid", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
})();
