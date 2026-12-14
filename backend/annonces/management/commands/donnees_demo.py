from django.core.management.base import BaseCommand

from annonces.models import Annonce
from comptes.models import Utilisateur

VENDEURS = [
    ("+22890000001", "Producteur Démo", "Kara", "producteur"),
    ("+22890000002", "Coopérative Démo", "Sokodé", "cooperative"),
    ("+22890000003", "Fournisseur Démo", "Lomé", "fournisseur"),
]

ANNONCES = [
    (0, "Maïs jaune", "cereales", 350, "kg", 500, "Kara"),
    (0, "Tomates fraîches", "legumes", 600, "kg", 120, "Kara"),
    (1, "Igname", "tubercules", 25000, "sac", 40, "Sokodé"),
    (1, "Soja", "cereales", 450, "kg", 800, "Sokodé"),
    (2, "Engrais NPK", "intrants", 18000, "sac", 60, "Lomé"),
]


class Command(BaseCommand):
    help = "Crée des vendeurs et des annonces de démonstration"

    def handle(self, *args, **options):
        vendeurs = []
        for telephone, nom, ville, profil in VENDEURS:
            vendeur, cree = Utilisateur.objects.get_or_create(
                telephone=telephone,
                defaults={"nom_complet": nom, "ville": ville, "profil": profil},
            )
            if cree:
                vendeur.set_password("demo12345")
                vendeur.save()
            vendeurs.append(vendeur)

        for index, titre, categorie, prix, unite, quantite, lieu in ANNONCES:
            Annonce.objects.get_or_create(
                vendeur=vendeurs[index],
                titre=titre,
                defaults={
                    "categorie": categorie,
                    "prix": prix,
                    "unite": unite,
                    "quantite_disponible": quantite,
                    "lieu": lieu,
                    "description": "Annonce de démonstration.",
                },
            )
        self.stdout.write(self.style.SUCCESS("Données de démonstration créées."))