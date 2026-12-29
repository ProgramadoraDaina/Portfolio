export default function AboutPage() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-20">

      <h2 className="text-5xl font-bold text-pink-500 mb-12 text-center">
        Sobre mí ✨
      </h2>

      <div className="space-y-16">

        <div>
          <span className="text-4xl">🌷</span>

          <h3 className="text-2xl font-semibold mt-4 mb-4">
            Hola, soy Daina
          </h3>

          <p className="text-lg leading-8 text-gray-700">
            Soy estudiante de Programación en la UTN FRGP y una apasionada de la
            tecnología. Me encanta aprender cosas nuevas y desafiarme con proyectos
            que me permitan crecer tanto técnica como creativamente.
          </p>
        </div>

        <div>
          <span className="text-4xl">🎓</span>

          <h3 className="text-2xl font-semibold mt-4 mb-4">
            Mi camino
          </h3>

          <p className="text-lg leading-8 text-gray-700">
            Actualmente curso la Tecnicatura Universitaria en Programación y sigo
            formándome en desarrollo Full Stack e Inteligencia Artificial.
            Disfruto aprender constantemente y transformar conocimientos en
            proyectos reales.
          </p>
        </div>

        <div>
          <span className="text-4xl">💻</span>

          <h3 className="text-2xl font-semibold mt-4 mb-4">
            Lo que hago
          </h3>

          <p className="text-lg leading-8 text-gray-700">
            Trabajo con tecnologías como React, Next.js, TypeScript, Node.js,
            Java, Python y C++. Me interesa especialmente crear aplicaciones web
            modernas que combinen funcionalidad, diseño y una buena experiencia
            para los usuarios.
          </p>
        </div>

        <div>
          <span className="text-4xl">💖</span>

          <h3 className="text-2xl font-semibold mt-4 mb-4">
            Lo que me inspira
          </h3>

          <p className="text-lg leading-8 text-gray-700">
            Me gusta resolver problemas, convertir ideas en proyectos y ver cómo
            una simple línea de código puede transformarse en algo útil para otras
            personas. Mi objetivo es seguir creciendo como desarrolladora y aportar
            valor a través de la tecnología.
          </p>
        </div>

      </div>

    </section>
  );
}