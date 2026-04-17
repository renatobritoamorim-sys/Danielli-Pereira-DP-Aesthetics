import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface AccordionItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

export const AccordionItem: React.FC<AccordionItemProps> = ({ question, answer, isOpen, onClick }) => {
  const parts = question.split(':');
  const title = parts[0];
  const rest = parts.slice(1).join(':');

  return (
    <div className="border-b border-gray-200 last:border-none">
      <button
        className="w-full py-4 px-2 flex justify-between items-center text-left focus:outline-none group"
        onClick={onClick}
      >
        <span className={`font-serif font-medium text-lg transition-all duration-300 ${
          isOpen 
            ? 'text-[#C6A96B]' 
            : 'text-gray-900'
        }`}>
          <span className="font-bold">{title}</span>{rest ? ':' + rest : ''}
        </span>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-[#C6A96B]" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-500" />
        )}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pb-4 px-2 text-gray-600 whitespace-pre-line leading-relaxed">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
