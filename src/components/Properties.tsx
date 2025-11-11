import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase, type Property } from '../lib/supabase';
import { MapPin } from 'lucide-react';

export default function Properties() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProperties();
  }, []);

  async function fetchProperties() {
    try {
      const { data, error } = await supabase
        .from('properties')
        .select('*')
        .order('featured', { ascending: false })
        .order('created_at', { ascending: false });

      if (error) throw error;
      setProperties(data || []);
    } catch (error) {
      console.error('Error fetching properties:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <section id="properties" className="py-16 md:py-24 lg:py-32 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-6xl md:text-7xl font-light tracking-wider mb-12 md:mb-16 lg:mb-20">
            PROPERTIES
          </h2>
          <div className="text-center text-gray-500">Loading properties...</div>
        </div>
      </section>
    );
  }

  const featuredProperties = properties.slice(0, 3);

  return (
    <section id="properties" className="py-16 md:py-24 lg:py-32 px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-6xl md:text-7xl font-light tracking-wider mb-12 md:mb-16 lg:mb-20">
          PROPERTIES
        </h2>

        <div className="space-y-8">
          {featuredProperties.map((property) => (
            <div
              key={property.id}
              onClick={() => navigate(`/property/${property.id}`)}
              className="relative h-96 lg:h-[28rem] overflow-hidden cursor-pointer group"
            >
              <img
                src={property.image_url}
                alt={property.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

              <div className="absolute inset-0 flex flex-col justify-end p-8 lg:p-12 text-white">
                <div className="max-w-2xl">
                  <h3 className="text-3xl lg:text-5xl font-light tracking-wide mb-4 group-hover:translate-y-1 transition-transform duration-300">
                    {property.title}
                  </h3>

                  <div className="flex items-center gap-4 text-sm lg:text-base mb-6 opacity-90 group-hover:opacity-100 transition-opacity">
                    <div className="flex items-center gap-2">
                      <MapPin size={18} />
                      <span>{property.location}</span>
                    </div>
                    <span>•</span>
                    <span>{property.type}</span>
                    <span>•</span>
                    <span className="font-semibold text-lg">{property.price}</span>
                  </div>

                  <p className="text-sm lg:text-base leading-relaxed opacity-90 line-clamp-2">
                    {property.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
