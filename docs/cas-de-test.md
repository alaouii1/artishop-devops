
# Cas de test · Panier ArtiShop

Règles de Nadia (PO) : quantité de 1 au stock (tajine de Safi : 250 MAD, stock 12) ; livraison selon la ville (Rabat 35 MAD), offerte dès 1 000 MAD après remise ; RAMADAN20 retire 20 %.

| ID | Objectif / Description | Données | Résultat attendu |
| ---  | ---                  | ---                  | ---                  |
| TC01 | Limite basse invalide | Quantité = 0, stock = 12 | Erreur : quantité positive |
| TC02 | Limite basse valide | Quantité = 1, stock = 12 | Accepté |
| TC03 | Limite haute valide | Quantité = 12, stock = 12 | Accepté |
| TC04 | Limite haute invalide | Quantité = 13, stock = 12 | Erreur : stock insuffisant |
| TC05 | Livraison payante | 2 tajines à 250 MAD, Rabat | 535 MAD |
| TC06 | Livraison gratuite | 4 tajines à 250 MAD, Rabat | 1000 MAD |
| TC07 | Code promo appliqué une seule fois | 2 tajines, Rabat, RAMADAN20 x2 | 435 MAD |
