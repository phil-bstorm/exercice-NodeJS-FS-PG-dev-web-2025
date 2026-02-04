// Changer les modules
const fs = require("fs").promises; // récupere la version "asynchrone" de FS avec .promises
const path = require("path");

// définir le chemin vers le fichier gravityfalls.csv
const pathFile = path.join(__dirname, "..", "data", "gravityfalls.csv");

// Créer une fonction "async" pour pouvoir utiliser "await"
const main = async () => {
  // TODO lecture de fichier
};

// Appel de la fonction main
main();
