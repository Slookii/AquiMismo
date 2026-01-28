import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Phone, Linkedin, ExternalLink } from 'lucide-react';

interface ContactModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    >
                        {/* Modal Content */}
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
                        >
                            {/* Header */}
                            <div className="bg-[#D32F2F] p-6 text-white relative">
                                <button
                                    onClick={onClose}
                                    className="absolute top-4 right-4 p-1 rounded-full hover:bg-white/20 transition-colors"
                                >
                                    <X className="w-6 h-6" />
                                </button>
                                <h3 className="text-2xl font-bold mb-1">Contáctanos</h3>
                                <p className="text-red-100 text-sm">Estamos aquí para ayudarte. Ponte en contacto con el desarrollador.</p>
                            </div>

                            {/* Body */}
                            <div className="p-6 space-y-4">
                                {/* Email */}
                                <a href="mailto:romerobrandon477@gmail.com" className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-all group">
                                    <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-[#D32F2F] group-hover:scale-110 transition-transform">
                                        <Mail className="w-6 h-6" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm text-gray-500 font-medium">Correo Electrónico</p>
                                        <p className="text-gray-900 font-bold break-all">romerobrandon477@gmail.com</p>
                                    </div>
                                    <ExternalLink className="w-4 h-4 text-gray-400" />
                                </a>

                                {/* Phone */}
                                <a href="tel:+5493804808109" className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-all group">
                                    <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-[#D32F2F] group-hover:scale-110 transition-transform">
                                        <Phone className="w-6 h-6" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm text-gray-500 font-medium">Teléfono / WhatsApp</p>
                                        <p className="text-gray-900 font-bold">3804808109</p>
                                    </div>
                                    <ExternalLink className="w-4 h-4 text-gray-400" />
                                </a>

                                {/* LinkedIn */}
                                <a href="https://www.linkedin.com/in/brandon-romero-40482036b/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-all group">
                                    <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-[#D32F2F] group-hover:scale-110 transition-transform">
                                        <Linkedin className="w-6 h-6" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm text-gray-500 font-medium">LinkedIn</p>
                                        <p className="text-gray-900 font-bold">Ver Perfil Profesional</p>
                                    </div>
                                    <ExternalLink className="w-4 h-4 text-gray-400" />
                                </a>
                            </div>

                            {/* Footer */}
                            <div className="p-4 bg-gray-50 border-t border-gray-100 text-center">
                                <p className="text-xs text-gray-500">Desarrollado por Brandon Romero</p>
                            </div>
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default ContactModal;
