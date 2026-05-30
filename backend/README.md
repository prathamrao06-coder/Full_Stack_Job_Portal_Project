# Backend (Django + DRF + MySQL + JWT)

## Setup

1. Create `backend/.env` from `backend/.env.example` and update MySQL credentials.

2. Create database in MySQL:

```sql
CREATE DATABASE jobportal_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

3. Install dependencies:

```bash
cd backend
pip install -r requirements.txt
```

4. Run migrations and seed dummy jobs:

```bash
python manage.py migrate
python manage.py seed_jobs
```

5. Run server:

```bash
python manage.py runserver
```

## API Endpoints

- `POST /api/register`
- `POST /api/login` (returns JWT `access` + `refresh`)
- `GET /api/jobs` (supports `q`, `location`, `job_type`, `page`, `page_size`)
- `GET /api/jobs/search?q=...`
- `POST /api/jobs` (JWT required)
- `GET /api/jobs/<id>`

