/*
  # Add Extended Fields to Properties Table

  1. Changes
    - Add `gallery_images` (jsonb) - Array of image URLs for the gallery
    - Add `bedrooms` (integer) - Number of bedrooms
    - Add `bathrooms` (integer) - Number of bathrooms
    - Add `garage_spaces` (integer) - Number of garage/parking spaces
    - Add `area_sqm` (integer) - Property area in square meters
    - Add `extended_description` (text) - Detailed property description
    - Add `latitude` (numeric) - Location latitude for map
    - Add `longitude` (numeric) - Location longitude for map
    
  2. Notes
    - These fields provide comprehensive property information
    - Gallery images stored as JSON array for flexibility
    - Geographic coordinates enable map integration
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'properties' AND column_name = 'gallery_images'
  ) THEN
    ALTER TABLE properties ADD COLUMN gallery_images jsonb DEFAULT '[]'::jsonb;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'properties' AND column_name = 'bedrooms'
  ) THEN
    ALTER TABLE properties ADD COLUMN bedrooms integer;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'properties' AND column_name = 'bathrooms'
  ) THEN
    ALTER TABLE properties ADD COLUMN bathrooms integer;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'properties' AND column_name = 'garage_spaces'
  ) THEN
    ALTER TABLE properties ADD COLUMN garage_spaces integer;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'properties' AND column_name = 'area_sqm'
  ) THEN
    ALTER TABLE properties ADD COLUMN area_sqm integer;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'properties' AND column_name = 'extended_description'
  ) THEN
    ALTER TABLE properties ADD COLUMN extended_description text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'properties' AND column_name = 'latitude'
  ) THEN
    ALTER TABLE properties ADD COLUMN latitude numeric(10, 8);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'properties' AND column_name = 'longitude'
  ) THEN
    ALTER TABLE properties ADD COLUMN longitude numeric(11, 8);
  END IF;
END $$;
