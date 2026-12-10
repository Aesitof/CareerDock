# CareerDock ERD and schema (draft v1, with users)

Each user only sees their own data: applications, skills and (through applications) interviews all belong to a user.

## ERD (Mermaid: paste into mermaid.live, or GitHub renders it in a .md file)

```mermaid
erDiagram
    USERS ||--o{ APPLICATIONS : owns
    USERS ||--o{ SKILLS : owns
    APPLICATIONS ||--o{ INTERVIEWS : has
    APPLICATIONS ||--o{ APPLICATION_SKILLS : tagged_with
    SKILLS ||--o{ APPLICATION_SKILLS : used_in

    USERS {
        int id PK
        text name
        text email UK
        text password_hash
        timestamp created_at
    }
    APPLICATIONS {
        int id PK
        int user_id FK
        text company
        text position
        text status
        date applied_date
        date follow_up_date
        text notes
    }
    INTERVIEWS {
        int id PK
        int application_id FK
        date interview_date
        time interview_time
        text type
        text outcome
        text notes
    }
    SKILLS {
        int id PK
        int user_id FK
        text name
        text color
    }
    APPLICATION_SKILLS {
        int application_id PK, FK
        int skill_id PK, FK
    }
```

## DBML (paste into dbdiagram.io to get a drawn ERD)

```
Table users {
  id int [pk, increment]
  name varchar [not null]
  email varchar [not null, unique]
  password_hash varchar [not null, note: 'bcrypt hash, never the plain password']
  created_at timestamp [default: `now()`]
}

Table applications {
  id int [pk, increment]
  user_id int [not null, ref: > users.id]
  company varchar [not null]
  position varchar [not null]
  status varchar [not null, default: 'Applied', note: 'Applied | Interview | Offer | Rejected']
  applied_date date
  follow_up_date date
  notes text
}

Table interviews {
  id int [pk, increment]
  application_id int [not null, ref: > applications.id]
  interview_date date [not null]
  interview_time time
  type varchar [note: 'Phone screen | HR | Technical | Final | Other']
  outcome varchar [default: 'Pending', note: 'Pending | Passed | Failed']
  notes text
}

Table skills {
  id int [pk, increment]
  user_id int [not null, ref: > users.id]
  name varchar [not null]
  color varchar [note: 'hex code from a fixed palette, e.g. #2563eb']
  indexes { (user_id, name) [unique] }
}

Table application_skills {
  application_id int [ref: > applications.id]
  skill_id int [ref: > skills.id]
  indexes { (application_id, skill_id) [pk] }
}
```

## PostgreSQL schema (draft)

```sql
CREATE TABLE users (
  id             SERIAL PRIMARY KEY,
  name           VARCHAR(100) NOT NULL,
  email          VARCHAR(255) NOT NULL UNIQUE,
  password_hash  VARCHAR(255) NOT NULL,
  created_at     TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE applications (
  id              SERIAL PRIMARY KEY,
  user_id         INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  company         VARCHAR(120) NOT NULL,
  position        VARCHAR(120) NOT NULL,
  status          VARCHAR(20)  NOT NULL DEFAULT 'Applied'
                  CHECK (status IN ('Applied','Interview','Offer','Rejected')),
  applied_date    DATE DEFAULT CURRENT_DATE,
  follow_up_date  DATE,
  notes           TEXT
);

CREATE TABLE interviews (
  id              SERIAL PRIMARY KEY,
  application_id  INT NOT NULL REFERENCES applications(id) ON DELETE CASCADE,
  interview_date  DATE NOT NULL,
  interview_time  TIME,
  type            VARCHAR(20) DEFAULT 'Technical'
                  CHECK (type IN ('Phone screen','HR','Technical','Final','Other')),
  outcome         VARCHAR(10) NOT NULL DEFAULT 'Pending'
                  CHECK (outcome IN ('Pending','Passed','Failed')),
  notes           TEXT
);

CREATE TABLE skills (
  id       SERIAL PRIMARY KEY,
  user_id  INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name     VARCHAR(60) NOT NULL,
  color    VARCHAR(7)  NOT NULL DEFAULT '#475569'
           CHECK (color ~ '^#[0-9a-fA-F]{6}$'),
  UNIQUE (user_id, name)
);

CREATE TABLE application_skills (
  application_id  INT NOT NULL REFERENCES applications(id) ON DELETE CASCADE,
  skill_id        INT NOT NULL REFERENCES skills(id) ON DELETE CASCADE,
  PRIMARY KEY (application_id, skill_id)
);

CREATE INDEX idx_applications_user ON applications(user_id);
CREATE INDEX idx_interviews_application ON interviews(application_id);
CREATE INDEX idx_interviews_date ON interviews(interview_date);
```

## Notes for the team
- Relationships: a user has many applications and many skills. An application has many interviews. Applications and skills are many-to-many through application_skills.
- ON DELETE CASCADE: deleting a user removes all their data; deleting an application removes its interviews and skill links; deleting a skill removes its links only.
- **Every query on applications and skills must filter by the logged-in user's id** (taken from the token, never from the request body). Interviews are checked through their application's user_id. A user must never be able to read or change another user's data.
- Passwords are stored only as a bcrypt hash in `password_hash`.
- The DB uses snake_case; the API JSON uses camelCase (applied_date becomes appliedDate). Convert in one place in the backend.
- The status, type and outcome lists are enforced with CHECK constraints. They must match the lists in the frontend constants and the backend validation.
- Dashboard queries: counts per status is GROUP BY status; most picked skills is a GROUP BY on application_skills joined to skills. Both filtered by user.
