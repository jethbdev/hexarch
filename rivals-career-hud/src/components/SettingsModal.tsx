import React, { useState } from 'react';
import { GameSettings } from '../types';
import { DEFAULT_SETTINGS } from '../data/settingsData';
import {
  X,
  Volume2,
  Monitor,
  Gamepad2,
  Keyboard,
  RotateCcw,
  Check,
  Sparkles,
  Sliders,
  Eye,
  SlidersHorizontal,
} from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: GameSettings;
  onUpdateSettings: (newSettings: GameSettings) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
}) => {
  const [localSettings, setLocalSettings] = useState<GameSettings>(settings);
  const [activeTab, setActiveTab] = useState<'AUDIO' | 'VIDEO' | 'GAMEPLAY' | 'CONTROLS'>('AUDIO');
  const [savedFeedback, setSavedFeedback] = useState(false);
  const [editingKeyAction, setEditingKeyAction] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleAudioChange = (key: keyof GameSettings['audio'], value: any) => {
    setLocalSettings((prev) => ({
      ...prev,
      audio: { ...prev.audio, [key]: value },
    }));
  };

  const handleVideoChange = (key: keyof GameSettings['video'], value: any) => {
    setLocalSettings((prev) => ({
      ...prev,
      video: { ...prev.video, [key]: value },
    }));
  };

  const handleGameplayChange = (key: keyof GameSettings['gameplay'], value: any) => {
    setLocalSettings((prev) => ({
      ...prev,
      gameplay: { ...prev.gameplay, [key]: value },
    }));
  };

  const handleControlsChange = (key: keyof GameSettings['controls'], value: any) => {
    setLocalSettings((prev) => ({
      ...prev,
      controls: { ...prev.controls, [key]: value },
    }));
  };

  const handleKeybindChange = (action: string, newKey: string) => {
    setLocalSettings((prev) => ({
      ...prev,
      controls: {
        ...prev.controls,
        keybinds: {
          ...prev.controls.keybinds,
          [action]: newKey,
        },
      },
    }));
    setEditingKeyAction(null);
  };

  const handleSave = () => {
    onUpdateSettings(localSettings);
    setSavedFeedback(true);
    setTimeout(() => {
      setSavedFeedback(false);
      onClose();
    }, 800);
  };

  const handleResetDefaults = () => {
    setLocalSettings(DEFAULT_SETTINGS);
  };

  const CROSSHAIR_COLORS = ['#06b6d4', '#f5c518', '#ef4444', '#10b981', '#ffffff', '#ec4899'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 select-none">
      <div
        className="relative w-full max-w-4xl max-h-[90vh] bg-[#0b1019] border border-[#223249] shadow-2xl flex flex-col overflow-hidden text-white"
        style={{
          clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))',
        }}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-3.5 bg-[#121826] border-b border-[#223249]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#f5c518] text-black clip-parallelogram-tab flex items-center justify-center font-black font-hud text-base">
              <SlidersHorizontal className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-black uppercase tracking-wider text-white font-hud">
                SYSTEM CONFIGURATION & PREFERENCES
              </h3>
              <p className="text-[11px] text-slate-400 font-mono">
                Hardware Engine, Keybinds, HUD & Combat Telemetry
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center bg-[#1b2535] hover:bg-[#2b394f] text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection Navigation */}
        <div className="px-6 py-2 bg-[#090d16] border-b border-[#1c2738] flex items-center gap-2">
          {[
            { id: 'AUDIO', label: 'AUDIO & VOICE', icon: Volume2 },
            { id: 'VIDEO', label: 'GRAPHICS & DISPLAY', icon: Monitor },
            { id: 'GAMEPLAY', label: 'GAMEPLAY & CROSSHAIR', icon: Gamepad2 },
            { id: 'CONTROLS', label: 'KEYBINDS & CONTROLS', icon: Keyboard },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2 text-xs font-black uppercase tracking-wider font-hud transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-[#f5c518] text-black border-yellow-300 shadow-md'
                    : 'bg-[#121a28] text-slate-300 hover:bg-[#1b273b] border-[#1e2c40]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Body */}
        <div className="flex-1 p-6 overflow-y-auto bg-[#0e1420] space-y-6">
          {/* TAB 1: AUDIO */}
          {activeTab === 'AUDIO' && (
            <div className="space-y-5 max-w-2xl">
              {/* Volume Sliders */}
              {[
                { key: 'masterVolume', label: 'MASTER VOLUME' },
                { key: 'sfxVolume', label: 'SOUND EFFECTS (SFX)' },
                { key: 'musicVolume', label: 'MUSIC VOLUME' },
                { key: 'voiceChatVolume', label: 'VOICE COMMS CHAT' },
                { key: 'announcerVolume', label: 'COMBAT ANNOUNCER' },
              ].map((vol) => (
                <div key={vol.key} className="space-y-1.5 bg-[#090e17] p-3.5 border border-[#1b283b]">
                  <div className="flex items-center justify-between text-xs font-hud font-bold">
                    <span className="text-slate-300 uppercase">{vol.label}</span>
                    <span className="text-amber-400 font-mono">
                      {(localSettings.audio as any)[vol.key]}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={(localSettings.audio as any)[vol.key]}
                    onChange={(e) => handleAudioChange(vol.key as any, Number(e.target.value))}
                    className="w-full h-2 bg-[#1b2536] accent-[#f5c518] cursor-pointer"
                  />
                </div>
              ))}

              {/* Hitmarker Audio Style */}
              <div className="bg-[#090e17] p-3.5 border border-[#1b283b] flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-slate-300 font-hud uppercase block">
                    HITMARKER SOUND PROFILE
                  </span>
                  <span className="text-[11px] text-slate-500 font-mono">
                    Audio frequency played on confirmed kinetic hit
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  {(['CRISP', 'RETRO', 'BASS', 'OFF'] as const).map((style) => (
                    <button
                      key={style}
                      onClick={() => handleAudioChange('hitmarkerAudio', style)}
                      className={`px-3 py-1 text-xs font-bold font-hud uppercase transition-colors cursor-pointer border ${
                        localSettings.audio.hitmarkerAudio === style
                          ? 'bg-cyan-400 text-black border-cyan-300'
                          : 'bg-[#152030] text-slate-300 hover:bg-[#1f2d42] border-[#22334a]'
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mute on Background Toggle */}
              <div className="bg-[#090e17] p-3.5 border border-[#1b283b] flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-slate-300 font-hud uppercase block">
                    MUTE SOUND IN BACKGROUND
                  </span>
                  <span className="text-[11px] text-slate-500 font-mono">
                    Silence all audio when alt-tabbed or minimized
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={localSettings.audio.muteOnBackground}
                  onChange={(e) => handleAudioChange('muteOnBackground', e.target.checked)}
                  className="w-5 h-5 accent-cyan-400 cursor-pointer"
                />
              </div>
            </div>
          )}

          {/* TAB 2: VIDEO / GRAPHICS */}
          {activeTab === 'VIDEO' && (
            <div className="space-y-5 max-w-2xl">
              {/* Display Mode */}
              <div className="bg-[#090e17] p-3.5 border border-[#1b283b] flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300 font-hud uppercase">
                  DISPLAY MODE
                </span>
                <div className="flex items-center gap-1.5">
                  {(['BORDERLESS', 'FULLSCREEN', 'WINDOWED'] as const).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => handleVideoChange('displayMode', mode)}
                      className={`px-3 py-1 text-xs font-bold font-hud uppercase cursor-pointer border ${
                        localSettings.video.displayMode === mode
                          ? 'bg-[#f5c518] text-black border-yellow-300'
                          : 'bg-[#152030] text-slate-300 hover:bg-[#1f2d42] border-[#22334a]'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              {/* Frame Rate Cap */}
              <div className="bg-[#090e17] p-3.5 border border-[#1b283b] flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300 font-hud uppercase">
                  FRAME RATE LIMIT
                </span>
                <div className="flex items-center gap-1.5">
                  {(['60 FPS', '144 FPS', '240 FPS', 'UNLIMITED'] as const).map((cap) => (
                    <button
                      key={cap}
                      onClick={() => handleVideoChange('frameCap', cap)}
                      className={`px-3 py-1 text-xs font-bold font-hud uppercase cursor-pointer border ${
                        localSettings.video.frameCap === cap
                          ? 'bg-cyan-400 text-black border-cyan-300'
                          : 'bg-[#152030] text-slate-300 hover:bg-[#1f2d42] border-[#22334a]'
                      }`}
                    >
                      {cap}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quality Preset */}
              <div className="bg-[#090e17] p-3.5 border border-[#1b283b] flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300 font-hud uppercase">
                  GRAPHICS PRESET
                </span>
                <div className="flex items-center gap-1.5">
                  {(['LOW', 'MEDIUM', 'HIGH', 'ULTRA'] as const).map((q) => (
                    <button
                      key={q}
                      onClick={() => handleVideoChange('qualityPreset', q)}
                      className={`px-3 py-1 text-xs font-bold font-hud uppercase cursor-pointer border ${
                        localSettings.video.qualityPreset === q
                          ? 'bg-amber-400 text-black border-yellow-300'
                          : 'bg-[#152030] text-slate-300 hover:bg-[#1f2d42] border-[#22334a]'
                      }`}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              {/* Toggles: V-Sync, Motion Blur, Bloom, AO */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { key: 'vSync', label: 'VERTICAL SYNC (V-SYNC)' },
                  { key: 'motionBlur', label: 'DYNAMIC MOTION BLUR' },
                  { key: 'bloom', label: 'LASER BLOOM & GLOW' },
                  { key: 'ambientOcclusion', label: 'AMBIENT OCCLUSION' },
                ].map((item) => (
                  <label
                    key={item.key}
                    className="bg-[#090e17] p-3 border border-[#1b283b] flex items-center justify-between cursor-pointer"
                  >
                    <span className="text-xs font-bold text-slate-300 font-hud uppercase">
                      {item.label}
                    </span>
                    <input
                      type="checkbox"
                      checked={(localSettings.video as any)[item.key]}
                      onChange={(e) => handleVideoChange(item.key as any, e.target.checked)}
                      className="w-4 h-4 accent-cyan-400 cursor-pointer"
                    />
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: GAMEPLAY & CROSSHAIR */}
          {activeTab === 'GAMEPLAY' && (
            <div className="space-y-5 max-w-2xl">
              {/* Crosshair Color */}
              <div className="bg-[#090e17] p-3.5 border border-[#1b283b] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-300 font-hud uppercase">
                    CROSSHAIR RETICLE COLOR
                  </span>
                  <div
                    className="w-6 h-6 border border-white/50"
                    style={{ backgroundColor: localSettings.gameplay.crosshairColor }}
                  />
                </div>
                <div className="flex items-center gap-2">
                  {CROSSHAIR_COLORS.map((hex) => (
                    <button
                      key={hex}
                      onClick={() => handleGameplayChange('crosshairColor', hex)}
                      className={`w-8 h-8 border transition-transform cursor-pointer ${
                        localSettings.gameplay.crosshairColor === hex
                          ? 'scale-110 border-white shadow-[0_0_8px_white]'
                          : 'border-transparent opacity-80 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>

              {/* FOV Slider */}
              <div className="bg-[#090e17] p-3.5 border border-[#1b283b] space-y-1.5">
                <div className="flex items-center justify-between text-xs font-hud font-bold">
                  <span className="text-slate-300 uppercase">FIELD OF VIEW (FOV)</span>
                  <span className="text-cyan-400 font-mono">{localSettings.gameplay.cameraFov}°</span>
                </div>
                <input
                  type="range"
                  min={80}
                  max={120}
                  value={localSettings.gameplay.cameraFov}
                  onChange={(e) => handleGameplayChange('cameraFov', Number(e.target.value))}
                  className="w-full h-2 bg-[#1b2536] accent-cyan-400 cursor-pointer"
                />
              </div>

              {/* Damage Numbers */}
              <div className="bg-[#090e17] p-3.5 border border-[#1b283b] flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300 font-hud uppercase">
                  DAMAGE NUMBERS DISPLAY
                </span>
                <div className="flex items-center gap-1.5">
                  {(['STACKING', 'FLOATING', 'OFF'] as const).map((style) => (
                    <button
                      key={style}
                      onClick={() => handleGameplayChange('damageNumbers', style)}
                      className={`px-3 py-1 text-xs font-bold font-hud uppercase cursor-pointer border ${
                        localSettings.gameplay.damageNumbers === style
                          ? 'bg-[#f5c518] text-black border-yellow-300'
                          : 'bg-[#152030] text-slate-300 hover:bg-[#1f2d42] border-[#22334a]'
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              {/* Toggles */}
              <div className="grid grid-cols-2 gap-3">
                <label className="bg-[#090e17] p-3 border border-[#1b283b] flex items-center justify-between cursor-pointer">
                  <span className="text-xs font-bold text-slate-300 font-hud uppercase">
                    CROSSHAIR CENTER DOT
                  </span>
                  <input
                    type="checkbox"
                    checked={localSettings.gameplay.crosshairDot}
                    onChange={(e) => handleGameplayChange('crosshairDot', e.target.checked)}
                    className="w-4 h-4 accent-cyan-400 cursor-pointer"
                  />
                </label>

                <label className="bg-[#090e17] p-3 border border-[#1b283b] flex items-center justify-between cursor-pointer">
                  <span className="text-xs font-bold text-slate-300 font-hud uppercase">
                    COMBAT SCREEN SHAKE
                  </span>
                  <input
                    type="checkbox"
                    checked={localSettings.gameplay.screenShake}
                    onChange={(e) => handleGameplayChange('screenShake', e.target.checked)}
                    className="w-4 h-4 accent-cyan-400 cursor-pointer"
                  />
                </label>
              </div>
            </div>
          )}

          {/* TAB 4: CONTROLS & KEYBINDS */}
          {activeTab === 'CONTROLS' && (
            <div className="space-y-5 max-w-2xl">
              {/* Sensitivities */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#090e17] p-3.5 border border-[#1b283b] space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-hud font-bold">
                    <span className="text-slate-300 uppercase">MOUSE SENSITIVITY</span>
                    <span className="text-amber-400 font-mono">
                      {localSettings.controls.mouseSensitivity}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.5}
                    max={15}
                    step={0.1}
                    value={localSettings.controls.mouseSensitivity}
                    onChange={(e) =>
                      handleControlsChange('mouseSensitivity', Number(e.target.value))
                    }
                    className="w-full h-2 bg-[#1b2536] accent-amber-400 cursor-pointer"
                  />
                </div>

                <div className="bg-[#090e17] p-3.5 border border-[#1b283b] space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-hud font-bold">
                    <span className="text-slate-300 uppercase">SCOPED SENSITIVITY</span>
                    <span className="text-cyan-400 font-mono">
                      {localSettings.controls.scopedSensitivity}x
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.2}
                    max={2.5}
                    step={0.05}
                    value={localSettings.controls.scopedSensitivity}
                    onChange={(e) =>
                      handleControlsChange('scopedSensitivity', Number(e.target.value))
                    }
                    className="w-full h-2 bg-[#1b2536] accent-cyan-400 cursor-pointer"
                  />
                </div>
              </div>

              {/* Keybinds Table */}
              <div className="bg-[#090e17] border border-[#1b283b] p-3.5 space-y-2">
                <span className="text-xs font-black uppercase text-cyan-400 font-hud block pb-1 border-b border-white/10">
                  TACTICAL FLIGHT & WEAPON KEYBINDS (CLICK TO REMAP)
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 max-h-64 overflow-y-auto">
                  {Object.entries(localSettings.controls.keybinds).map(([action, key]) => (
                    <div
                      key={action}
                      className="flex items-center justify-between p-2 bg-[#121a28] border border-[#1f2c40]"
                    >
                      <span className="text-[11px] font-bold text-slate-300 font-hud uppercase truncate max-w-[140px]">
                        {action}
                      </span>

                      {editingKeyAction === action ? (
                        <span className="px-2 py-1 bg-amber-400 text-black text-xs font-black font-mono animate-pulse">
                          PRESS ANY KEY...
                        </span>
                      ) : (
                        <button
                          onClick={() => {
                            setEditingKeyAction(action);
                            // Set up one-time listener
                            const onKeyDown = (e: KeyboardEvent) => {
                              e.preventDefault();
                              const keyName = e.key.length === 1 ? e.key.toUpperCase() : e.key;
                              handleKeybindChange(action, keyName);
                              window.removeEventListener('keydown', onKeyDown);
                            };
                            window.addEventListener('keydown', onKeyDown, { once: true });
                          }}
                          className="px-3 py-1 bg-[#1a2538] hover:bg-[#253650] border border-[#2d3f5c] text-xs font-mono font-bold text-cyan-300 uppercase cursor-pointer"
                        >
                          {key}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-3 bg-[#090e17] border-t border-[#223249] flex items-center justify-between">
          <button
            onClick={handleResetDefaults}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1b2536] hover:bg-[#26344b] border border-[#2c3d58] text-xs font-bold text-slate-300 font-hud uppercase transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>RESET DEFAULTS</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-[#1b2536] hover:bg-[#26344b] border border-[#2c3d58] text-xs font-bold text-slate-300 font-hud uppercase transition-colors cursor-pointer"
            >
              CANCEL
            </button>

            <button
              onClick={handleSave}
              className="flex items-center gap-1.5 px-6 py-2 bg-[#f5c518] hover:bg-[#eab308] text-black text-xs font-black font-hud uppercase tracking-wider transition-all cursor-pointer shadow"
            >
              {savedFeedback ? (
                <>
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>SAVED!</span>
                </>
              ) : (
                <span>APPLY & SAVE SETTINGS</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
