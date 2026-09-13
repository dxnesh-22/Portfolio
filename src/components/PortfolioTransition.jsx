import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useReducedMotion, AnimatePresence, motion } from 'framer-motion';
import PortfolioSelector from './PortfolioSelector';

export default function PortfolioTransition() {
  const [selectedId, setSelectedId] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  const handleSelectPortfolio = (id) => {
    const targetPath = id === 'professional' ? '/professional' : '/freestyle';

    // If reduced motion is requested, navigate immediately without animation
    if (shouldReduceMotion) {
      navigate(targetPath);
      return;
    }

    setSelectedId(id);
    setIsTransitioning(true);

    // 450ms duration (within 400–600ms spec)
    setTimeout(() => {
      navigate(targetPath);
    }, 450);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#020611]">
      {/* Background Theme Morphing Overlay */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: 'easeInOut' }}
            className={`fixed inset-0 z-20 pointer-events-none ${
              selectedId === 'professional'
                ? 'bg-gradient-to-b from-[#020812] via-[#041026] to-[#020812]'
                : 'bg-gradient-to-b from-[#03050d] via-[#020d24] to-[#03050d]'
            }`}
          >
            {/* Ambient Lighting expansion towards selected portfolio tone */}
            <div
              className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full blur-[170px] ${
                selectedId === 'professional'
                  ? 'bg-[#008CFF]/30'
                  : 'bg-cyan-400/25'
              }`}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <PortfolioSelector
        onSelectPortfolio={handleSelectPortfolio}
        selectedId={selectedId}
        isTransitioning={isTransitioning}
      />
    </div>
  );
}
