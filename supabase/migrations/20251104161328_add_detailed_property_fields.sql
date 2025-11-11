/*
  # Add Detailed Property Fields

  1. Changes to properties table
    - Add `num_floors` (integer) - Number of floors
    - Add `construction_year` (integer) - Year of construction
    - Add `construction_material` (text) - Construction material type
    - Add `windows_type` (text) - Type of windows
    - Add `heating_type` (text) - Heating system type
    - Add `energy_certificate` (text) - Energy certificate rating
    - Add `security_features` (jsonb) - Array of security features
    - Add `land_area_sqm` (integer) - Land/terrain area in square meters
    - Add `surroundings` (jsonb) - Array of surrounding features (forest, mountains, sea)
    - Add `vegetation_types` (jsonb) - Array of vegetation types
    - Add `access_type` (text) - Type of access (paved, etc.)
    - Add `property_typology` (text) - Property typology (T4, etc.)
    - Add `property_status` (text) - Property status (ready to move, under construction)
    - Add `new_construction` (boolean) - Whether it's new construction
    - Add `available_from` (text) - Availability date
    - Add `advertiser_type` (text) - Type of advertiser
    - Add `additional_expenses` (text) - Additional expenses information
    - Add `heating_system` (text) - Heating system details
    - Add `additional_features` (jsonb) - Array of additional features (garage, AC, pool, garden, accessibility)
    
  2. Notes
    - Using jsonb for arrays to store multiple values flexibly
    - Text fields for flexibility in data entry
    - These fields enable comprehensive property information display
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'properties' AND column_name = 'num_floors'
  ) THEN
    ALTER TABLE properties ADD COLUMN num_floors integer;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'properties' AND column_name = 'construction_year'
  ) THEN
    ALTER TABLE properties ADD COLUMN construction_year integer;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'properties' AND column_name = 'construction_material'
  ) THEN
    ALTER TABLE properties ADD COLUMN construction_material text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'properties' AND column_name = 'windows_type'
  ) THEN
    ALTER TABLE properties ADD COLUMN windows_type text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'properties' AND column_name = 'heating_type'
  ) THEN
    ALTER TABLE properties ADD COLUMN heating_type text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'properties' AND column_name = 'energy_certificate'
  ) THEN
    ALTER TABLE properties ADD COLUMN energy_certificate text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'properties' AND column_name = 'security_features'
  ) THEN
    ALTER TABLE properties ADD COLUMN security_features jsonb DEFAULT '[]'::jsonb;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'properties' AND column_name = 'land_area_sqm'
  ) THEN
    ALTER TABLE properties ADD COLUMN land_area_sqm integer;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'properties' AND column_name = 'surroundings'
  ) THEN
    ALTER TABLE properties ADD COLUMN surroundings jsonb DEFAULT '[]'::jsonb;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'properties' AND column_name = 'vegetation_types'
  ) THEN
    ALTER TABLE properties ADD COLUMN vegetation_types jsonb DEFAULT '[]'::jsonb;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'properties' AND column_name = 'access_type'
  ) THEN
    ALTER TABLE properties ADD COLUMN access_type text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'properties' AND column_name = 'property_typology'
  ) THEN
    ALTER TABLE properties ADD COLUMN property_typology text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'properties' AND column_name = 'property_status'
  ) THEN
    ALTER TABLE properties ADD COLUMN property_status text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'properties' AND column_name = 'new_construction'
  ) THEN
    ALTER TABLE properties ADD COLUMN new_construction boolean;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'properties' AND column_name = 'available_from'
  ) THEN
    ALTER TABLE properties ADD COLUMN available_from text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'properties' AND column_name = 'advertiser_type'
  ) THEN
    ALTER TABLE properties ADD COLUMN advertiser_type text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'properties' AND column_name = 'additional_expenses'
  ) THEN
    ALTER TABLE properties ADD COLUMN additional_expenses text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'properties' AND column_name = 'heating_system'
  ) THEN
    ALTER TABLE properties ADD COLUMN heating_system text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'properties' AND column_name = 'additional_features'
  ) THEN
    ALTER TABLE properties ADD COLUMN additional_features jsonb DEFAULT '[]'::jsonb;
  END IF;
END $$;
