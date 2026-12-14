from django.contrib.auth.models import AbstractBaseUser, BaseUserManager, PermissionsMixin
from django.db import models


class Profil(models.TextChoices):
    PRODUCTEUR = "producteur", "Producteur"
    ELEVEUR = "eleveur", "Éleveur"
    PISCICULTEUR = "pisciculteur", "Pisciculteur"
    COOPERATIVE = "cooperative", "Coopérative"
    ACHETEUR = "acheteur", "Acheteur"
    FOURNISSEUR = "fournisseur", "Fournisseur"
    TRANSFORMATEUR = "transformateur", "Transformateur"
    AUTRE = "autre", "Autre"


class UtilisateurManager(BaseUserManager):
    def create_user(self, telephone, password=None, **extra):
        if not telephone:
            raise ValueError("Le téléphone est obligatoire.")
        utilisateur = self.model(telephone=telephone, **extra)
        utilisateur.set_password(password)
        utilisateur.save(using=self._db)
        return utilisateur

    def create_superuser(self, telephone, password=None, **extra):
        extra.setdefault("is_staff", True)
        extra.setdefault("is_superuser", True)
        return self.create_user(telephone, password, **extra)


class Utilisateur(AbstractBaseUser, PermissionsMixin):
    telephone = models.CharField(max_length=20, unique=True)
    nom_complet = models.CharField(max_length=150)
    ville = models.CharField(max_length=100)
    profil = models.CharField(max_length=20, choices=Profil.choices, default=Profil.AUTRE)
    description = models.TextField(blank=True)
    zone_de_vente = models.CharField(max_length=200, blank=True)
    photo = models.ImageField(upload_to="profils/", blank=True, null=True)
    date_inscription = models.DateTimeField(auto_now_add=True)

    is_active = models.BooleanField(default=True)
    is_staff = models.BooleanField(default=False)

    USERNAME_FIELD = "telephone"
    REQUIRED_FIELDS = ["nom_complet", "ville"]

    objects = UtilisateurManager()

    def __str__(self):
        return f"{self.nom_complet} ({self.telephone})"