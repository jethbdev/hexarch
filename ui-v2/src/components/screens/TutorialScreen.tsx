import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  GraduationCap,
  CheckCircle2,
  Circle,
  Play,
  Award,
  Sparkles,
  Zap,
  Target,
  ChevronRight,
  Shield,
} from 'lucide-react';
import { DiagonalPanel } from '../common/DiagonalPanel';
import { HudButton } from '../common/HudButton';
import { DiamondEmblem } from '../common/DiamondEmblem';
import { SpeedLinesBackground } from '../common/SpeedLinesBackground';
import { soundEngine } from '../../tokens/theme';
import { TutorialMission } from '../../types';
import { TUTORIAL_MISSIONS_DATA } from '../../data/mockData';

export interface TutorialScreenProps {
  onStartSimulation?: (mission: TutorialMission) => void;
}

export const TutorialScreen: React.FC<TutorialScreenProps> = ({ onStartSimulation }) => {
  const [missions, setMissions] = useState<TutorialMission[]>(TUTORIAL_MISSIONS_DATA);
  const [activeMissionId, setActiveMissionId] = useState<string>(TUTORIAL_MISSIONS_DATA[0].id);

  const activeMission =
    missions.find((m) => m.id === activeMissionId) || missions[0];

  const handleStartMission = () => {
    soundEngine.playCta();
    if (onStartSimulation) onStartSimulation(activeMission);
  };

  return (
    <div className="relative w-full h-full min-h-[calc(100vh-140px)] flex flex-col select-none overflow-x-hidden p-3 sm:p-6">
      <SpeedLinesBackground intensity="light" withParticles={true} />

      {/* Screen Header */}
      <div className="relative z-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-5">
        <div>
          <div className="flex items-center gap-2">
            <DiamondEmblem size="sm" variant="cyan" />
            <h2 className="text-xl sm:text-2xl font-black font-display uppercase tracking-wider text-[#1A2332]">
              TACTICAL ACADEMY // COMBAT TRAINING LAB
            </h2>
          </div>
          <p className="text-xs font-tech font-bold text-slate-500 uppercase tracking-widest mt-0.5">
            STEP-BY-STEP SIMULATION MODULES, MECHANICS DRILLS & CERTIFICATIONS
          </p>
        </div>

        {/* Certification Level */}
        <div className="px-3.5 py-1.5 bg-[#131B27] text-white border border-[#2B3B52] clip-chamfer-sm flex items-center gap-2">
          <GraduationCap className="w-4 h-4 text-[#4DD9FF]" />
          <span className="text-xs font-display font-bold uppercase text-[#4DD9FF]">
            CERTIFICATION // LEVEL 2 PILOT
          </span>
        </div>
      </div>

      {/* Main Training Matrix */}
      <div className="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column: Mission Modules List */}
        <div className="lg:col-span-5 flex flex-col gap-2.5 max-h-[750px] overflow-y-auto pr-1 custom-scrollbar">
          <div className="flex items-center justify-between text-xs font-tech font-bold text-slate-500 uppercase px-1">
            <span>TRAINING MODULES ({missions.length})</span>
            <span>2/4 COMPLETED</span>
          </div>

          <div className="flex flex-col gap-2.5">
            {missions.map((mission) => {
              const isSelected = mission.id === activeMission.id;

              return (
                <motion.div
                  key={mission.id}
                  whileHover={{ scale: 1.015, x: 3 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveMissionId(mission.id);
                  }}
                  className={`
                    p-4 flex items-center justify-between cursor-pointer
                    clip-diagonal-tr border-2 transition-all duration-150
                    ${
                      isSelected
                        ? 'bg-[#131B27] text-white border-[#4DD9FF] shadow-[0_0_20px_rgba(77,217,255,0.35)]'
                        : 'bg-[#E8ECF0] text-[#1A2332] border-[#CBD5E1] hover:bg-white hover:border-[#4DD9FF]'
                    }
                  `}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 clip-chamfer-sm flex items-center justify-center font-display font-black text-sm ${
                        mission.isCompleted
                          ? 'bg-[#10b981]/20 text-[#10b981] border border-[#10b981]'
                          : isSelected
                          ? 'bg-[#1A2332] text-[#4DD9FF] border border-[#4DD9FF]'
                          : 'bg-[#CBD5E1] text-[#1A2332]'
                      }`}
                    >
                      {mission.isCompleted ? <CheckCircle2 className="w-5 h-5" /> : `0${mission.step}`}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <h4
                          className={`font-display font-extrabold text-sm uppercase tracking-wide leading-tight ${
                            isSelected ? 'text-[#4DD9FF]' : 'text-[#1A2332]'
                          }`}
                        >
                          {mission.title}
                        </h4>
                      </div>
                      <p className="text-[11px] font-tech font-bold text-slate-400 mt-0.5">
                        CATEGORY: {mission.category} • {mission.duration}
                      </p>
                    </div>
                  </div>

                  <ChevronRight
                    className={`w-4 h-4 transition-transform ${
                      isSelected ? 'text-[#4DD9FF] translate-x-1' : 'text-slate-400'
                    }`}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Mission Detailed Briefing */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="p-6 bg-[#E8ECF0] text-[#1A2332] border-2 border-[#CBD5E1] clip-diagonal-dual shadow-[0_16px_36px_rgba(13,20,31,0.2)] flex flex-col justify-between min-h-[460px]">
            <div>
              {/* Mission Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[#1A2332]/10 pb-4 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2.5 py-0.5 bg-[#131B27] text-[#4DD9FF] text-xs font-display font-black uppercase clip-chamfer-sm">
                      MODULE 0{activeMission.step} // {activeMission.category}
                    </span>
                    <span className="text-xs font-tech font-bold text-slate-500 uppercase">
                      ESTIMATED: {activeMission.duration}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-black font-display uppercase text-[#1A2332]">
                    {activeMission.title}
                  </h3>
                </div>

                <HudButton
                  variant="cta"
                  size="md"
                  glow
                  onClick={handleStartMission}
                  leftIcon={<Play className="w-4 h-4 text-[#4DD9FF]" />}
                >
                  START SIMULATION
                </HudButton>
              </div>

              {/* Module Description */}
              <p className="text-xs font-tech text-slate-700 leading-relaxed mb-4">
                {activeMission.description}
              </p>

              {/* Mission Objectives Checklist */}
              <h4 className="font-display font-bold text-sm uppercase tracking-wider text-[#1A2332] mb-2 flex items-center gap-1.5">
                <Target className="w-4 h-4 text-[#0284C7]" />
                TACTICAL OBJECTIVES
              </h4>
              <div className="flex flex-col gap-2 mb-4">
                {activeMission.objectives.map((obj, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 bg-white border border-[#CBD5E1] clip-chamfer-sm flex items-center gap-2.5 text-xs font-tech font-bold text-[#1A2332]"
                  >
                    <div className="w-2 h-2 rounded-full bg-[#0284C7]" />
                    <span>{obj}</span>
                  </div>
                ))}
              </div>

              {/* Tactical Instructor Tip */}
              <div className="p-3.5 bg-[#131B27] text-white border-l-4 border-[#4DD9FF] clip-chamfer-sm flex items-start gap-2.5 mb-4">
                <Zap className="w-4 h-4 text-[#4DD9FF] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-tech font-bold text-[#4DD9FF] uppercase block">
                    INSTRUCTOR TACTICAL ADVICE
                  </span>
                  <p className="text-xs font-tech text-slate-300 mt-0.5 leading-relaxed">
                    {activeMission.tacticalTip}
                  </p>
                </div>
              </div>
            </div>

            {/* Reward Banner */}
            <div className="pt-3 border-t border-[#1A2332]/10 flex items-center justify-between">
              <span className="text-xs font-tech font-bold text-slate-500 uppercase">
                COMPLETION REWARD: <strong className="text-[#0284C7]">{activeMission.reward}</strong>
              </span>
              <span className="text-xs font-tech font-bold text-[#10b981] uppercase">
                {activeMission.isCompleted ? 'CERTIFIED COMPLETE' : 'READY TO COMMENCE'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
