from rest_framework.test import APITestCase

from comptes.models import Utilisateur

from .models import Annonce

ANNONCE = {
    "titre": "Maïs jaune",
    "categorie": "cereales",
    "description": "Maïs de novembre",
    "prix": 350,
    "unite": "kg",
    "quantite_disponible": 500,
    "quantite_minimum": 50,
    "lieu": "Kara",
    "statut": "disponible",
}


def creer_utilisateur(telephone, profil="producteur"):
    return Utilisateur.objects.create_user(
        telephone=telephone,
        password="motdepasse123",
        nom_complet=f"Utilisateur {telephone}",
        ville="Kara",
        profil=profil,
    )


def creer_annonce(vendeur, **extra):
    donnees = {
        "titre": "Maïs jaune",
        "categorie": "cereales",
        "prix": 350,
        "unite": "kg",
        "quantite_disponible": 100,
        "lieu": "Kara",
    }
    donnees.update(extra)
    return Annonce.objects.create(vendeur=vendeur, **donnees)


class CreationAnnonceTests(APITestCase):
    def test_producteur_peut_creer(self):
        self.client.force_authenticate(creer_utilisateur("+22890000001"))
        reponse = self.client.post("/api/annonces", ANNONCE, format="json")
        self.assertEqual(reponse.status_code, 201)
        self.assertEqual(reponse.data["titre"], "Maïs jaune")
        self.assertEqual(Annonce.objects.count(), 1)

    def test_acheteur_ne_peut_pas_creer(self):
        self.client.force_authenticate(creer_utilisateur("+22890000002", "acheteur"))
        reponse = self.client.post("/api/annonces", ANNONCE, format="json")
        self.assertEqual(reponse.status_code, 403)

    def test_anonyme_ne_peut_pas_creer(self):
        reponse = self.client.post("/api/annonces", ANNONCE, format="json")
        self.assertEqual(reponse.status_code, 401)

    def test_a_la_une_ne_peut_pas_etre_force(self):
        self.client.force_authenticate(creer_utilisateur("+22890000001"))
        reponse = self.client.post(
            "/api/annonces", {**ANNONCE, "a_la_une": True}, format="json"
        )
        self.assertEqual(reponse.status_code, 201)
        self.assertFalse(Annonce.objects.get().a_la_une)


class ModificationAnnonceTests(APITestCase):
    def setUp(self):
        self.proprietaire = creer_utilisateur("+22890000001")
        self.autre = creer_utilisateur("+22890000002")
        self.annonce = creer_annonce(self.proprietaire)

    def test_proprietaire_peut_modifier(self):
        self.client.force_authenticate(self.proprietaire)
        reponse = self.client.patch(
            f"/api/annonces/{self.annonce.id}", {"prix": 400}, format="json"
        )
        self.assertEqual(reponse.status_code, 200)
        self.annonce.refresh_from_db()
        self.assertEqual(self.annonce.prix, 400)

    def test_autre_utilisateur_ne_peut_pas_modifier(self):
        self.client.force_authenticate(self.autre)
        reponse = self.client.patch(
            f"/api/annonces/{self.annonce.id}", {"prix": 1}, format="json"
        )
        self.assertEqual(reponse.status_code, 403)

    def test_autre_utilisateur_ne_peut_pas_supprimer(self):
        self.client.force_authenticate(self.autre)
        reponse = self.client.delete(f"/api/annonces/{self.annonce.id}")
        self.assertEqual(reponse.status_code, 403)

    def test_proprietaire_peut_supprimer(self):
        self.client.force_authenticate(self.proprietaire)
        reponse = self.client.delete(f"/api/annonces/{self.annonce.id}")
        self.assertEqual(reponse.status_code, 204)
        self.assertEqual(Annonce.objects.count(), 0)


class ListeEtFiltresTests(APITestCase):
    def setUp(self):
        producteur = creer_utilisateur("+22890000001", "producteur")
        cooperative = creer_utilisateur("+22890000002", "cooperative")
        creer_annonce(producteur, titre="Maïs jaune", prix=350, lieu="Kara")
        creer_annonce(
            producteur, titre="Tomates", categorie="legumes", prix=600, lieu="Kara"
        )
        creer_annonce(
            cooperative, titre="Igname", categorie="tubercules", prix=25000, lieu="Sokodé"
        )

    def liste(self, parametres=""):
        reponse = self.client.get(f"/api/annonces{parametres}")
        self.assertEqual(reponse.status_code, 200)
        return reponse.data

    def test_liste_publique_paginee(self):
        donnees = self.liste()
        self.assertEqual(donnees["count"], 3)
        self.assertIn("results", donnees)

    def test_filtre_categorie(self):
        self.assertEqual(self.liste("?categorie=legumes")["count"], 1)

    def test_filtre_mot_cle(self):
        donnees = self.liste("?q=maïs")
        self.assertEqual(donnees["count"], 1)
        self.assertEqual(donnees["results"][0]["titre"], "Maïs jaune")

    def test_filtre_lieu(self):
        self.assertEqual(self.liste("?lieu=Sokodé")["count"], 1)

    def test_filtre_prix(self):
        self.assertEqual(self.liste("?prix_min=500&prix_max=1000")["count"], 1)

    def test_filtre_type_vendeur_multiple(self):
        self.assertEqual(self.liste("?type_vendeur=producteur,cooperative")["count"], 3)
        self.assertEqual(self.liste("?type_vendeur=cooperative")["count"], 1)

    def test_tri_prix_croissant_et_decroissant(self):
        croissant = [a["prix"] for a in self.liste("?tri=prix_asc")["results"]]
        decroissant = [a["prix"] for a in self.liste("?tri=prix_desc")["results"]]
        self.assertEqual(croissant, sorted(croissant))
        self.assertEqual(decroissant, sorted(croissant, reverse=True))


class ContactEtFavorisTests(APITestCase):
    def setUp(self):
        self.vendeur = creer_utilisateur("+22890000001")
        self.client_connecte = creer_utilisateur("+22890000002", "acheteur")
        self.annonce = creer_annonce(self.vendeur)

    def test_contact_refuse_sans_connexion(self):
        reponse = self.client.get(f"/api/annonces/{self.annonce.id}/contact")
        self.assertEqual(reponse.status_code, 401)

    def test_contact_accessible_connecte(self):
        self.client.force_authenticate(self.client_connecte)
        reponse = self.client.get(f"/api/annonces/{self.annonce.id}/contact")
        self.assertEqual(reponse.status_code, 200)
        self.assertEqual(reponse.data["telephone"], "+22890000001")

    def test_favori_ajout_liste_retrait(self):
        self.client.force_authenticate(self.client_connecte)
        url = f"/api/annonces/{self.annonce.id}/favori"

        self.assertEqual(self.client.post(url).status_code, 201)
        self.assertEqual(self.client.get("/api/moi/favoris").data["count"], 1)

        detail = self.client.get(f"/api/annonces/{self.annonce.id}")
        self.assertTrue(detail.data["est_favori"])

        self.assertEqual(self.client.delete(url).status_code, 204)
        self.assertEqual(self.client.get("/api/moi/favoris").data["count"], 0)

    def test_favori_ajoute_deux_fois_ne_cree_pas_de_doublon(self):
        self.client.force_authenticate(self.client_connecte)
        url = f"/api/annonces/{self.annonce.id}/favori"
        self.client.post(url)
        self.client.post(url)
        self.assertEqual(self.client.get("/api/moi/favoris").data["count"], 1)

    def test_est_favori_faux_si_anonyme(self):
        reponse = self.client.get(f"/api/annonces/{self.annonce.id}")
        self.assertFalse(reponse.data["est_favori"])


class VendeursEtReferencesTests(APITestCase):
    def test_profil_public_du_vendeur(self):
        vendeur = creer_utilisateur("+22890000001")
        creer_annonce(vendeur)
        reponse = self.client.get(f"/api/vendeurs/{vendeur.id}")
        self.assertEqual(reponse.status_code, 200)
        self.assertEqual(reponse.data["nombre_annonces"], 1)
        self.assertNotIn("telephone", reponse.data)

    def test_listes_de_reference_publiques(self):
        for adresse in ("/api/categories", "/api/unites", "/api/profils"):
            reponse = self.client.get(adresse)
            self.assertEqual(reponse.status_code, 200)
            self.assertGreater(len(reponse.data), 0)