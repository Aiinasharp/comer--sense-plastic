// ---------- Ayuda: mostrar un resultado en la zona de resultados ----------

const ID_ZONA_RESULTATS = "resultats";

function mostraResultat(html) {
  const zona = document.getElementById(ID_ZONA_RESULTATS);
  if (!zona) {
    console.error("No encuentro la zona de resultados.");
    return;
  }
  zona.innerHTML = '<div class="resultat">' + html + "</div>";
}

// ---------- Ejercicio 2.1: número total de registros ----------

function exercici01() {
  const total = obj.length;
  mostraResultat(
    "<h3>2.1 · Total d'accidents</h3>" +
    '<p class="xifra">' + total + "</p>" +
    "<p>registres d'accident a l'any carregat.</p>"
  );
}

// ---------- Ejercicio 2.2: día de la semana con más accidents ----------

function exercici02() {
  // Cuenta los accidentes de cada día de la semana
  const comptador = {};
  for (const accident of obj) {
    const dia = accident.diaSet;
    comptador[dia] = (comptador[dia] || 0) + 1;
  }

  // Busca el día con el valor más alto
  let diaMax = "";
  let max = 0;
  for (const dia in comptador) {
    if (comptador[dia] > max) {
      max = comptador[dia];
      diaMax = dia;
    }
  }

  mostraResultat(
    "<h3>2.2 · Dia amb més accidents</h3>" +
    '<p class="xifra">' + diaMax + "</p>" +
    "<p>" + max + " accidents.</p>"
  );
}

// ---------- Conecta cada ejercicio de la lista con su función ----------

const ACCIONS_EXERCICIS = {
  "EXERCICI 01": exercici01,
  "EXERCICI 02": exercici02
};

document.addEventListener("click", function (event) {
  let element = event.target;
  while (element && element !== document.body) {
    const text = element.textContent.replace(/\s+/g, " ").toUpperCase();
    // Cuenta cuántas etiquetas "EXERCICI 0X" contiene este elemento
    const etiquetes = ["EXERCICI 01", "EXERCICI 02", "EXERCICI 03", "EXERCICI 04"]
      .filter(function (etiqueta) { return text.includes(etiqueta); });
    // Si contiene exactamente una, es el elemento de ese ejercicio
    if (etiquetes.length === 1) {
      const accio = ACCIONS_EXERCICIS[etiquetes[0]];
      if (accio) {
        if (obj.length === 0) {
          mostraResultat("<p>Carrega primer un fitxer CSV.</p>");
        } else {
          accio();
        }
      }
      return;
    }
    element = element.parentElement;
  }
});