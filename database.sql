-- SQL Script to generate the database schema for Vagabund
-- Run this in your PostgreSQL database (e.g., via psql or a GUI like pgAdmin)

CREATE TABLE IF NOT EXISTS reports (
    id SERIAL PRIMARY KEY,
    token VARCHAR(255) UNIQUE NOT NULL,
    enneagram VARCHAR(50),
    socionics VARCHAR(50),
    psychosophy VARCHAR(50),
    mbti VARCHAR(50),
    tritype VARCHAR(50),
    wing VARCHAR(50),
    big_five VARCHAR(50),
    temperament VARCHAR(100),
    alignment VARCHAR(100),
    rarity VARCHAR(50),
    radar_data TEXT,
    report_free TEXT,
    paid BOOLEAN DEFAULT FALSE,
    paid_compatibility BOOLEAN DEFAULT FALSE,
    paid_at VARCHAR(255),
    paid_compatibility_at VARCHAR(255),
    payment_id VARCHAR(255),
    payment_id_compatibility VARCHAR(255),
    report_content TEXT,
    compatibility_content TEXT,
    insight TEXT,
    email VARCHAR(255),
    final_scores TEXT,
    metadata TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index for faster lookups by token
CREATE INDEX IF NOT EXISTS idx_reports_token ON reports(token);
