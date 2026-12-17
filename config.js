// Troque aqui quando o endereço final existir. Tudo no site lê estes valores.
window.FP = {
  download: "https://github.com/firstpicklol/firstpicklol.github.io/releases/latest/download/FirstPick-Setup.exe",
  playStore: "https://play.google.com/store/apps/details?id=br.com.firstpick.app",
  instagram: "https://instagram.com/",
  email: "contato@example.com",
  videoUrl: ""            // deixe vazio até o app estar na Play Store; depois cole o link do .mp4
};
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-dl]").forEach(a => a.href = FP.download);
  document.querySelectorAll("[data-play]").forEach(a => a.href = FP.playStore);
  document.querySelectorAll("[data-ig]").forEach(a => a.href = FP.instagram);
  document.querySelectorAll("[data-mail]").forEach(a => { a.href = "mailto:" + FP.email; a.textContent = FP.email; });
});