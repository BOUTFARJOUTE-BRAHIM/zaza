# ShopMicro — E-Commerce Microservices

## Architecture

```
Frontend (Next.js:3000)
    │
    ├── Auth Service (Node.js:3001)    ─── auth_db
    ├── Product Service (Python:3002)  ─── product_db
    └── Order Service (Go:3003)        ─── order_db
```

## Prérequis

- **Node.js** ≥ 18 (frontend + auth-service)
- **Python** ≥ 3.10 (product-service)
- **Go** ≥ 1.21 (order-service)
- **PostgreSQL** ≥ 14 (instance locale unique)

## 1. Base de données

```bash
# Créer les bases de données
psql -U postgres -f database/init.sql

# Ou exécuter les scripts individuellement :
psql -U postgres -d auth_db -f database/auth_schema.sql
psql -U postgres -d product_db -f database/product_schema.sql
psql -U postgres -d order_db -f database/order_schema.sql
```

**Attention** : modifier le mot de passe PostgreSQL dans chaque fichier `.env` si nécessaire.

## 2. Auth Service (port 3001)

```bash
cd auth-service
npm install
npm run dev
```

Routes :
| Méthode | Route | Auth | Description |
|---------|-------|------|-------------|
| POST | /api/auth/register | Non | Créer un compte |
| POST | /api/auth/login | Non | Connexion |
| GET | /api/auth/profile | Oui | Profil utilisateur |
| PUT | /api/auth/profile | Oui | Modifier profil |

## 3. Product Service (port 3002)

```bash
cd product-service
pip install -r requirements.txt
python app/main.py
```

Routes :
| Méthode | Route | Description |
|---------|-------|-------------|
| GET | /api/categories | Toutes les catégories |
| POST | /api/categories | Créer une catégorie |
| GET | /api/products | Produits (filtres: ?category_id=&search=&min_price=&max_price=) |
| POST | /api/products | Créer un produit |
| GET | /api/products/:id | Détail d'un produit |
| PUT | /api/products/:id | Modifier un produit |
| DELETE | /api/products/:id | Supprimer un produit |

## 4. Order Service (port 3003)

```bash
cd order-service
go mod tidy
go run .
```

Routes :
| Méthode | Route | Auth | Description |
|---------|-------|------|-------------|
| POST | /api/orders | Oui | Créer commande |
| GET | /api/orders/user/:userId | Oui | Commandes d'un utilisateur |
| GET | /api/orders/:orderId | Oui | Détail d'une commande |
| PUT | /api/orders/:orderId/status | Oui | Changer statut |

## 5. Frontend (port 3000)

```bash
cd frontend
npm install
npm run dev
```

Pages :
| Route | Description |
|-------|-------------|
| / | Accueil — produits en vedette |
| /login | Connexion |
| /register | Inscription |
| /products | Catalogue avec recherche et filtre |
| /products/:id | Détail produit |
| /cart | Panier |
| /orders | Historique commandes |

---

## Exemples de requêtes (curl)

### Register
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"123456","first_name":"John","last_name":"Doe"}'
```

### Login
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"123456"}'
```

### Récupérer les produits
```bash
curl http://localhost:3002/api/products

# Avec filtres
curl "http://localhost:3002/api/products?category_id=ID_CATEGORIE&search=laptop&min_price=100"
```

### Créer une commande (token requis)
```bash
curl -X POST http://localhost:3003/api/orders \
  -H "Authorization: Bearer VOTRE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"user_id":"VOTRE_USER_ID","items":[{"product_id":"ID_PRODUIT","product_name":"Laptop","quantity":1,"price":999.99}]}'
```

### Voir les commandes
```bash
curl http://localhost:3003/api/orders/user/VOTRE_USER_ID \
  -H "Authorization: Bearer VOTRE_TOKEN"
```
