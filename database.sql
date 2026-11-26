SET NAMES utf8mb4;
CREATE DATABASE IF NOT EXISTS cineteca CHARACTER SET utf8mb4;
USE cineteca;

CREATE TABLE IF NOT EXISTS film (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titolo VARCHAR(200) NOT NULL,
  regista VARCHAR(100) NOT NULL,
  anno INT NOT NULL,
  genere VARCHAR(50) NOT NULL,
  durata INT NOT NULL,
  paese VARCHAR(50) NOT NULL,
  casaCinematografica VARCHAR(100) NOT NULL,
  trama TEXT NOT NULL
);

INSERT INTO film (titolo, regista, anno, genere, durata, paese, casaCinematografica, trama) VALUES
('Interstellar', 'Christopher Nolan', 2014, 'Fantascienza', 169, 'USA', 'Paramount Pictures', 'Un gruppo di astronauti intraprende un viaggio attraverso un wormhole.'),
('La vita è bella', 'Roberto Benigni', 1997, 'Commedia drammatica', 116, 'Italia', 'Melampo Cinematografica', 'Un padre usa l''immaginazione per proteggere il figlio dagli orrori di un campo di concentramento.'),
('Il padrino', 'Francis Ford Coppola', 1972, 'Drammatico', 175, 'USA', 'Paramount Pictures', 'La storia della famiglia mafiosa Corleone e del passaggio di potere da padre a figlio.'),
('La città incantata', 'Hayao Miyazaki', 2001, 'Animazione', 125, 'Giappone', 'Studio Ghibli', 'Una bambina finisce in un mondo popolato da spiriti e deve trovare il modo di salvare i suoi genitori.'),
('Inception', 'Christopher Nolan', 2010, 'Fantascienza', 148, 'USA', 'Warner Bros.', 'Un ladro specializzato nel rubare segreti dai sogni riceve l''incarico di impiantare un''idea nella mente di un uomo.'),
('Nuovo Cinema Paradiso', 'Giuseppe Tornatore', 1988, 'Drammatico', 155, 'Italia', 'Cristaldifilm', 'Un regista ripensa alla sua infanzia in un paese siciliano e all''amicizia con il proiezionista del cinema.');
