/*
  # Create Properties and Reviews Tables

  1. New Tables
    - `properties`
      - `id` (uuid, primary key)
      - `title` (text)
      - `location` (text)
      - `type` (text) - e.g., "Residential", "Penthouse"
      - `price` (text)
      - `description` (text)
      - `image_url` (text)
      - `featured` (boolean)
      - `created_at` (timestamptz)
    
    - `reviews`
      - `id` (uuid, primary key)
      - `client_name` (text)
      - `content` (text)
      - `rating` (integer)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on both tables
    - Add policies for public read access (luxury properties are meant to be viewed)
*/

CREATE TABLE IF NOT EXISTS properties (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  location text NOT NULL,
  type text NOT NULL,
  price text NOT NULL,
  description text NOT NULL,
  image_url text NOT NULL,
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_name text NOT NULL,
  content text NOT NULL,
  rating integer DEFAULT 5,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Properties are publicly readable"
  ON properties
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Reviews are publicly readable"
  ON reviews
  FOR SELECT
  TO anon
  USING (true);