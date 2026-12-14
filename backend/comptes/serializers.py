import re

from rest_framework import serializers

from .models import Utilisateur
from rest_framework.validators import UniqueValidator


class UtilisateurSerializer(serializers.ModelSerializer):
    class Meta:
        model = Utilisateur
        fields = ["id", "nom_complet", "telephone", "ville", "profil"]


class MoiSerializer(serializers.ModelSerializer):
    class Meta:
        model = Utilisateur
        fields = [
            "id", "nom_complet", "telephone", "ville", "profil",
            "description", "zone_de_vente", "photo", "date_inscription",
        ]
        read_only_fields = ["id", "telephone", "date_inscription"]


class InscriptionSerializer(serializers.ModelSerializer):
    telephone = serializers.CharField(
        validators=[
            UniqueValidator(
                queryset=Utilisateur.objects.all(),
                message="Ce numéro est déjà utilisé.",
            )
        ]
    )
    mot_de_passe = serializers.CharField(write_only=True, min_length=6)

    class Meta:
        model = Utilisateur
        fields = ["nom_complet", "telephone", "ville", "profil", "mot_de_passe"]

    def validate_telephone(self, valeur):
        if not re.fullmatch(r"\+228\d{8}", valeur):
            raise serializers.ValidationError(
                "Le numéro doit être au format +228 suivi de 8 chiffres."
            )
        return valeur

    def create(self, donnees):
        mot_de_passe = donnees.pop("mot_de_passe")
        return Utilisateur.objects.create_user(password=mot_de_passe, **donnees)


class ConnexionSerializer(serializers.Serializer):
    telephone = serializers.CharField()
    mot_de_passe = serializers.CharField(write_only=True)