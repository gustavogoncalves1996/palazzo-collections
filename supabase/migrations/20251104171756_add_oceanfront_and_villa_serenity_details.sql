/*
  # Add detailed property information for Oceanfront Estate and Villa Serenity

  1. Updates
    - Populate all missing fields for Oceanfront Estate (Malibu)
      - Bedrooms, bathrooms, garage spaces, areas
      - Extended description with full property details
      - Location coordinates
      - Construction details and features
      - Security and additional amenities
    
    - Populate all missing fields for Villa Serenity (Monaco)
      - Bedrooms, bathrooms, garage spaces, areas
      - Extended description with full property details
      - Location coordinates
      - Construction details and features
      - Security and additional amenities

  2. Notes
    - Ensures both properties display complete information on detail screens
    - Adds luxury features appropriate for high-end properties
    - Includes realistic coordinates for Malibu and Monaco locations
*/

-- Update Oceanfront Estate with complete details
UPDATE properties
SET
  bedrooms = 6,
  bathrooms = 8,
  garage_spaces = 4,
  area_sqm = 950,
  land_area_sqm = 3200,
  num_floors = 3,
  construction_year = 2022,
  construction_material = 'Concrete and Steel Frame',
  windows_type = 'Floor-to-ceiling Triple Glazed',
  heating_type = 'Underfloor Heating',
  heating_system = 'Geothermal Heat Pump',
  energy_certificate = 'A+',
  access_type = 'Private Gated Entry',
  property_typology = 'Contemporary Beachfront Estate',
  property_status = 'Excellent',
  new_construction = false,
  available_from = '2025-12-01',
  advertiser_type = 'Exclusive Agency',
  additional_expenses = 'Property tax: €85,000/year, HOA: €12,000/year',
  latitude = 34.0259,
  longitude = -118.7798,
  extended_description = 'This exceptional oceanfront estate represents the pinnacle of California coastal living. Designed by award-winning architects, the property features seamless indoor-outdoor living spaces with floor-to-ceiling glass walls that capture breathtaking Pacific Ocean views. The main residence spans three levels, each carefully designed to maximize natural light and ocean vistas.

The ground floor features an expansive great room with 20-foot ceilings, a gourmet chef''s kitchen with top-of-the-line Miele and Sub-Zero appliances, and direct access to the infinity-edge pool and private beach. The middle level houses four generous guest suites, each with ensuite bathrooms and private terraces. The entire top floor is dedicated to the master suite, featuring a spa-like bathroom, dual walk-in closets, private office, and expansive ocean-view terrace.

The property includes state-of-the-art smart home technology, a private home theater, wine cellar, fitness center, and separate guest house. The beautifully landscaped grounds include multiple entertaining areas, an outdoor kitchen, and 100 feet of prime beach frontage with a private staircase leading directly to the sand.',
  security_features = '["24/7 Security System", "CCTV Surveillance", "Biometric Access", "Smart Locks", "Perimeter Sensors", "Security Gate"]'::jsonb,
  surroundings = '["Private Beach Access", "Ocean Views", "Mountain Views", "Coastal Hiking Trails", "Yacht Club Nearby"]'::jsonb,
  vegetation_types = '["Tropical Landscaping", "Palm Trees", "Native Coastal Plants", "Manicured Lawns"]'::jsonb,
  additional_features = '["Infinity Pool", "Hot Tub", "Outdoor Kitchen", "Home Theater", "Wine Cellar", "Gym", "Guest House", "Smart Home System", "Solar Panels", "Beach Access", "Private Dock"]'::jsonb
WHERE title = 'Oceanfront Estate';

-- Update Villa Serenity with complete details
UPDATE properties
SET
  bedrooms = 7,
  bathrooms = 9,
  garage_spaces = 6,
  area_sqm = 1200,
  land_area_sqm = 2800,
  num_floors = 3,
  construction_year = 2021,
  construction_material = 'Reinforced Concrete and Glass',
  windows_type = 'Floor-to-ceiling Soundproof Triple Glazed',
  heating_type = 'Underfloor and Radiant Wall Heating',
  heating_system = 'Central Heat Pump with Zoned Control',
  energy_certificate = 'A++',
  access_type = 'Private Gated Community with 24h Security',
  property_typology = 'Contemporary Luxury Villa',
  property_status = 'Pristine',
  new_construction = false,
  available_from = '2025-11-15',
  advertiser_type = 'Exclusive International Agency',
  additional_expenses = 'Service charges: €95,000/year, Property tax: €125,000/year',
  latitude = 43.7384,
  longitude = 7.4246,
  extended_description = 'Villa Serenity is a contemporary architectural masterpiece that redefines luxury living on the French Riviera. Perched on Monaco''s prestigious hillside, this exceptional property offers unobstructed panoramic views of the Mediterranean Sea across all three meticulously designed levels.

The main living level showcases an open-concept design with soaring 18-foot ceilings and floor-to-ceiling windows that flood the space with natural light. The state-of-the-art kitchen features Gaggenau appliances, a wine display wall, and a stunning island perfect for entertaining. The formal dining room seats 16 guests and opens onto a sprawling terrace with an infinity pool that appears to merge with the sea beyond.

The villa includes six luxurious bedroom suites plus a palatial master suite occupying the entire top floor. The master retreat features his-and-hers bathrooms with Italian marble, a private spa with sauna and steam room, dual walk-in closets, and a 360-degree terrace with jacuzzi. The lower level is dedicated to wellness and entertainment, featuring a professional gym, spa treatment room, indoor-outdoor bar, cigar lounge, home cinema, and temperature-controlled wine cellar storing 2,000 bottles.

Every detail has been carefully considered, from the integrated Crestron smart home system to the bespoke furniture designed specifically for the property. The terraced gardens feature Mediterranean landscaping, multiple entertaining areas, an outdoor kitchen, and a separate guest pavilion.',
  security_features = '["24/7 Concierge Security", "CCTV Network", "Biometric Access Control", "Panic Room", "Smart Security System", "Perimeter Detection", "Security Staff Quarters"]'::jsonb,
  surroundings = '["Mediterranean Sea Views", "Monaco Harbor Views", "Mountain Backdrop", "Exclusive Neighborhood", "Near Casino de Monte-Carlo", "Yacht Club Access"]'::jsonb,
  vegetation_types = '["Mediterranean Garden", "Olive Trees", "Lavender", "Cypress Trees", "Exotic Palms", "Bougainvillea"]'::jsonb,
  additional_features = '["Infinity Pool", "Indoor Pool", "Private Spa", "Sauna", "Steam Room", "Home Cinema", "Wine Cellar", "Professional Gym", "Guest Pavilion", "Rooftop Terrace", "Outdoor Kitchen", "Smart Home Automation", "Helipad Ready", "Car Elevator"]'::jsonb
WHERE title = 'Villa Serenity';
