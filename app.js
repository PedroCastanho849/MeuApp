
const note = document.getElementById("note");
const save = document.getElementById("save");
const message = document.getElementById("message");

note.value = localStorage.getItem("minhaNota") || "";

save.addEventListener("click", () => {
  localStorage.setItem("minhaNota", note.value);
  message.textContent = "Anotação salva com sucesso!";
});

function updateConnection() {
  const online = navigator.onLine;

  document.getElementById("connection").textContent =
    online ? "Online" : "Offline";

  document.getElementById("status").textContent =
    online ? "Conectado" : "Sem internet";
}

window.addEventListener("online", updateConnection);
window.addEventListener("offline", updateConnection);

updateConnection();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .catch(error => console.error("Erro no Service Worker:", error));
  });
}
