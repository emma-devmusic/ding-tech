import React from "react";
import Button from './Button';

const Navbar: React.FC = () => (
    <header>
        <nav className="bg-gray-950/60 shadow-lg border-b border-gray-900/60 fixed w-full z-10 top-0">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center">
                        <div className="flex-shrink-0">
                            <h1 className="text-xl font-bold text-blue-500">Ding</h1>
                        </div>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            <a href="#" className="text-gray-300 hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium transition duration-300">
                                Inicio
                            </a>
                            <a href="#" className="text-gray-300 hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium transition duration-300">
                                Servicios
                            </a>
                            <a href="#" className="text-gray-300 hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium transition duration-300">
                                Acerca de
                            </a>
                            <a href="#" className="text-gray-300 hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium transition duration-300">
                                Contacto
                            </a>
                        </div>
                    </div>
                    <div className="hidden md:block">
                        <Button label="Comenzar" variant="primary" />
                    </div>
                    <div className="md:hidden">
                        <button className="text-gray-300 hover:text-blue-400 focus:outline-none focus:text-blue-400">
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    </header>
);

export default Navbar;
