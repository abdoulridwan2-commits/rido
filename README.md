# rido

Plateforme AgriTech pour tous les acteurs agricoles du Togo
(producteurs, éleveurs, coopératives, acheteurs, fournisseurs...),
avec une ambition d'expansion en Afrique de l'Ouest.

## Organisation du projet

- `frontend/` : l'interface (React + Vite)
- `backend/` : le serveur et l'API (Django + Django REST Framework)

## Lancer le front-end

```
cd frontend
npm install
npm run dev
```

Ouvrir ensuite le lien affiché (souvent http://localhost:5173).

## Lancer le back-end

```
cd backend
python -m venv venv
venv\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py runserver
```

Ouvrir ensuite http://127.0.0.1:8000.

## Règles de travail

- Ne jamais travailler directement sur la branche `main`.
- Chacun travaille sur sa propre branche, puis on fusionne vers `main`
  quand le code fonctionne.
- Ne jamais envoyer de mots de passe ou de clés secrètes sur GitHub.
