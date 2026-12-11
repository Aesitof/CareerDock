-- CareerDock Sprint 1 schema (PostgreSQL). Source: docs/erd-and-schema.md
-- Aligned with the BA document: Sprint 1 = users + applications.

CREATE TABLE users (
  id             SERIAL PRIMARY KEY,
  full_name      VARCHAR(100) NOT NULL CHECK (char_length(btrim(full_name)) >= 2),
  -- stored lowercase, so the UNIQUE constraint also blocks "Thao_Nguyen" vs "thao_nguyen"
  username       VARCHAR(30)  NOT NULL UNIQUE CHECK (username ~ '^[a-z0-9_]{3,30}$'),
  password_hash  VARCHAR(255) NOT NULL,
  created_at     TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE TABLE applications (
  id                  SERIAL PRIMARY KEY,
  user_id             INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  company_name        VARCHAR(150) NOT NULL CHECK (char_length(btrim(company_name)) >= 1),
  job_title           VARCHAR(150) NOT NULL CHECK (char_length(btrim(job_title)) >= 1),
  platform            VARCHAR(10)  NOT NULL
                      CHECK (platform IN ('LINKEDIN','TOPCV','ITVIEC','OTHER')),
  platform_other_name VARCHAR(80),
  job_url             VARCHAR(2048),
  applied_date        DATE NOT NULL,
  status              VARCHAR(12)  NOT NULL DEFAULT 'APPLIED'
                      CHECK (status IN ('APPLIED','IN_PROGRESS','INTERVIEW','REJECTED','OFFER')),
  location            VARCHAR(120),
  salary              NUMERIC(14,2) CHECK (salary >= 0),
  salary_currency     VARCHAR(3),
  notes               VARCHAR(2000),
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  -- platform OTHER needs a name
  CONSTRAINT chk_platform_other CHECK (platform <> 'OTHER' OR platform_other_name IS NOT NULL),
  -- a salary needs a currency
  CONSTRAINT chk_salary_currency CHECK (salary IS NULL OR salary_currency IS NOT NULL)
);

-- list order: applied_date desc, then created_at desc, always for one user
CREATE INDEX idx_applications_user_order
  ON applications (user_id, applied_date DESC, created_at DESC);
