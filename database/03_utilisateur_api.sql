-- Utilisateur MySQL réservé à l'API : lecture seule
-- ⚠️ Remplacer MOT_DE_PASSE_A_CHANGER par un mot de passe solide
--    au moment de l'exécution (ne jamais l'enregistrer dans ce fichier)

CREATE USER IF NOT EXISTS 'tta_api'@'localhost'
  IDENTIFIED BY 'MOT_DE_PASSE_A_CHANGER';

GRANT SELECT ON trouve_ton_artisan.* TO 'tta_api'@'localhost';

FLUSH PRIVILEGES;