import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  AxialCoord,
  CombatForecastResult,
  GameState,
  PlayerId,
  ProtocolType,
  UnitType,
} from './types/game';
import {
  autoDeployFleet,
  createInitialGameState,
  executeAbility,
  executeAttack,
  executeDefend,
  executeEndTurn,
  executeMove,
  executeScan,
  finishSetupPhase,
  getReachableMovementHexes,
  getValidAbilityTargets,
  getValidAttackTargets,
  placeUnit,
  selectProtocol,
} from './game/gameState';
import { axialToColRow, axialToKey, colRowToAxial } from './game/hexMath';
import { getHexTile, isDeploymentZone } from './map/staticMap';
import { HexNavalRenderer } from './render/HexNavalRenderer';
import { HeaderBar } from './ui/HeaderBar';
import { ProtocolPicker } from './ui/ProtocolPicker';
import { DeploymentTray } from './ui/DeploymentTray';
import { UnitInspectionCard } from './ui/UnitInspectionCard';
import { CombatForecast } from './ui/CombatForecast';
import { BattleLog } from './ui/BattleLog';
import { VictoryModal } from './ui/VictoryModal';
import { RulesModal } from './ui/RulesModal';
import { calculateCombatDamage } from './game/combat';
import { isUnitVisibleToPlayer } from './game/visibility';

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<HexNavalRenderer | null>(null);

  // Core Game State
  const [gameState, setGameState] = useState<GameState>(() => createInitialGameState());

  // Local UI State
  const [isSpectatorFog, setIsSpectatorFog] = useState<boolean>(false);
  const [selectedUnitTypeForSetup, setSelectedUnitTypeForSetup] = useState<UnitType>('DESTROYER');
  const [hoveredTargetForecast, setHoveredTargetForecast] = useState<{
    forecast: CombatForecastResult;
    attackerId: string;
    targetId: string;
  } | null>(null);
  const [isLogOpen, setIsLogOpen] = useState<boolean>(false);
  const [isRulesOpen, setIsRulesOpen] = useState<boolean>(false);

  const handleHexHoverRef = useRef<(q: number, r: number) => void>(() => {});
  const handleHexClickRef = useRef<(q: number, r: number) => void>(() => {});

  // Initialize Three.js 2.5D Renderer
  useEffect(() => {
    if (!containerRef.current) return;

    const renderer = new HexNavalRenderer(containerRef.current, {
      onHexClick: (q, r) => handleHexClickRef.current(q, r),
      onHexHover: (q, r) => handleHexHoverRef.current(q, r),
    });

    rendererRef.current = renderer;
    renderer.updateState(gameState, isSpectatorFog);

    return () => {
      renderer.destroy();
      rendererRef.current = null;
    };
  }, []);

  // Synchronize Renderer with Game State Updates
  useEffect(() => {
    if (rendererRef.current) {
      rendererRef.current.updateState(gameState, isSpectatorFog);
    }
  }, [gameState, isSpectatorFog]);

  // Handler: Hex Hover
  const handleHexHover = useCallback((q: number, r: number) => {
    setGameState((prev) => {
      if (prev.phase !== 'BATTLE') {
        setHoveredTargetForecast(null);
        return prev;
      }

      const { selectedUnitId, selectedAction } = prev;
      if (!selectedUnitId || !selectedAction) {
        setHoveredTargetForecast(null);
        return prev;
      }

      const attacker = prev.units.find((u) => u.id === selectedUnitId);
      if (!attacker) {
        setHoveredTargetForecast(null);
        return prev;
      }

      // Check if hovering over a valid enemy target during Attack or Ability
      if (selectedAction === 'ATTACK' || selectedAction === 'ABILITY') {
        const targetUnit = prev.units.find(
          (u) =>
            u.hp > 0 &&
            u.q === q &&
            u.r === r &&
            u.owner !== attacker.owner &&
            isUnitVisibleToPlayer(u, prev.activePlayer, prev.units, prev.visibility[prev.activePlayer])
        );

        if (targetUnit) {
          const forecast = calculateCombatDamage(attacker, targetUnit, prev);
          setHoveredTargetForecast({
            forecast,
            attackerId: attacker.id,
            targetId: targetUnit.id,
          });
        } else {
          setHoveredTargetForecast(null);
        }
      } else {
        setHoveredTargetForecast(null);
      }

      return prev;
    });
  }, []);

  // Handler: Hex Click
  const handleHexClick = useCallback((q: number, r: number) => {
    setGameState((prev) => {
      const { col, row } = axialToColRow(q, r);

      // --- 1. SETUP PHASE CLICK ---
      if (prev.phase === 'SETUP') {
        if (!isDeploymentZone(col, prev.activePlayer)) return prev;
        const tile = getHexTile(q, r);
        if (!tile || tile.terrain !== 'OPEN') return prev;

        // Place unit
        return placeUnit(prev, prev.activePlayer, selectedUnitTypeForSetup, col, row);
      }

      // --- 2. BATTLE PHASE CLICK ---
      if (prev.phase === 'BATTLE') {
        const clickedUnit = prev.units.find((u) => u.hp > 0 && u.q === q && u.r === r);

        // If an action is currently selected (MOVE, ATTACK, ABILITY, SCAN):
        if (prev.selectedUnitId && prev.selectedAction) {
          const selectedUnit = prev.units.find((u) => u.id === prev.selectedUnitId);
          if (!selectedUnit) return prev;

          // A. MOVE ACTION
          if (prev.selectedAction === 'MOVE') {
            const reachable = getReachableMovementHexes(selectedUnit, prev);
            const isValid = reachable.some((c) => c.q === q && c.r === r);
            if (isValid) {
              return executeMove(prev, selectedUnit.id, { q, r });
            }
          }

          // B. ATTACK ACTION
          if (prev.selectedAction === 'ATTACK') {
            if (clickedUnit && clickedUnit.owner !== prev.activePlayer) {
              const validTargets = getValidAttackTargets(selectedUnit, prev);
              if (validTargets.some((t) => t.id === clickedUnit.id)) {
                if (rendererRef.current) {
                  const isTorpedo = selectedUnit.type === 'SUBMARINE';
                  rendererRef.current.triggerAttackEffect(
                    { q: selectedUnit.q, r: selectedUnit.r },
                    { q, r },
                    isTorpedo
                  );
                }
                setHoveredTargetForecast(null);
                return executeAttack(prev, selectedUnit.id, clickedUnit.id);
              }
            }
          }

          // C. ABILITY ACTION
          if (prev.selectedAction === 'ABILITY') {
            const validCoords = getValidAbilityTargets(selectedUnit, prev);
            const isValid = validCoords.some((c) => c.q === q && c.r === r);
            if (isValid) {
              if (rendererRef.current) {
                const protocol = prev.protocols[prev.activePlayer];
                if (selectedUnit.type === 'BATTLESHIP') {
                  rendererRef.current.triggerNavalBarrageEffect(
                    { q: selectedUnit.q, r: selectedUnit.r },
                    { q, r },
                    protocol === 'SIEGE' ? 3 : 2
                  );
                } else if (selectedUnit.type === 'CARRIER') {
                  const isEnemyShip = clickedUnit && clickedUnit.owner !== prev.activePlayer;
                  rendererRef.current.triggerAirstrikeEffect(
                    { q: selectedUnit.q, r: selectedUnit.r },
                    { q, r },
                    !isEnemyShip
                  );
                } else if (selectedUnit.type === 'CORVETTE') {
                  rendererRef.current.triggerEmpPulseEffect(
                    { q: selectedUnit.q, r: selectedUnit.r },
                    { q, r }
                  );
                } else if (selectedUnit.type === 'DREADNOUGHT') {
                  rendererRef.current.triggerApocalypseCannonEffect(
                    { q: selectedUnit.q, r: selectedUnit.r },
                    { q, r },
                    protocol === 'SIEGE' ? 4 : 3
                  );
                } else {
                  rendererRef.current.triggerAttackEffect(
                    { q: selectedUnit.q, r: selectedUnit.r },
                    { q, r }
                  );
                }
              }
              setHoveredTargetForecast(null);
              return executeAbility(prev, selectedUnit.id, { q, r });
            }
          }

          // D. SCAN ACTION
          if (prev.selectedAction === 'SCAN') {
            if (rendererRef.current) {
              rendererRef.current.triggerScanEffect({ q: selectedUnit.q, r: selectedUnit.r }, 4);
            }
            return executeScan(prev, selectedUnit.id);
          }
        }

        // If clicking on an own unit -> select it
        if (clickedUnit && clickedUnit.owner === prev.activePlayer) {
          return {
            ...prev,
            selectedUnitId: clickedUnit.id,
            selectedAction: null,
            actionTargetCoords: [],
          };
        }

        // If clicking on empty hex -> deselect
        return {
          ...prev,
          selectedUnitId: null,
          selectedAction: null,
          actionTargetCoords: [],
        };
      }

      return prev;
    });
  }, [selectedUnitTypeForSetup]);

  // Keep callback refs updated on each render
  handleHexHoverRef.current = handleHexHover;
  handleHexClickRef.current = handleHexClick;

  // Protocol Selection
  const handleSelectProtocol = (player: PlayerId, protocol: ProtocolType) => {
    setGameState((prev) => selectProtocol(prev, player, protocol));
  };

  // Setup Fleet Auto Deploy
  const handleAutoDeploy = (player: PlayerId) => {
    setGameState((prev) => autoDeployFleet(prev, player));
  };

  // Finish Setup
  const handleFinishSetup = (player: PlayerId) => {
    setGameState((prev) => finishSetupPhase(prev, player));
  };

  // Action Mode Selection from Card (Move, Attack, Ability, Scan)
  const handleSelectAction = (action: 'MOVE' | 'ATTACK' | 'ABILITY' | 'SCAN' | null) => {
    setGameState((prev) => {
      if (!prev.selectedUnitId || !action) {
        return { ...prev, selectedAction: null, actionTargetCoords: [] };
      }

      const unit = prev.units.find((u) => u.id === prev.selectedUnitId);
      if (!unit) return prev;

      let targetCoords: AxialCoord[] = [];
      if (action === 'MOVE') {
        targetCoords = getReachableMovementHexes(unit, prev);
      } else if (action === 'ATTACK') {
        const targets = getValidAttackTargets(unit, prev);
        targetCoords = targets.map((t) => ({ q: t.q, r: t.r }));
      } else if (action === 'ABILITY') {
        targetCoords = getValidAbilityTargets(unit, prev);
      } else if (action === 'SCAN') {
        targetCoords = [{ q: unit.q, r: unit.r }];
      }

      return {
        ...prev,
        selectedAction: action,
        actionTargetCoords: targetCoords,
      };
    });
  };

  // Defend Command
  const handleDefend = (unitId: string) => {
    const unit = gameState.units.find((u) => u.id === unitId);
    if (unit && rendererRef.current) {
      rendererRef.current.triggerDefendShieldEffect({ q: unit.q, r: unit.r });
    }
    setGameState((prev) => executeDefend(prev, unitId));
  };

  // Self-Targeting Ability (Sonar, Dive, Intercept Signals)
  const handleSelfAbility = (unitId: string) => {
    const unit = gameState.units.find((u) => u.id === unitId);
    if (unit && rendererRef.current) {
      if (unit.type === 'DESTROYER') {
        rendererRef.current.triggerSonarSweepEffect({ q: unit.q, r: unit.r }, 3);
      } else if (unit.type === 'SUBMARINE') {
        rendererRef.current.triggerDiveEffect({ q: unit.q, r: unit.r });
      } else if (unit.type === 'HACKER_SHIP') {
        rendererRef.current.triggerInterceptSignalsEffect({ q: unit.q, r: unit.r });
      }
    }
    setGameState((prev) => executeAbility(prev, unitId));
  };

  // End Turn
  const handleEndTurn = () => {
    setHoveredTargetForecast(null);
    setGameState((prev) => executeEndTurn(prev));
  };

  // Camera Actions
  const handleRotateCamera = (delta: number) => {
    if (rendererRef.current) {
      rendererRef.current.setAzimuthRotation(delta);
    }
  };

  const handleZoomCamera = (delta: number) => {
    if (rendererRef.current) {
      rendererRef.current.zoom(delta);
    }
  };

  const handleResetCamera = () => {
    if (rendererRef.current) {
      rendererRef.current.resetCamera();
    }
  };

  // Restart Match
  const handleRestart = () => {
    setGameState(createInitialGameState());
    setIsSpectatorFog(false);
    setHoveredTargetForecast(null);
  };

  const selectedUnit = gameState.units.find((u) => u.id === gameState.selectedUnitId);
  const attackerUnit = hoveredTargetForecast
    ? gameState.units.find((u) => u.id === hoveredTargetForecast.attackerId)
    : null;
  const targetUnit = hoveredTargetForecast
    ? gameState.units.find((u) => u.id === hoveredTargetForecast.targetId)
    : null;

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-slate-950 flex flex-col font-sans select-none">
      {/* 1. Header Bar */}
      <HeaderBar
        state={gameState}
        isSpectatorFog={isSpectatorFog}
        onToggleSpectatorFog={() => setIsSpectatorFog((v) => !v)}
        onEndTurn={handleEndTurn}
        onRotateCamera={handleRotateCamera}
        onZoomCamera={handleZoomCamera}
        onResetCamera={handleResetCamera}
        onToggleLog={() => setIsLogOpen((v) => !v)}
        onToggleRules={() => setIsRulesOpen((v) => !v)}
      />

      {/* 2. 3D WebGL Canvas Container */}
      <div ref={containerRef} className="w-full h-full flex-1 cursor-grab active:cursor-grabbing" />

      {/* 3. Phase 1: Protocol Picker Dialog */}
      {gameState.phase === 'PROTOCOL' && (
        <ProtocolPicker
          activePlayer={gameState.activePlayer}
          onSelectProtocol={handleSelectProtocol}
        />
      )}

      {/* 4. Phase 2: Deployment Tray */}
      {gameState.phase === 'SETUP' && (
        <DeploymentTray
          activePlayer={gameState.activePlayer}
          deployedUnits={gameState.units}
          selectedUnitType={selectedUnitTypeForSetup}
          onSelectUnitType={setSelectedUnitTypeForSetup}
          onAutoDeploy={handleAutoDeploy}
          onFinishSetup={handleFinishSetup}
        />
      )}

      {/* 5. Phase 3: Unit Inspection & Action Card */}
      {gameState.phase === 'BATTLE' && selectedUnit && selectedUnit.hp > 0 && (
        <UnitInspectionCard
          unit={selectedUnit}
          state={gameState}
          onSelectAction={handleSelectAction}
          onDefend={handleDefend}
          onSelfAbility={handleSelfAbility}
          onDeselect={() =>
            setGameState((prev) => ({
              ...prev,
              selectedUnitId: null,
              selectedAction: null,
              actionTargetCoords: [],
            }))
          }
        />
      )}

      {/* 6. Combat Forecast Panel */}
      {hoveredTargetForecast && attackerUnit && targetUnit && (
        <CombatForecast
          forecast={hoveredTargetForecast.forecast}
          attacker={attackerUnit}
          target={targetUnit}
        />
      )}

      {/* 7. Tactical Battle Log Drawer */}
      <BattleLog
        logs={gameState.logs}
        isOpen={isLogOpen}
        onClose={() => setIsLogOpen(false)}
      />

      {/* 8. Tactical Rules / Field Manual */}
      <RulesModal isOpen={isRulesOpen} onClose={() => setIsRulesOpen(false)} />

      {/* 9. Phase 4: Victory Modal */}
      {gameState.phase === 'END' && gameState.winner !== null && gameState.winReason && (
        <VictoryModal
          winner={gameState.winner}
          winReason={gameState.winReason}
          round={gameState.round}
          state={gameState}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}
