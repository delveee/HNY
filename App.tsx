import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AppStage } from './types';
import BackgroundParticles from './components/BackgroundParticles';
import MusicPlayer from './components/MusicPlayer';
import StageLanding from './components/StageLanding';
import StageMessage from './components/StageMessage';
import StageCountdown from './components/StageCountdown';
import StageReveal from './components/StageReveal';
import StagePersonal from './components/StagePersonal';
import StageFinal from './components/StageFinal';

const App: React.FC = () => {
  const [stage, setStage] = useState<AppStage>(AppStage.LANDING);
  const [isPlaying, setIsPlaying] = useState(false);

  // Simple state machine transition
  const handleNext = () => {
    switch (stage) {
      case AppStage.LANDING:
        setStage(AppStage.MESSAGE);
        // Auto-start music on first interaction if not already playing
        if (!isPlaying) setIsPlaying(true);
        break;
      case AppStage.MESSAGE:
        setStage(AppStage.COUNTDOWN);
        break;
      case AppStage.COUNTDOWN:
        setStage(AppStage.REVEAL);
        break;
      case AppStage.REVEAL:
        setStage(AppStage.PERSONAL);
        break;
      case AppStage.PERSONAL:
        setStage(AppStage.FINAL);
        break;
      case AppStage.FINAL:
        // End of flow
        break;
    }
  };

  const renderStage = () => {
    switch (stage) {
      case AppStage.LANDING:
        return <StageLanding key="landing" onNext={handleNext} />;
      case AppStage.MESSAGE:
        return <StageMessage key="message" onNext={handleNext} />;
      case AppStage.COUNTDOWN:
        return <StageCountdown key="countdown" onNext={handleNext} />;
      case AppStage.REVEAL:
        return <StageReveal key="reveal" onNext={handleNext} />;
      case AppStage.PERSONAL:
        return <StagePersonal key="personal" onNext={handleNext} />;
      case AppStage.FINAL:
        return <StageFinal key="final" />;
      default:
        return null;
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden text-white bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900">
      
      {/* Dynamic Background */}
      <BackgroundParticles />
      
      {/* Music Control */}
      <MusicPlayer isPlaying={isPlaying} togglePlay={() => setIsPlaying(!isPlaying)} />

      {/* Main Content Area */}
      <main className="absolute inset-0 flex items-center justify-center z-10 px-4 sm:px-8">
        <AnimatePresence mode="wait">
          {renderStage()}
        </AnimatePresence>
      </main>

      {/* Overlay Gradient for cinematics */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/40 via-transparent to-black/20 z-20" />
    </div>
  );
};

export default App;