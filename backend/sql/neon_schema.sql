-- Neon PostgreSQL schema for Mayur Sawant Portfolio
-- Matches SQLAlchemy models in backend/app/models.py 1:1.

CREATE TABLE IF NOT EXISTS admin_users (
    id              VARCHAR(64) PRIMARY KEY,
    username        VARCHAR(120) UNIQUE NOT NULL,
    password_hash   TEXT NOT NULL,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS site_profile (
    id              VARCHAR(64) PRIMARY KEY,
    name            VARCHAR(120) NOT NULL,
    brand_tag       VARCHAR(120) NOT NULL,
    roles           VARCHAR(255) NOT NULL,
    year            VARCHAR(16) NOT NULL,
    email           VARCHAR(180) NOT NULL,
    whatsapp        VARCHAR(60) NOT NULL,
    instagram       VARCHAR(120) NOT NULL,
    behance         VARCHAR(180) NOT NULL,
    linkedin        VARCHAR(220) NOT NULL DEFAULT '',
    portrait_url    TEXT,
    hero_image_url  TEXT,
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS portfolio_boards (
    id              VARCHAR(64) PRIMARY KEY,
    title           VARCHAR(140) NOT NULL,
    category        VARCHAR(120) NOT NULL,
    meta_label      VARCHAR(80) NOT NULL DEFAULT 'CATEGORY',
    meta_value      VARCHAR(200) NOT NULL DEFAULT '',
    layout          VARCHAR(32) NOT NULL DEFAULT 'grid-3x3' CHECK (layout IN ('brand-identity', 'grid-3x3')),
    frame_color     VARCHAR(16) NOT NULL DEFAULT 'white' CHECK (frame_color IN ('white', 'black')),
    palette_json    TEXT NOT NULL DEFAULT '[]',
    sort_order      INT NOT NULL DEFAULT 0,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Each image is stored independently so /admin uploads, captions, or replaces each image separately.
CREATE TABLE IF NOT EXISTS board_image_slots (
    id              VARCHAR(64) PRIMARY KEY,
    board_id        VARCHAR(64) NOT NULL REFERENCES portfolio_boards(id) ON DELETE CASCADE,
    slot_index      INT NOT NULL,
    url             TEXT,
    alt             VARCHAR(255) NOT NULL DEFAULT '',
    caption         VARCHAR(255) NOT NULL DEFAULT '',
    label           VARCHAR(80) NOT NULL DEFAULT '',
    theme           VARCHAR(16) NOT NULL DEFAULT 'dark' CHECK (theme IN ('dark', 'light')),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (board_id, slot_index)
);

CREATE TABLE IF NOT EXISTS enquiries (
    id              VARCHAR(64) PRIMARY KEY,
    name            VARCHAR(140) NOT NULL,
    email           VARCHAR(180) NOT NULL,
    project_type    VARCHAR(120) NOT NULL DEFAULT '',
    budget_range    VARCHAR(120) NOT NULL DEFAULT '',
    message         TEXT NOT NULL,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
