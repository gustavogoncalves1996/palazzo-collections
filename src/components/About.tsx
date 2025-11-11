export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 lg:py-32 px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-6xl md:text-7xl font-light tracking-wider mb-8">
              ABOUT
            </h2>
          </div>

          <div className="space-y-8">
            <div>
              <p className="text-lg leading-relaxed text-gray-800">
                At the forefront of the luxury real estate market, we specialize in connecting
                discerning clients with the world's most exclusive and extraordinary properties.
                Each residence is a masterpiece, meticulously selected for its architectural
                brilliance, prime location, and unparalleled lifestyle.
              </p>
            </div>

            <div>
              <p className="text-lg leading-relaxed text-gray-800">
                Beyond real estate, we offer experiences — places where comfort, privacy, and
                excellence coexist in perfect harmony. Our commitment is to transform every
                transaction into a moment of distinction, defined by trust, discretion, and a
                truly personalized approach.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
