const AUTHORIZED_ADMIN = {
  email: "diomandeibourahim7@gmail.com",
  password: "56586486@Dioi",
};

let isAuthenticated = false;

const adminForm = document.getElementById("adminForm");
const accessForm = document.getElementById("accessForm");
const authFeedback = document.getElementById("authFeedback");
const regenButton = document.getElementById("regenButton");
const activityLog = document.getElementById("activityLog");

function appendLog(message, type = "info") {
  const item = document.createElement("li");
  const date = new Date().toLocaleString("fr-FR");
  const colorMap = {
    info: "text-sky-300",
    success: "text-emerald-300",
    warning: "text-amber-300",
    error: "text-rose-300",
  };

  item.className = `rounded-md border border-slate-700 bg-slate-900/50 px-3 py-2 ${
    colorMap[type] || colorMap.info
  }`;
  item.textContent = `[${date}] ${message}`;
  activityLog.prepend(item);
}

function generateAccessCode(userId) {
  const randomPart = Math.random().toString(36).slice(2, 8).toUpperCase();
  const userSegment = userId.slice(0, 4).toUpperCase().padEnd(4, "X");
  return `${userSegment}-${randomPart}-${Date.now().toString().slice(-4)}`;
}

adminForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const email = document.getElementById("adminEmail").value.trim();
  const password = document.getElementById("adminPassword").value.trim();

  if (!email || !password) {
    authFeedback.textContent = "Veuillez remplir tous les champs administrateur.";
    authFeedback.className = "text-sm text-amber-300";
    appendLog("Tentative de connexion incomplète.", "warning");
    return;
  }

  if (email === AUTHORIZED_ADMIN.email && password === AUTHORIZED_ADMIN.password) {
    isAuthenticated = true;
    regenButton.disabled = false;
    authFeedback.textContent = "Connexion réussie. Vous pouvez désormais régénérer des accès.";
    authFeedback.className = "text-sm text-emerald-300";
    appendLog(`Administrateur authentifié: ${email}.`, "success");
    return;
  }

  isAuthenticated = false;
  regenButton.disabled = true;
  authFeedback.textContent = "Identifiants invalides. Accès refusé.";
  authFeedback.className = "text-sm text-rose-300";
  appendLog(`Échec d'authentification pour: ${email || "adresse vide"}.`, "error");
});

accessForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!isAuthenticated) {
    appendLog("Action bloquée: administrateur non connecté.", "error");
    return;
  }

  const userId = document.getElementById("userId").value.trim();
  const reason = document.getElementById("reason").value;

  if (!userId) {
    appendLog("Régénération annulée: identifiant utilisateur manquant.", "warning");
    return;
  }

  const newCode = generateAccessCode(userId);
  appendLog(
    `Accès régénéré pour l'utilisateur ${userId} (motif: ${reason}). Nouveau code temporaire: ${newCode}`,
    "success"
  );

  alert(
    `Nouveau code d'accès temporaire pour ${userId}:\n${newCode}\n\nPensez à le changer à la première connexion.`
  );

  accessForm.reset();
});

appendLog("Système prêt. En attente d'authentification administrateur.", "info");
