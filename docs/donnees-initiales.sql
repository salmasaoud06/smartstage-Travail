-- Données initiales de la table stages (à exécuter dans phpMyAdmin > smartstage > onglet SQL)
-- La table doit déjà exister (créée par Prisma avec : pnpm exec prisma migrate deploy)

INSERT INTO stages (titre, entreprise, ville, domaine, duree, description) VALUES
('Développeur Web React', 'TechMaroc', 'Rabat', 'Développement Web', '2 mois', 'Développement avec React.'),
('Assistant Data Analyst', 'DataCorp', 'Casablanca', 'Data', '3 mois', 'Analyse de données.'),
('Stagiaire IA / Machine Learning', 'AI Labs', 'Rabat', 'Intelligence Artificielle', '6 mois', 'Modèles de classification.'),
('Développeur Backend NestJS', 'SoftNord', 'Tanger', 'Développement Web', '4 mois', 'API REST avec NestJS.'),
('Administrateur Réseaux', 'NetPro', 'Béni Mellal', 'Réseaux', '2 mois', 'Supervision réseau.');
