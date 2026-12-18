# Escala

Plataforma de troca de plantões médicos (DSW2), em conversão de HTML/CSS para React + Tailwind.

## Membros
Daniel Gidrão - 829511
Lucas Martinez - 832627

## Como rodar

Banco de dados (MySQL 8):

```bash
mysql -u root -p < escala-backend/src/sql/database.sql
```

Backend (porta 5000):

```bash
cd escala-backend
npm install
npm start
```

Frontend:

```bash
npm install
npm run dev
```

## Organização

- `src/`: aplicação React (Vite + Tailwind CSS)
- `escala-backend/`: API em Express + MySQL
- `public/favicon.svg`: ícone da aba
- `prototipo-html/`: protótipo original em HTML e CSS, mantido como referência durante a conversão
