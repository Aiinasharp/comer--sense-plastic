// ==========================================
// Part 2: Anàlisi de dades amb JavaScript
// Projecte: Comerç sense plàstic
// ==========================================

// Exercici 2.1: Processament bàsic de dades de consum / residus
const dadesEstudiants = [
    { id: 1, barri: "Centre", tipusComerc: "A granel", plasticaEvitatKg: 12.5 },
    { id: 2, barri: "Can Llong", tipusComerc: "Fruiteria", plasticaEvitatKg: 8.0 },
    { id: 3, barri: "Centre", tipusComerc: "Mercat", plasticaEvitatKg: 22.1 },
    { id: 4, barri: "Gràcia", tipusComerc: "Herboristeria", plasticaEvitatKg: 15.3 }
];

console.log("Dades carregades correctament per al projecte Comerç Sense Plàstic.");

// Exercici 2.2: Funció per calcular el total de plàstic estalviat
function calcularTotalPlastic(registres) {
    let total = 0;
    for (let i = 0; i < registres.length; i++) {
        total += registres.registres[i] ? registres.registres[i].plasticaEvitatKg : registres[i].plasticaEvitatKg;
    }
    return total;
}

// Exemple de resultat per consola
const totalEstalviat = calcularTotalPlastic(dadesEstudiants);
console.log("Total de kg de plàstic evitat calculat:", totalEstalviat);
