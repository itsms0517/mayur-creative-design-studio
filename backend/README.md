# Backend — FastAPI + Neon PostgreSQL (Next Phase)

Planned structure for the upcoming backend & protected admin panel:

```text
backend/
├── app/
│   ├── main.py                # FastAPI entrypoint, CORS, rate limiter
│   ├── config.py              # Pydantic settings (DATABASE_URL, SMTP, ADMIN_SECRET, STORAGE)
│   ├── database.py            # SQLAlchemy engine & Neon session factory
│   ├── models.py              # Project, ProjectImage (separate per-image rows), Category, Testimonial, Enquiry
│   ├── schemas.py             # Request / response Pydantic schemas
│   ├── routers/
│   │   ├── projects.py        # GET /api/projects, GET /api/projects/{slug}
│   │   ├── enquiries.py       # POST /api/enquiries (honeypot + rate limit + SMTP notification)
│   │   └── admin.py           # Protected CRUD + POST /api/admin/projects/{id}/images (separate upload per image)
│   └── services/
│       ├── email.py           # SMTP enquiry notification
│       └── storage.py         # Image storage adapter (local/S3/Cloudinary/R2)
├── sql/
│   └── neon_schema.sql        # Neon PostgreSQL DDL schema
├── requirements.txt
└── .env.example
```

Each image in a project is stored in its own `project_images` row (`id`, `project_id`, `url`, `alt`, `caption`, `role`, `sort_order`), allowing the admin panel to upload, replace, caption, delete, and reorder each image separately.
