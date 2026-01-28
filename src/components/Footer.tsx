import React from 'react';
import { Instagram, Twitter, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer className="relative py-12 px-4 md:px-8 border-t border-gray-100 bg-gray-50 text-gray-600">
            <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-6">

                <div className="text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                        <img src="/logo.jpg" alt="Logo" className="w-8 h-8 rounded-full" />
                        <span className="font-bold text-gray-900 text-lg">AquiMismo</span>
                    </div>
                    <p className="text-sm">© 2026 AquiMismo Inc. Todos los derechos reservados.</p>
                </div>

                <div className="flex gap-6">
                    <a href="#" className="p-2 rounded-full bg-white shadow-sm hover:text-primary hover:shadow-md transition-all"><Instagram className="w-5 h-5" /></a>
                    <a href="#" className="p-2 rounded-full bg-white shadow-sm hover:text-blue-400 hover:shadow-md transition-all"><Twitter className="w-5 h-5" /></a>
                    <a href="#" className="p-2 rounded-full bg-white shadow-sm hover:text-blue-600 hover:shadow-md transition-all"><Facebook className="w-5 h-5" /></a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
