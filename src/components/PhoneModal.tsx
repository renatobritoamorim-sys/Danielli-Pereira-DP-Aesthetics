import React from 'react';
import { Phone, X } from 'lucide-react';

interface PhoneModalProps {
  isOpen: boolean;
  onClose: () => void;
  phoneNumber: string;
}

export const PhoneModal: React.FC<PhoneModalProps> = ({ isOpen, onClose, phoneNumber }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-xl relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <X size={24} />
        </button>
        <h3 className="text-xl font-serif mb-6 text-center">Entre em contato</h3>
        <a 
          href={`tel:${phoneNumber.replace(/\D/g, '')}`}
          className="flex items-center justify-center gap-3 bg-[#e7b6a8] text-white py-4 px-6 rounded-xl shadow-md hover:bg-[#d6a597] transition-colors font-medium text-lg"
        >
          <Phone size={24} />
          {phoneNumber}
        </a>
      </div>
    </div>
  );
};
