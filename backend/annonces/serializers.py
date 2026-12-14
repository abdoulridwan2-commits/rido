from rest_framework import serializers

from comptes.models import Utilisateur

from .models import Annonce, Categorie, Favori, PhotoAnnonce

TAILLE_MAX_PHOTO = 5 * 1024 * 1024  # 5 Mo


class ListeAnnonceSerializer(serializers.ModelSerializer):
    categorie = serializers.SerializerMethodField()
    photo_principale = serializers.SerializerMethodField()
    est_favori = serializers.SerializerMethodField()
    vendeur = serializers.SerializerMethodField()

    class Meta:
        model = Annonce
        fields = [
            "id", "titre", "categorie", "prix", "unite", "quantite_disponible",
            "lieu", "photo_principale", "statut", "a_la_une", "est_favori",
            "vendeur", "date_creation", "date_mise_a_jour",
        ]

    def get_categorie(self, annonce):
        return {"code": annonce.categorie, "nom": annonce.get_categorie_display()}

    def get_photo_principale(self, annonce):
        photo = annonce.photos.first()
        if not photo:
            return None
        return self.context["request"].build_absolute_uri(photo.image.url)

    def get_est_favori(self, annonce):
        utilisateur = self.context["request"].user
        if not utilisateur.is_authenticated:
            return False
        return Favori.objects.filter(utilisateur=utilisateur, annonce=annonce).exists()

    def get_vendeur(self, annonce):
        return {
            "id": annonce.vendeur_id,
            "nom": annonce.vendeur.nom_complet,
            "profil": annonce.vendeur.profil,
        }


class DetailAnnonceSerializer(ListeAnnonceSerializer):
    photos = serializers.SerializerMethodField()

    class Meta(ListeAnnonceSerializer.Meta):
        fields = ListeAnnonceSerializer.Meta.fields + [
            "description", "photos", "quantite_minimum", "mode_livraison",
        ]

    def get_photos(self, annonce):
        requete = self.context["request"]
        return [requete.build_absolute_uri(p.image.url) for p in annonce.photos.all()]


class EcritureAnnonceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Annonce
        fields = [
            "titre", "categorie", "description", "prix", "unite",
            "quantite_disponible", "quantite_minimum", "lieu",
            "mode_livraison", "statut",
        ]


class PhotoSerializer(serializers.ModelSerializer):
    class Meta:
        model = PhotoAnnonce
        fields = ["id", "image"]

    def validate_image(self, image):
        if image.size > TAILLE_MAX_PHOTO:
            raise serializers.ValidationError("La photo ne doit pas dépasser 5 Mo.")
        return image


class VendeurSerializer(serializers.ModelSerializer):
    nom = serializers.CharField(source="nom_complet")
    nombre_annonces = serializers.SerializerMethodField()

    class Meta:
        model = Utilisateur
        fields = [
            "id", "nom", "profil", "ville", "zone_de_vente",
            "description", "photo", "date_inscription", "nombre_annonces",
        ]

    def get_nombre_annonces(self, vendeur):
        return vendeur.annonces.count()