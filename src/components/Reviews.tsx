import { useEffect, useState } from 'react';
import { supabase, type Review } from '../lib/supabase';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReviews();
  }, []);

  async function fetchReviews() {
    try {
      const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setReviews(data || []);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    } finally {
      setLoading(false);
    }
  }

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  if (loading || reviews.length === 0) {
    return null;
  }

  const currentReview = reviews[currentIndex];

  return (
    <section id="reviews" className="py-16 md:py-24 lg:py-32 px-6 lg:px-8 bg-zinc-900 text-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8 md:mb-12 lg:mb-16">
          <h2 className="text-6xl md:text-7xl font-light tracking-wider">
            REVIEWS
          </h2>
        </div>

        <div className="relative">
          <div className="text-center mb-12">
            <blockquote className="text-xl md:text-2xl font-light leading-relaxed italic mb-8 max-w-4xl mx-auto">
              "{currentReview.content}"
            </blockquote>

            <p className="text-sm tracking-widest text-gray-400">
              — {currentReview.client_name}
            </p>
          </div>

          <div className="flex justify-center gap-6 mt-12">
            <button
              onClick={prevReview}
              className="p-3 hover:text-gray-300 transition-colors"
              aria-label="Previous review"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextReview}
              className="p-3 hover:text-gray-300 transition-colors"
              aria-label="Next review"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
