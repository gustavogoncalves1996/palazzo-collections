import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase, type Property } from '../lib/supabase';
import { MapPin, X, ChevronLeft, ChevronRight } from 'lucide-react';
import Header from './Header';

export default function PropertyDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    fetchProperty();
  }, [id]);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!property) return;

    const galleryImages = property.gallery_images && property.gallery_images.length > 0
      ? property.gallery_images
      : [property.image_url];

    const interval = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % Math.min(galleryImages.length, 5));
    }, 5000);

    return () => clearInterval(interval);
  }, [property]);

  async function fetchProperty() {
    try {
      if (!id) return;
      const { data, error } = await supabase
        .from('properties')
        .select('*')
        .eq('id', id)
        .maybeSingle();

      if (error) throw error;
      if (data) {
        setProperty(data);
      }
    } catch (error) {
      console.error('Error fetching property:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-gray-500">Loading property details...</div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white">
        <div className="text-gray-500 mb-6">Property not found</div>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-3 bg-gray-900 text-white hover:bg-gray-700 transition-colors"
        >
          Back to home
        </button>
      </div>
    );
  }

  const galleryImages = property.gallery_images && property.gallery_images.length > 0
    ? property.gallery_images
    : [property.image_url];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  const hasBuildingInfo = property.num_floors || property.construction_year || property.construction_material ||
    property.windows_type || property.heating_type || property.energy_certificate ||
    (property.security_features && property.security_features.length > 0);
  const hasLandInfo = property.land_area_sqm || (property.surroundings && property.surroundings.length > 0) ||
    (property.vegetation_types && property.vegetation_types.length > 0) || property.access_type;

  const accordionItems = [
    {
      title: 'Casa para comprar',
      content: (
        <div className="space-y-6 md:space-y-8">
          <p className="text-sm md:text-base text-gray-700 leading-relaxed font-light">
            {property.description || 'Uma propriedade única que combina design, conforto e funcionalidade em cada detalhe.'}
          </p>
          <ul className="space-y-2 md:space-y-3">
            {property.property_typology && (
              <li className="text-sm md:text-base text-gray-700 font-light">• Tipologia: {property.property_typology}</li>
            )}
            {property.type && (
              <li className="text-sm md:text-base text-gray-700 font-light">• Tipo de imóvel: {property.type}</li>
            )}
            {property.property_status && (
              <li className="text-sm md:text-base text-gray-700 font-light">• Fase de acabamento: {property.property_status}</li>
            )}
            {property.new_construction !== undefined && (
              <li className="text-sm md:text-base text-gray-700 font-light">• Nova construção: {property.new_construction ? 'Sim' : 'Não'}</li>
            )}
            {property.additional_features && property.additional_features.slice(0, 4).map((feature, idx) => (
              <li key={idx} className="text-sm md:text-base text-gray-700 font-light">• {feature}</li>
            ))}
          </ul>
        </div>
      ),
    },
    ...(hasBuildingInfo ? [{
      title: 'Informações do edifício',
      content: (
        <div className="space-y-6 md:space-y-8">
          <p className="text-sm md:text-base text-gray-700 leading-relaxed font-light">
            Construção de alta qualidade com atenção aos detalhes técnicos e acabamentos superiores.
          </p>
          <ul className="space-y-2 md:space-y-3">
            {property.construction_year && (
              <li className="text-sm md:text-base text-gray-700 font-light">• Ano de construção: {property.construction_year}</li>
            )}
            {property.construction_material && (
              <li className="text-sm md:text-base text-gray-700 font-light">• Material de construção: {property.construction_material}</li>
            )}
            {property.windows_type && (
              <li className="text-sm md:text-base text-gray-700 font-light">• Janelas: {property.windows_type}</li>
            )}
            {property.energy_certificate && (
              <li className="text-sm md:text-base text-gray-700 font-light">• Certificado energético: {property.energy_certificate}</li>
            )}
            {property.security_features && property.security_features.slice(0, 4).map((feature, idx) => (
              <li key={idx} className="text-sm md:text-base text-gray-700 font-light">• {feature}</li>
            ))}
          </ul>
        </div>
      ),
    }] : []),
    ...(hasLandInfo ? [{
      title: 'Terreno e arredores',
      content: (
        <div className="space-y-6 md:space-y-8">
          <p className="text-sm md:text-base text-gray-700 leading-relaxed font-light">
            Localização privilegiada com espaços bem organizados e acesso facilitado a todas as comodidades.
          </p>
          <ul className="space-y-2 md:space-y-3">
            {property.land_area_sqm && (
              <li className="text-sm md:text-base text-gray-700 font-light">• Área do terreno: {property.land_area_sqm}m²</li>
            )}
            {property.access_type && (
              <li className="text-sm md:text-base text-gray-700 font-light">• Acesso: {property.access_type}</li>
            )}
            {property.surroundings && property.surroundings.slice(0, 4).map((item, idx) => (
              <li key={idx} className="text-sm md:text-base text-gray-700 font-light">• {item}</li>
            ))}
            {property.vegetation_types && property.vegetation_types.slice(0, 2).map((item, idx) => (
              <li key={idx} className="text-sm md:text-base text-gray-700 font-light">• Vedações: {item}</li>
            ))}
          </ul>
        </div>
      ),
    }] : []),
  ];

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />

      <div className="relative h-[60vh] md:h-screen bg-white pt-20 md:pt-0">
        <div className="hidden md:block absolute inset-0 flex items-center justify-center overflow-hidden">
          {galleryImages.slice(0, 5).map((img, idx) => {
            const getPositionStyles = () => {
              switch(idx) {
                case 0:
                  return 'absolute left-[8%] top-[15%] w-[28%] h-[35%] z-10';
                case 1:
                  return 'absolute right-[8%] top-[8%] w-[32%] h-[40%] z-30';
                case 2:
                  return 'absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[42%] h-[55%] z-20';
                case 3:
                  return 'absolute left-[5%] bottom-[8%] w-[30%] h-[38%] z-30';
                case 4:
                  return 'absolute right-[10%] bottom-[18%] w-[28%] h-[32%] z-10';
                default:
                  return '';
              }
            };

            const scrollProgress = Math.min(scrollY / 400, 1);

            const getScrollTransform = () => {
              const transforms = {
                0: { x: -100 * scrollProgress, y: -80 * scrollProgress },
                1: { x: 100 * scrollProgress, y: -80 * scrollProgress },
                2: { x: '-50%', y: '-50%' },
                3: { x: -100 * scrollProgress, y: 80 * scrollProgress },
                4: { x: 100 * scrollProgress, y: 80 * scrollProgress },
              };

              const transform = transforms[idx as keyof typeof transforms] || { x: 0, y: 0 };
              const opacity = 1 - scrollProgress;

              return {
                transform: `translate(${transform.x}px, ${transform.y}px)`,
                opacity: opacity,
              };
            };

            return (
              <div
                key={idx}
                className={`${getPositionStyles()} overflow-hidden cursor-pointer group shadow-2xl transition-all duration-200`}
                style={getScrollTransform()}
                onClick={() => { setCurrentImageIndex(idx); setGalleryOpen(true); }}
              >
                <img
                  src={img}
                  alt={`${property.title} ${idx + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
              </div>
            );
          })}
        </div>

        <div className="md:hidden absolute inset-0 flex items-center justify-center">
          <div className="relative w-full h-full">
            {galleryImages.slice(0, 5).map((img, idx) => (
              <div
                key={idx}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  idx === carouselIndex ? 'opacity-100' : 'opacity-0'
                }`}
                onClick={() => { setCurrentImageIndex(idx); setGalleryOpen(true); }}
              >
                <img
                  src={img}
                  alt={`${property.title} ${idx + 1}`}
                  className="w-full h-full object-cover cursor-pointer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
            ))}

            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
              {galleryImages.slice(0, 5).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCarouselIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    idx === carouselIndex ? 'bg-white w-8' : 'bg-white/50'
                  }`}
                  aria-label={`Go to image ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {galleryOpen && (
        <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
          <button
            onClick={() => setGalleryOpen(false)}
            className="absolute top-4 right-4 md:top-6 md:right-6 p-2 md:p-3 bg-white/10 hover:bg-white/20 transition-colors text-white"
            aria-label="Close gallery"
          >
            <X size={20} className="md:w-6 md:h-6" />
          </button>

          {galleryImages.length > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); prevImage(); }}
                className="absolute left-4 md:left-6 p-2 md:p-3 bg-white/10 hover:bg-white/20 transition-colors text-white"
                aria-label="Previous image"
              >
                <ChevronLeft size={24} className="md:w-8 md:h-8" />
              </button>

              <button
                onClick={(e) => { e.stopPropagation(); nextImage(); }}
                className="absolute right-4 md:right-6 p-2 md:p-3 bg-white/10 hover:bg-white/20 transition-colors text-white"
                aria-label="Next image"
              >
                <ChevronRight size={24} className="md:w-8 md:h-8" />
              </button>
            </>
          )}

          <img
            src={galleryImages[currentImageIndex]}
            alt={`${property.title} - Image ${currentImageIndex + 1}`}
            className="max-h-[90vh] max-w-[90vw] object-contain"
          />

          <div className="absolute bottom-4 md:bottom-6 left-1/2 transform -translate-x-1/2 text-white text-xs md:text-sm">
            {currentImageIndex + 1} / {galleryImages.length}
          </div>
        </div>
      )}

      <div className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 lg:px-12 py-8 md:py-16 lg:py-24">
          <div className="mb-12 md:mb-16">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-900 mb-4 md:mb-6 tracking-tight text-center">
              {property.title}
            </h1>
            <div className="flex items-center justify-center gap-2 text-gray-600 mb-4 md:mb-6">
              <MapPin size={16} className="text-gray-400 md:w-[18px] md:h-[18px]" />
              <span className="text-base md:text-lg font-light">{property.location}</span>
            </div>
            <div className="text-2xl md:text-3xl lg:text-4xl font-light text-gray-900 mb-6 md:mb-8 text-center">
              {property.price}
            </div>

            {property.area_sqm && property.bedrooms && property.bathrooms && (
              <div className="mt-6 md:mt-8 pt-6 md:pt-8">
                <div className="grid grid-cols-3 gap-4 md:gap-8 lg:gap-12">
                  <div className="flex flex-col items-center justify-center">
                    <div className="text-xl md:text-2xl lg:text-3xl font-light text-gray-900 mb-1 md:mb-2">
                      {property.area_sqm}m²
                    </div>
                    <div className="text-[10px] md:text-xs text-gray-500 uppercase tracking-wider text-center">
                      Área Total
                    </div>
                  </div>
                  <div className="flex flex-col items-center justify-center border-x border-gray-200">
                    <div className="text-xl md:text-2xl lg:text-3xl font-light text-gray-900 mb-1 md:mb-2">
                      {property.bedrooms}
                    </div>
                    <div className="text-[10px] md:text-xs text-gray-500 uppercase tracking-wider text-center">
                      Quartos
                    </div>
                  </div>
                  <div className="flex flex-col items-center justify-center">
                    <div className="text-xl md:text-2xl lg:text-3xl font-light text-gray-900 mb-1 md:mb-2">
                      {property.bathrooms}
                    </div>
                    <div className="text-[10px] md:text-xs text-gray-500 uppercase tracking-wider text-center">
                      Casas de Banho
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-16 md:space-y-24 lg:space-y-32 md:pt-12 lg:pt-16">
            {accordionItems.map((item, index) => {
              const imageIndex = index % galleryImages.length;
              const isEven = index % 2 === 0;

              return (
                <div key={index} className={`${index > 0 ? 'pt-12 md:pt-16 lg:pt-20 border-t border-gray-200' : ''}`}>
                  <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-start ${isEven ? '' : 'lg:flex-row-reverse'}`}>
                    <div className={`${isEven ? 'lg:pr-12' : 'lg:pl-12 lg:order-2'}`}>
                      <div className="flex items-start gap-4 md:gap-6 mb-6 md:mb-8">
                        <span className="text-xs md:text-sm text-gray-400 font-light mt-1">0{index + 1}</span>
                        <h2 className="text-2xl md:text-3xl font-light text-gray-900">{item.title}</h2>
                      </div>

                      <div className={`${isEven ? 'lg:pr-12' : ''}`}>
                        {item.content}
                      </div>
                    </div>

                    <div className={`${isEven ? '' : 'lg:order-1'}`}>
                      <div
                        className="aspect-[4/3] overflow-hidden cursor-pointer group"
                        onClick={() => { setCurrentImageIndex(imageIndex); setGalleryOpen(true); }}
                      >
                        <img
                          src={galleryImages[imageIndex]}
                          alt={`${property.title} ${imageIndex + 1}`}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
