import React from "react";
import Button from './Button';

const Hero: React.FC = () => (
    <section className="bg-gradient-to-br from-gray-900 via-gray-950 to-gray-800 py-20 h-screen place-content-center max-h-[800px]">
        <div className="max-w-4xl mx-auto px-4 text-center mt-[64px]">
            <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
                ¡Bienvenido a <span className="text-blue-500">Ding</span>!
            </h2>
            <p className="text-lg md:text-2xl text-gray-300 mb-8">
                Somos expertos en <span className="font-semibold text-blue-400">Marketing de Redes</span> y <span className="font-semibold text-blue-400">Desarrollo de Software</span>.<br />
                Impulsamos tu negocio con soluciones digitales innovadoras y personalizadas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button label="Ver Servicios" variant="primary" size="xl" />
                <Button label="Contáctanos" variant="primary-outline" size="xl" />
            </div>
        </div>
    </section>
);

export default Hero;
