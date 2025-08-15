CREATE TABLE user_sector (
    id SERIAL PRIMARY KEY,
    username VARCHAR(255) NOT NULL UNIQUE
);

CREATE TABLE user_sector_selection_sectors (
    user_sector_selection_id INTEGER REFERENCES user_sector(id) ON DELETE CASCADE,
    sector_id INTEGER REFERENCES sector(id) ON DELETE RESTRICT,
    PRIMARY KEY (user_sector_selection_id, sector_id)
);

CREATE INDEX idx_user_sector_selection_sector ON user_sector_selection_sectors (sector_id)