// Rend à l'application Android l'adresse reçue de la banque. Rien n'est envoyé.
(function () {
  // Réécrite, donc sans caractère qui changerait le lien : une banque peut donner la raison d'un refus en toutes lettres.
  var asked = new URLSearchParams(location.search), query = asked.toString();
  if (!(asked.get("code") || asked.get("error")) || query.length > 4000) {
    document.getElementById("titre").textContent = "Retour de ta banque";
    document.getElementById("texte").textContent = "Cette page ne sert qu'au retour de ta banque.";
    return;
  }
  var a = document.getElementById("retour");
  a.href = "intent://retour?" + query + "#Intent;scheme=patrimoine-banque;package=fr.patrimoine.manager;end";
  a.hidden = false;
})();
