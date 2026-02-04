// Charger les variables d'environnement qui se trouve dans le fichier .env
require("dotenv").config();

// Changer les modules
const fs = require("fs").promises; // récupere la version "asynchrone" de FS avec .promises
const path = require("path");
const { Pool } = require("pg"); // on utilise la déconstruction "{ Pool }" pour récupérer directement la class depuis le module "pg"

// définir le chemin vers le fichier gravityfalls.csv
const pathFile = path.join(__dirname, "..", "data", "gravityfalls.csv");

// Crée une instance de connexion avec la Pool
const poolConnexion = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

// Créer une fonction "async" pour pouvoir utiliser "await"
const main = async () => {
  let lines = [];
  // Partie 1 : récupération du contenu du CSV
  try {
    // lecture de fichier
    const data = await fs.readFile(pathFile, "utf-8");
    console.log(data);
    // On séparer la string pour chaque ligne (\n)
    lines = data.split("\n");
  } catch (err) {
    console.log("Une erreur s'est produite lors de la lecture du fichier");
    console.error(err);
  }

  // Partie 2 : communication DB
  try {
    // Si on veut ignorer la première ligne ('Nom ; Prénom ; Adresse ; Courte Description')
    // Soit lines.shift()
    // Soit lines.splice(1)
    // Soit on fait une boucle qui commence à 1
    // Pour chaque ligne (sauf la premère), on va l'insérer dans la DB
    for (let i = 1; i < lines.length; i++) {
      // dans la ligne, on séparer via le ";" pour récupérer les colonnes
      let line = lines[i].split(";");
      // pour chaque colonne, nous enlevons les espaces inutiles
      line = line.map((e) => e.trim());

      // query paramètrée
      poolConnexion.query(
        "INSERT INTO Characters (nom, prenom, adresse, descr) VALUES ($1, $2, $3, $4)",
        line,
      );
    }
  } catch (e) {
    console.log("Une erreur s'est produite lors de l'insertion");
    console.error(e);
  }
};

// Appel de la fonction main
main();
