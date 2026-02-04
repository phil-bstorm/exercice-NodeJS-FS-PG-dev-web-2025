// Charger les variables d'environnement qui se trouve dans le fichier .env
require("dotenv").config();

console.log(process.env);

// Changer les modules
const fs = require("fs").promises; // récupere la version "asynchrone" de FS avec .promises
const path = require("path");

// définir le chemin vers le fichier gravityfalls.csv
const pathFile = path.join(__dirname, "..", "data", "gravityfalls.csv");

// Créer une fonction "async" pour pouvoir utiliser "await"
const main = async () => {
  try {
    // lecture de fichier
    const data = await fs.readFile(pathFile, "utf-8");
    console.log(data);
  } catch (err) {
    console.log("Une erreur s'est produite lors de la lecture du fichier");
    console.error(err);
  }
};

// Appel de la fonction main
main();
