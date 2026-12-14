from rest_framework.test import APITestCase

from .models import Utilisateur

DONNEES = {
    "nom_complet": "Test Producteur",
    "telephone": "+22891234567",
    "ville": "Kara",
    "profil": "producteur",
    "mot_de_passe": "motdepasse123",
}


class InscriptionTests(APITestCase):
    def test_inscription_reussie(self):
        reponse = self.client.post("/api/auth/inscription", DONNEES, format="json")
        self.assertEqual(reponse.status_code, 201)
        self.assertIn("access", reponse.data)
        self.assertIn("refresh", reponse.data)
        self.assertEqual(reponse.data["utilisateur"]["profil"], "producteur")
        self.assertTrue(Utilisateur.objects.filter(telephone="+22891234567").exists())

    def test_telephone_invalide(self):
        donnees = {**DONNEES, "telephone": "0612345678"}
        reponse = self.client.post("/api/auth/inscription", donnees, format="json")
        self.assertEqual(reponse.status_code, 400)
        self.assertIn("telephone", reponse.data)

    def test_telephone_deja_utilise(self):
        self.client.post("/api/auth/inscription", DONNEES, format="json")
        reponse = self.client.post("/api/auth/inscription", DONNEES, format="json")
        self.assertEqual(reponse.status_code, 400)
        self.assertIn("telephone", reponse.data)

    def test_mot_de_passe_trop_court(self):
        donnees = {**DONNEES, "mot_de_passe": "123"}
        reponse = self.client.post("/api/auth/inscription", donnees, format="json")
        self.assertEqual(reponse.status_code, 400)


class ConnexionEtProfilTests(APITestCase):
    def setUp(self):
        self.utilisateur = Utilisateur.objects.create_user(
            telephone="+22891234567",
            password="motdepasse123",
            nom_complet="Test Producteur",
            ville="Kara",
            profil="producteur",
        )

    def test_connexion_reussie(self):
        reponse = self.client.post(
            "/api/auth/connexion",
            {"telephone": "+22891234567", "mot_de_passe": "motdepasse123"},
            format="json",
        )
        self.assertEqual(reponse.status_code, 200)
        self.assertIn("access", reponse.data)

    def test_connexion_mauvais_mot_de_passe(self):
        reponse = self.client.post(
            "/api/auth/connexion",
            {"telephone": "+22891234567", "mot_de_passe": "faux"},
            format="json",
        )
        self.assertEqual(reponse.status_code, 401)

    def test_moi_sans_jeton(self):
        self.assertEqual(self.client.get("/api/moi").status_code, 401)

    def test_moi_avec_jeton(self):
        self.client.force_authenticate(self.utilisateur)
        reponse = self.client.get("/api/moi")
        self.assertEqual(reponse.status_code, 200)
        self.assertEqual(reponse.data["telephone"], "+22891234567")

    def test_modifier_profil_sans_changer_le_telephone(self):
        self.client.force_authenticate(self.utilisateur)
        reponse = self.client.patch(
            "/api/moi",
            {"ville": "Sokodé", "telephone": "+22899999999"},
            format="json",
        )
        self.assertEqual(reponse.status_code, 200)
        self.utilisateur.refresh_from_db()
        self.assertEqual(self.utilisateur.ville, "Sokodé")
        self.assertEqual(self.utilisateur.telephone, "+22891234567")