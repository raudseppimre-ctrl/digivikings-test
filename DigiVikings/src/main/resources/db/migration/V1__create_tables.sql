-- Create the sector table
CREATE TABLE sector (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    parent_id INTEGER,
    CONSTRAINT fk_sector_parent FOREIGN KEY (parent_id) REFERENCES sector(id) ON DELETE CASCADE
);

-- Create the sector_closure table
CREATE TABLE sector_closure (
    id SERIAL PRIMARY KEY,
    ancestor_id INTEGER NOT NULL,
    descendant_id INTEGER NOT NULL,
    depth INTEGER NOT NULL,
    CONSTRAINT fk_sector_closure_ancestor FOREIGN KEY (ancestor_id) REFERENCES sector(id) ON DELETE CASCADE,
    CONSTRAINT fk_sector_closure_descendant FOREIGN KEY (descendant_id) REFERENCES sector(id) ON DELETE CASCADE
);

-- Indexes to make closure queries faster
CREATE INDEX idx_sector_closure_ancestor ON sector_closure (ancestor_id);
CREATE INDEX idx_sector_closure_descendant ON sector_closure (descendant_id);
