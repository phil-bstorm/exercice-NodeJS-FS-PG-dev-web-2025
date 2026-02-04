# Exercice Introduction à Node.js

## Préparation

Créez un fichier gravityfalls.csv dans le dossier data avec le contenu suivant :

```
Nom ; Prénom ; Adresse ; Courte Description
Pines ; Dipper ; 618 Gopher Road (Mystery Shack) ; Adolescent curieux, obsédé par les mystères du Journal n°3.
Pines ; Mabel ; 618 Gopher Road (Mystery Shack) ; Optimiste, fan de pulls colorés et sœur jumelle de Dipper.
Pines ; Stan (Oncle Stan) ; 618 Gopher Road (Mystery Shack) ; Arnaqueur au grand cœur et propriétaire du Mystery Shack.
Pines ; Stanford (Ford) ; 618 Gopher Road (Mystery Shack) ; Scientifique brillant, auteur des journaux et jumeau de Stan.
Ramirez ; Soos ; Gravity Falls ; Homme-enfant adorable et employé le plus fidèle du Mystery Shack.
Corduroy ; Wendy ; Gravity Falls ; Adolescente décontractée qui travaille à mi-temps au Shack.
Gleeful ; Gideon ; Gravity Falls ; Enfant "médium" manipulateur et rival acharné de la famille Pines.
Cipher ; Bill ; Dimension Cauchemar ; Démon triangulaire chaotique capable de manipuler la réalité.
Northwest ; Pacifica ; Manoir Northwest ; Fille riche et superficielle qui finit par évoluer au fil de la série.
McGucket ; Fiddleford (Vieux) ; La décharge locale ; Inventeur excentrique devenu fou après avoir trop vu de choses.
Chubbie ; Robert (Robbie) ; Gravity Falls ; Adolescent emo, guitariste et ex-petit ami de Wendy.
Valentino ; Tambry ; Gravity Falls ; Amie de Wendy, toujours collée à son téléphone portable.
Pines ; Dandin (Waddles) ; 618 Gopher Road (Mystery Shack) ; Le cochon de compagnie fidèle et ultra mignon de Mabel.
```

## Partie1 : Lire un fichier avec Node.js

Récupérez le contenu du fichier data/gravityfalls.csv via le module `fs` et affichez-le dans la console.

## Partie 2 : Enregistement en base de données

Sur votre base de données PostgreSQL, créez une base de données `gravityfalls` et une table `characters` qui contiendra les données du fichier CSV. (Excuter le script SQL via un client PostgreSQL de votre choix)

Installer le package `pg` via npm et créez un script Node.js qui lira le fichier CSV et insérera chaque personnage dans la table `characters`.

Bonus: Utilisez le package `dotenv` pour gérer les informations de connexion à la base de données via des variables d'environnement.
