from django.conf import settings
from django.db import models


class Categorie(models.TextChoices):
    CEREALES = "cereales", "Céréales"
    FRUITS = "fruits", "Fruits"
    LEGUMES = "legumes", "Légumes"
    TUBERCULES = "tubercules", "Tubercules"
    ELEVAGE = "elevage", "Élevage"
    PISCICULTURE = "pisciculture", "Pisciculture"
    INTRANTS = "intrants", "Intrants"


class Unite(models.TextChoices):
    KG = "kg", "Kilogramme"
    TONNE = "tonne", "Tonne"
    SAC = "sac", "Sac"
    PIECE = "piece", "Pièce"
    LITRE = "litre", "Litre"


class Statut(models.TextChoices):
    DISPONIBLE = "disponible", "Disponible"
    SUR_COMMANDE = "sur_commande", "Sur commande"


class Annonce(models.Model):
    vendeur = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="annonces"
    )
    titre = models.CharField(max_length=150)
    categorie = models.CharField(max_length=20, choices=Categorie.choices)
    description = models.TextField(blank=True)
    prix = models.PositiveIntegerField()  # en FCFA, sans décimales
    unite = models.CharField(max_length=10, choices=Unite.choices)
    quantite_disponible = models.PositiveIntegerField()
    quantite_minimum = models.PositiveIntegerField(default=1)
    lieu = models.CharField(max_length=150)
    mode_livraison = models.CharField(max_length=255, blank=True)
    statut = models.CharField(
        max_length=15, choices=Statut.choices, default=Statut.DISPONIBLE
    )
    a_la_une = models.BooleanField(default=False)
    date_creation = models.DateTimeField(auto_now_add=True)
    date_mise_a_jour = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-date_creation"]

    def __str__(self):
        return self.titre


class PhotoAnnonce(models.Model):
    annonce = models.ForeignKey(
        Annonce, on_delete=models.CASCADE, related_name="photos"
    )
    image = models.ImageField(upload_to="annonces/")
    date_ajout = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["id"]


class Favori(models.Model):
    utilisateur = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="favoris"
    )
    annonce = models.ForeignKey(
        Annonce, on_delete=models.CASCADE, related_name="favoris"
    )
    date_ajout = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ("utilisateur", "annonce")
        ordering = ["-date_ajout"]