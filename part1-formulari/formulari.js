// ---------- Funcions auxiliars ----------

// Mostra un missatge d'error a sota i pinta el camp de vermell
function mostraError(idCamp, missatge) {
  document.getElementById("error-" + idCamp).textContent = missatge;
  document.getElementById(idCamp).classList.add("camp-invalid");
}

// Neteja l'error d'un camp
function netejaError(idCamp) {
  document.getElementById("error-" + idCamp).textContent = "";
  document.getElementById(idCamp).classList.remove("camp-invalid");
}

// Posa la primera lletra de cada paraula en majúscula
function majusculaPrimeraLletra(text) {
  const paraules = text.trim().split(" ");
  const resultat = [];
  for (const paraula of paraules) {
    if (paraula !== "") {
      resultat.push(paraula.charAt(0).toUpperCase() + paraula.slice(1).toLowerCase());
    }
  }
  return resultat.join(" ");
}

// Comprova que el codi postal tingui exactament 5 dígits
function codiPostalValid(cp) {
  if (cp.length !== 5) {
    return false;
  }
  for (const caracter of cp) {
    if (caracter < "0" || caracter > "9") {
      return false;
    }
  }
  return true;
}

// Comprova que el correu tingui només una @ i almenys un punt després
function correuValid(correu) {
  const parts = correu.split("@");
  if (parts.length !== 2) {
    return false;
  }
  if (parts[0] === "" || parts[1] === "") {
    return false;
  }
  return parts[1].includes(".");
}

// ---------- Validacions de cada camp ----------

function validaNom() {
  const camp = document.getElementById("nom");
  camp.value = majusculaPrimeraLletra(camp.value);
  if (camp.value === "") {
    mostraError("nom", "Escriu el teu nom i cognoms.");
    return false;
  }
  netejaError("nom");
  return true;
}

function validaEdat() {
  const camp = document.getElementById("edat");
  if (camp.value === "") {
    mostraError("edat", "Selecciona un rang d'edat.");
    return false;
  }
  netejaError("edat");
  return true;
}

function validaCodiPostal() {
  const camp = document.getElementById("cp");
  if (!codiPostalValid(camp.value)) {
    mostraError("cp", "El codi postal ha de tenir exactament 5 dígits.");
    return false;
  }
  netejaError("cp");
  return true;
}

function validaCorreu() {
  const camp = document.getElementById("correu");
  if (!correuValid(camp.value)) {
    mostraError("correu", "Correu no vàlid: una sola @ i un punt després.");
    return false;
  }
  netejaError("correu");
  return true;
}

// ---------- Esdeveniments ----------

// Validació al moment: en sortir de cada camp
document.getElementById("nom").addEventListener("blur", validaNom);
document.getElementById("edat").addEventListener("change", validaEdat);
document.getElementById("cp").addEventListener("blur", validaCodiPostal);
document.getElementById("correu").addEventListener("blur", validaCorreu);

// Mostrar / amagar contrasenya
function activaMostrarContrasenya(idBoto, idCamp) {
  document.getElementById(idBoto).addEventListener("click", function () {
    const camp = document.getElementById(idCamp);
    if (camp.type === "password") {
      camp.type = "text";
      this.textContent = "Ocultar";
    } else {
      camp.type = "password";
      this.textContent = "Mostrar";
    }
  });
}
activaMostrarContrasenya("veure-pass", "pass");
activaMostrarContrasenya("veure-pass2", "pass2");

// En enviar: comprova tot el que ja tenim fet
document.getElementById("formulari").addEventListener("submit", function (event) {
  event.preventDefault();
  const tot = [validaNom(), validaEdat(), validaCodiPostal(), validaCorreu()];
  if (tot.includes(false)) {
    return;
  }
  document.getElementById("resum").innerHTML = "<p>Dades correctes.</p>";
});

// Botó Esborrar: neteja també els missatges d'error
document.getElementById("esborrar").addEventListener("click", function () {
  const ids = ["nom", "edat", "cp", "correu", "pass", "pass2", "privacitat"];
  for (const id of ids) {
    netejaError(id);
  }
  document.getElementById("resum").innerHTML = "";
});
