ALTER TABLE profiles
ADD COLUMN weight_kg NUMERIC(5, 2)
CHECK (weight_kg > 0);