CREATE TABLE Characters (
    id SERIAL PRIMARY KEY,
    nom VARCHAR(40) NOT NULL,
    prenom VARCHAR(40) NOT NULL,
    adresse VARCHAR(200),
    descr VARCHAR(255)
);