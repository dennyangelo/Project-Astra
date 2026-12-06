import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Armchair,
  ArrowLeft,
  ArrowRight,
  CarFront,
  ChevronDown,
  ChevronUp,
  CornerUpRight,
  DoorOpen,
  Gauge,
  Lightbulb,
  MapPin,
  Maximize2,
  Music2,
  Navigation,
  OctagonAlert,
  Power,
  Radar,
  RotateCcw,
  Search,
  ShieldAlert,
  Siren,
  Sliders,
  Tablet,
  TrafficCone,
  X,
} from 'lucide-react';
import {
  AstraViewport,
  AstraViewportHandle,
  LiveTelemetry,
} from './three/AstraViewport';
import {
  CAR_PAINT_PRESETS,
  createAllSeatsState,
  createDefaultUnfastenedSeats,
  createSingleDoorState,
  cyclePdcLevel,
  DEFAULT_CAR_COLOR,
  DEFAULT_GLOW_COLOR,
  DEFAULT_PLATE_TEXT,
  DOOR_PRESETS,
  DoorPartId,
  DoorStateMap,
  HeadlightModeId,
  LiveVehicleControls,
  NavDestination,
  ParkingMotionId,
  PDC_LEVEL_META,
  PdcEndId,
  PdcLevelId,
  PdcSectorId,
  PdcViewModeId,
  PdcZoneKey,
  PRESET_DESTINATIONS,
  SceneModeId,
  SEAT_PRESETS,
  SEATBELT_ZOOM_STYLES,
  SeatbeltZoomStyleId,
  SeatId,
  TurnSignalModeId,
  UnfastenedSeatMap,
} from './three/carTypes';
import { SignalDetectionState } from './three/signalDetectionSystem';

type DockPanelTab = 'scenarios' | 'usb' | 'auto';

const PDC_SECTORS: Array<{ id: PdcSectorId; label: string }> = [
  { id: 'left', label: 'Links' },
  { id: 'center', label: 'Midden' },
  { id: 'right', label: 'Rechts' },
];

const HEADLIGHT_OPTIONS: Array<{ id: HeadlightModeId; label: string }> = [
  { id: 'auto', label: 'Auto' },
  { id: 'off', label: 'Uit' },
  { id: 'drl', label: 'DRL' },
  { id: 'low', label: 'Dim' },
  { id: 'high', label: 'Groot' },
];

const PDC_VIEW_OPTIONS: Array<{ id: PdcViewModeId; label: string }> = [
  { id: 'both', label: 'Beide' },
  { id: 'front', label: 'Voor' },
  { id: 'rear', label: 'Achter' },
];

const PARKING_MOTION_OPTIONS: Array<{ id: ParkingMotionId; label: string }> = [
  { id: 'reverse', label: 'Achteruit' },
  { id: 'forward', label: 'Uitrijden' },
  { id: 'hold', label: 'Stil' },
];

export default function App() {
  const viewportRef = useRef<AstraViewportHandle | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  // Core Scenario & Compact Bottom Dock State
  const [sceneMode, setSceneMode] = useState<SceneModeId>('idle');
  const [dockTab, setDockTab] = useState<DockPanelTab>('scenarios');
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(false);
  // Optional 768×1024 exact portrait preview frame toggle (native on 768×1024 screens!)
  const [portraitFrame, setPortraitFrame] = useState<boolean>(false);

  // Live USB / CANBUS Hardware Signal Controls
  const [vehicleControls, setVehicleControls] = useState<LiveVehicleControls>({
    steerDeg: 0,
    headlightMode: 'auto',
    brakeOverride: false,
    turnSignalMode: 'auto',
    interiorLedsOn: true,
    pdcViewMode: 'both',
    parkingMotion: 'reverse',
    visualizerActive: false,
  });

  // Live telemetry streamed from 3D viewport
  const [telemetry, setTelemetry] = useState<LiveTelemetry>({
    speedKmh: 0,
    gear: 'P',
    isLaunching: false,
    launchProgress: 0,
    stoplightGreen: false,
    laneLabel: 'Midden',
  });

  // Address Search & Active GPS Route
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [activeDestination, setActiveDestination] =
    useState<NavDestination | null>(null);

  // Vehicle & Diagnostic Subsystems
  const [plateText, setPlateText] = useState<string>(DEFAULT_PLATE_TEXT);
  const [carColorHex, setCarColorHex] = useState<string>(DEFAULT_CAR_COLOR);
  const [glowColorHex] = useState<string>(DEFAULT_GLOW_COLOR);
  const [doorStates, setDoorStates] = useState<DoorStateMap>(() =>
    createSingleDoorState('linksvoor')
  );
  const [unfastenedSeats, setUnfastenedSeats] = useState<UnfastenedSeatMap>(
    () => createDefaultUnfastenedSeats()
  );
  const [seatbeltZoomStyle, setSeatbeltZoomStyle] =
    useState<SeatbeltZoomStyleId>('windshield-panoramic');
  const [signalState, setSignalState] = useState<SignalDetectionState>({
    front: { left: 'uit', center: 'groen', right: 'uit' },
    rear: { left: 'oranje', center: 'rood', right: 'uit' },
    sidesActive: true,
    blinkSpeed: 'normal',
  });

  // Keyboard shortcuts: ArrowLeft/A & ArrowRight/D steer wheels/trajectory/lanes, H hides dock, Esc closes search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        searchInputRef.current?.blur();
        return;
      }
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      const key = e.key.toLowerCase();
      if (key === 'h') {
        setDockCollapsed((prev) => !prev);
      } else if (key === 'arrowleft' || key === 'a') {
        setVehicleControls((prev) => ({
          ...prev,
          steerDeg: Math.min(30, prev.steerDeg + 10),
        }));
      } else if (key === 'arrowright' || key === 'd') {
        setVehicleControls((prev) => ({
          ...prev,
          steerDeg: Math.max(-30, prev.steerDeg - 10),
        }));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredDestinations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PRESET_DESTINATIONS;
    return PRESET_DESTINATIONS.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.subtitle.toLowerCase().includes(q) ||
        d.roadName.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const launchDestination = useCallback(
    (dest: NavDestination) => {
      setActiveDestination(dest);
      setSearchQuery('');
      setSearchOpen(false);
      setVehicleControls((prev) => ({ ...prev, steerDeg: 0, brakeOverride: false }));
      if (sceneMode === 'nav_drive') {
        viewportRef.current?.triggerNavigationLaunch();
      } else {
        setSceneMode('nav_drive');
      }
    },
    [sceneMode]
  );

  const handleSearchSubmit = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      const raw = searchQuery.trim();
      if (!raw) {
        launchDestination(PRESET_DESTINATIONS[0]);
        return;
      }
      const match = filteredDestinations[0];
      if (match && match.name.toLowerCase().includes(raw.toLowerCase())) {
        launchDestination(match);
        return;
      }
      launchDestination({
        id: `custom-${Date.now()}`,
        name: raw,
        subtitle: 'Nederland · Snelste GPS route',
        distanceKm: 28.4,
        etaMin: 24,
        nextTurn: `Volg route richting ${raw}`,
        nextTurnDistM: 400,
        roadName: 'A2 / Ringweg',
      });
    },
    [searchQuery, filteredDestinations, launchDestination]
  );

  const handleCancelRoute = useCallback(() => {
    setActiveDestination(null);
    setSceneMode('idle');
    setVehicleControls((prev) => ({ ...prev, steerDeg: 0, brakeOverride: false }));
  }, []);

  const handleSelectScenario = useCallback(
    (target: SceneModeId) => {
      setSearchOpen(false);
      if (target === 'nav_drive') {
        const dest = activeDestination ?? PRESET_DESTINATIONS[0];
        setActiveDestination(dest);
        setVehicleControls((prev) => ({ ...prev, brakeOverride: false }));
        if (sceneMode === 'nav_drive') {
          viewportRef.current?.triggerNavigationLaunch();
        } else {
          setSceneMode('nav_drive');
        }
        return;
      }
      if (target === 'signaal') {
        // Enter Parkeren with subtle default steer angle so predictive turning circle is immediately visible!
        setVehicleControls((prev) => ({
          ...prev,
          brakeOverride: false,
          steerDeg: prev.steerDeg === 0 ? 18 : prev.steerDeg,
        }));
      }
      if (target === 'shutdown') {
        setActiveDestination(null);
      }
      setSceneMode(target);
    },
    [activeDestination, sceneMode]
  );

  const handleToggleTurnSignal = useCallback((mode: TurnSignalModeId) => {
    setVehicleControls((prev) => ({
      ...prev,
      turnSignalMode: prev.turnSignalMode === mode ? 'auto' : mode,
    }));
  }, []);

  const handleToggleSignalZone = useCallback((zone: PdcZoneKey) => {
    const [end, sector] = zone.split('-') as [PdcEndId, PdcSectorId];
    setSignalState((prev) => ({
      ...prev,
      [end]: {
        ...prev[end],
        [sector]: cyclePdcLevel(prev[end][sector]),
      },
    }));
  }, []);

  const handleSetEndLevel = useCallback((end: PdcEndId, level: PdcLevelId) => {
    setSignalState((prev) => ({
      ...prev,
      [end]: { left: level, center: level, right: level },
    }));
  }, []);

  const handleToggleDoor = useCallback((id: DoorPartId) => {
    setDoorStates((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const handleToggleSeat = useCallback((seatId: SeatId) => {
    setUnfastenedSeats((prev) => ({ ...prev, [seatId]: !prev[seatId] }));
  }, []);

  const isDrivingView =
    sceneMode === 'nav_drive' ||
    sceneMode === 'stoplight' ||
    sceneMode === 'emergency';

  const scenarioItems: Array<{
    id: SceneModeId;
    label: string;
    icon: typeof Gauge;
  }> = [
    { id: 'idle', label: 'Idle', icon: Gauge },
    { id: 'nav_drive', label: 'GPS', icon: Navigation },
    { id: 'stoplight', label: 'Stoplicht', icon: TrafficCone },
    { id: 'emergency', label: 'Hulpdienst', icon: Siren },
    { id: 'signaal', label: 'Parkeren', icon: Radar },
    { id: 'shutdown', label: 'Uit', icon: Power },
    { id: 'interieur', label: 'Interieur', icon: Armchair },
    { id: 'deuren', label: 'Deuren', icon: DoorOpen },
    { id: 'gordels', label: 'Gordels', icon: ShieldAlert },
  ];

  const activePdcEnd: PdcEndId =
    vehicleControls.pdcViewMode === 'front' ? 'front' : 'rear';

  const barScaleClass = telemetry.isLaunching
    ? 'scale-[0.97] translate-y-1'
    : 'scale-100 translate-y-0';

  return (
    <div className="w-screen h-screen bg-black text-white overflow-hidden select-none flex items-center justify-center">
      {/* Main Headunit Frame: 100% Fullscreen by default, OR exact 768×1024 Portrait Preview on Desktop */}
      <div
        className={`relative bg-black overflow-hidden transition-all duration-300 ${
          portraitFrame
            ? 'h-[min(100vh,1024px)] aspect-[3/4] max-w-[100vw] border border-white/15 rounded-2xl shadow-[0_0_80px_rgba(255,43,20,0.16)]'
            : 'w-full h-full'
        }`}
      >
        {/* FULL-SCREEN 100% UNOBSTRUCTED 3D OPEL ASTRA J VIEWPORT */}
        <div className="absolute inset-0 z-0">
          <AstraViewport
            ref={viewportRef}
            sceneMode={sceneMode}
            vehicleControls={vehicleControls}
            signalState={signalState}
            doorStates={doorStates}
            unfastenedSeats={unfastenedSeats}
            seatbeltZoomStyle={seatbeltZoomStyle}
            glowColorHex={glowColorHex}
            carColorHex={carColorHex}
            plateText={plateText}
            onToggleSeat={handleToggleSeat}
            onToggleSignalZone={handleToggleSignalZone}
            onTelemetryChange={setTelemetry}
            onRequestModeChange={(next) => setSceneMode(next)}
          />
        </div>

        {/* ================================================================= */}
        {/* MINIMAL ANIMATED ADDRESS BAR / ACTIVE GPS STRIP                   */}
        {/* ================================================================= */}
        <div className="pointer-events-none absolute top-4 inset-x-0 z-20 flex flex-col items-center px-3">
          <div
            className={`pointer-events-auto relative w-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${barScaleClass} ${
              isDrivingView && activeDestination
                ? 'max-w-[min(460px,calc(100%-16px))]'
                : 'max-w-[min(420px,calc(100%-16px))]'
            }`}
          >
            {sceneMode === 'emergency' ? (
              <div className="relative overflow-hidden bg-[#120302]/95 border border-[#FF2B14] rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2.5 shadow-[0_12px_36px_rgba(255,43,20,0.28)]">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Siren className="w-5 h-5 text-[#FF2B14] shrink-0" />
                  <div className="min-w-0">
                    <div className="font-display text-sm font-semibold text-white truncate">
                      Hulpdienst op linkerbaan
                    </div>
                    <div className="text-xs text-neutral-400 truncate">
                      Astra wijkt uit naar rechts · knipperlicht aan
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSceneMode('nav_drive')}
                  className="px-3 py-1.5 text-xs font-semibold bg-[#FF2B14] hover:bg-[#e3230e] text-white rounded-lg whitespace-nowrap shrink-0 transition-colors"
                >
                  Doorrijden
                </button>
              </div>
            ) : isDrivingView && activeDestination ? (
              <div className="relative overflow-hidden bg-[#070709]/95 border border-[#FF2B14]/60 rounded-xl px-3.5 py-2.5 shadow-[0_14px_38px_rgba(0,0,0,0.85)]">
                <div
                  className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-[#FF2B14] origin-left transition-opacity duration-300"
                  style={{
                    transform: `scaleX(${telemetry.isLaunching ? telemetry.launchProgress : 1})`,
                    opacity: telemetry.isLaunching ? 1 : 0.4,
                  }}
                />
                <div className="flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-[#FF2B14]/18 border border-[#FF2B14]/50 flex items-center justify-center shrink-0">
                      <CornerUpRight className="w-4 h-4 text-[#FF2B14]" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold tabular-nums text-[#FF2B14]">
                          {activeDestination.nextTurnDistM} m
                        </span>
                        <span className="text-sm font-semibold text-white truncate">
                          {activeDestination.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-neutral-400 truncate">
                        <span className="font-mono tabular-nums text-white/90">
                          {telemetry.speedKmh} km/h
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{telemetry.laneLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {activeDestination.etaMin} min
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {sceneMode === 'stoplight' && !telemetry.stoplightGreen && (
                      <button
                        type="button"
                        onClick={() => viewportRef.current?.triggerGreenLight()}
                        className="px-2.5 py-1.5 text-xs font-semibold bg-[#10E868] hover:bg-[#0ed05d] text-black rounded-lg whitespace-nowrap transition-colors"
                      >
                        Groen
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setSceneMode('nav_drive');
                        viewportRef.current?.triggerNavigationLaunch();
                      }}
                      title="Speel camera-animatie opnieuw af"
                      className="p-1.5 rounded-lg border border-white/12 hover:border-[#FF2B14]/65 text-neutral-300 hover:text-white transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleCancelRoute}
                      title="Stop route"
                      className="p-1.5 rounded-lg border border-white/12 hover:border-[#FF2B14] text-neutral-300 hover:text-white transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <form
                  onSubmit={handleSearchSubmit}
                  className={`relative overflow-hidden flex items-center gap-2 px-3 py-2 rounded-xl bg-[#070709]/94 border transition-colors shadow-[0_14px_36px_rgba(0,0,0,0.85)] ${
                    searchOpen
                      ? 'border-[#FF2B14]'
                      : 'border-white/15 hover:border-[#FF2B14]/60'
                  }`}
                >
                  <Search className="w-4 h-4 text-[#FF2B14] shrink-0" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onFocus={() => setSearchOpen(true)}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setSearchOpen(true);
                    }}
                    placeholder="Tik adres in..."
                    className="w-full bg-transparent text-sm text-white placeholder:text-neutral-500 focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="p-1 text-neutral-500 hover:text-white"
                      aria-label="Wis adres"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button
                    type="submit"
                    className="px-3 py-1.5 text-xs font-semibold bg-[#FF2B14] hover:bg-[#e3230e] text-white rounded-lg whitespace-nowrap shrink-0 transition-colors"
                  >
                    Start
                  </button>
                </form>

                {searchOpen && (
                  <div className="mt-1.5 bg-[#060608]/98 border border-[#FF2B14]/40 rounded-xl overflow-hidden shadow-[0_18px_46px_rgba(0,0,0,0.92)]">
                    <div className="px-3.5 py-2 border-b border-white/8 flex items-center justify-between text-xs text-neutral-400">
                      <span>Bestemming kiezen</span>
                      <button
                        type="button"
                        onClick={() => setSearchOpen(false)}
                        className="text-neutral-400 hover:text-white"
                      >
                        Sluit
                      </button>
                    </div>
                    <div className="max-h-52 overflow-y-auto headunit-scroll divide-y divide-white/5">
                      {filteredDestinations.map((dest) => (
                        <button
                          key={dest.id}
                          type="button"
                          onClick={() => launchDestination(dest)}
                          className="w-full text-left px-3.5 py-2.5 hover:bg-[#FF2B14]/15 transition-colors flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <MapPin className="w-4 h-4 text-[#FF2B14] shrink-0" />
                            <div className="min-w-0">
                              <div className="text-sm font-medium text-white truncate">
                                {dest.name}
                              </div>
                              <div className="text-xs text-neutral-400 truncate">
                                {dest.subtitle}
                              </div>
                            </div>
                          </div>
                          <span className="font-mono text-xs tabular-nums text-[#FF2B14] shrink-0">
                            {dest.etaMin} min
                          </span>
                        </button>
                      ))}
                      {searchQuery.trim() && (
                        <button
                          type="button"
                          onClick={() =>
                            launchDestination({
                              id: `custom-${Date.now()}`,
                              name: searchQuery.trim(),
                              subtitle: 'Nederland · Snelste GPS route',
                              distanceKm: 24.8,
                              etaMin: 21,
                              nextTurn: `Volg route naar ${searchQuery.trim()}`,
                              nextTurnDistM: 350,
                              roadName: 'Hoofdweg',
                            })
                          }
                          className="w-full text-left px-3.5 py-2.5 hover:bg-[#FF2B14]/18 transition-colors flex items-center gap-2.5 text-sm font-medium text-white"
                        >
                          <Navigation className="w-4 h-4 text-[#FF2B14] shrink-0" />
                          <span className="truncate">
                            Rijd naar &ldquo;{searchQuery.trim()}&rdquo;
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* ================================================================= */}
        {/* COMPACT PORTRAIT-READY COLLAPSIBLE BOTTOM DOCK                    */}
        {/* ================================================================= */}
        <div
          className={`absolute bottom-3 left-1/2 -translate-x-1/2 z-30 w-[min(740px,96%)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            dockCollapsed ? 'translate-y-[calc(100%+18px)]' : 'translate-y-0'
          }`}
        >
          {/* Top Tab Strip + Quick Music Visualizer Toggle + Collapse */}
          <div className="flex items-center justify-center gap-1 mb-1">
            <div className="flex items-center gap-1 bg-[#070709]/95 border border-b-0 border-white/12 rounded-t-lg px-1.5 pt-1">
              {(
                [
                  { id: 'scenarios', label: 'Scenarios' },
                  { id: 'usb', label: 'USB / CANBUS' },
                  { id: 'auto', label: 'Auto' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setDockTab(t.id)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-t transition-colors whitespace-nowrap ${
                    dockTab === t.id
                      ? 'text-white border-b-2 border-[#FF2B14]'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {t.label}
                </button>
              ))}

              {/* Direct 1-Tap Music Visualizer Toggle */}
              <button
                type="button"
                onClick={() =>
                  setVehicleControls((p) => ({
                    ...p,
                    visualizerActive: !p.visualizerActive,
                  }))
                }
                title="Muziek licht-visualizer"
                className={`ml-1 mb-0.5 px-2 py-0.5 rounded text-[11px] font-semibold flex items-center gap-1 border transition-colors whitespace-nowrap ${
                  vehicleControls.visualizerActive
                    ? 'bg-[#FF2B14]/25 border-[#FF2B14] text-white'
                    : 'bg-black/60 border-white/12 text-neutral-400 hover:text-white'
                }`}
              >
                <Music2 className="w-3 h-3 text-[#FF2B14]" />
                <span>Muziek</span>
              </button>

              {/* Clean 768×1024 Portrait Preview Switch tucked neatly in dock header (zero top-bar overlap!) */}
              <button
                type="button"
                onClick={() => setPortraitFrame((p) => !p)}
                title={
                  portraitFrame
                    ? 'Terug naar volledig scherm'
                    : 'Toon 768×1024 Headunit schermformaat'
                }
                className={`mb-0.5 px-2 py-0.5 rounded text-[11px] font-mono flex items-center gap-1 border transition-colors whitespace-nowrap ${
                  portraitFrame
                    ? 'bg-[#FF2B14]/20 border-[#FF2B14] text-white'
                    : 'bg-black/60 border-white/12 text-neutral-400 hover:text-white'
                }`}
              >
                {portraitFrame ? (
                  <Maximize2 className="w-3 h-3 text-[#FF2B14]" />
                ) : (
                  <Tablet className="w-3 h-3 text-[#FF2B14]" />
                )}
                <span>{portraitFrame ? 'Full' : '768×1024'}</span>
              </button>

              <button
                type="button"
                onClick={() => setDockCollapsed(true)}
                title="Verberg bediening (H)"
                className="ml-0.5 px-1.5 py-1 text-xs text-neutral-500 hover:text-white flex items-center whitespace-nowrap"
              >
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="bg-[#060608]/95 border border-white/12 rounded-xl px-2.5 py-2 shadow-[0_-12px_36px_rgba(0,0,0,0.9)]">
            {dockTab === 'scenarios' ? (
              <div className="space-y-2">
                {/* Contextual Sub-Controls */}
                {sceneMode === 'stoplight' && (
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/8">
                    <span className="text-xs text-neutral-300 truncate">
                      Stoplicht · Auto-Hold actief met remlichten
                    </span>
                    <button
                      type="button"
                      disabled={telemetry.stoplightGreen}
                      onClick={() => viewportRef.current?.triggerGreenLight()}
                      className="px-3 py-1 text-xs font-semibold rounded-lg bg-[#10E868] hover:bg-[#0ed05d] disabled:opacity-50 text-black whitespace-nowrap shrink-0 transition-colors"
                    >
                      Groen licht → Optrekken
                    </button>
                  </div>
                )}

                {sceneMode === 'deuren' && (
                  <div className="flex flex-wrap items-center justify-between gap-1.5 pb-2 border-b border-white/8">
                    <div className="flex items-center gap-1 flex-wrap">
                      {DOOR_PRESETS.map((d) => (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => handleToggleDoor(d.id)}
                          className={`px-2 py-1 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                            doorStates[d.id]
                              ? 'bg-[#FF2B14]/20 border-[#FF2B14] text-white'
                              : 'bg-black border-white/12 text-neutral-400 hover:text-white'
                          }`}
                        >
                          {d.shortLabel}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setDoorStates(createSingleDoorState(null))}
                      className="px-2 py-1 text-xs rounded-lg border border-white/12 text-neutral-300 hover:text-white whitespace-nowrap"
                    >
                      Alles Dicht
                    </button>
                  </div>
                )}

                {sceneMode === 'signaal' && (
                  <div className="space-y-1.5 pb-2 border-b border-white/8">
                    {/* Row 1: Reverse/Forward Motion + PDC Camera View (Beide / Voor / Achter) + Draaicirkel Stuur */}
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <div className="flex items-center gap-1 bg-black border border-white/10 rounded-lg p-0.5">
                        {PARKING_MOTION_OPTIONS.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              setVehicleControls((p) => ({
                                ...p,
                                parkingMotion: opt.id,
                                brakeOverride: false,
                              }))
                            }
                            className={`px-2 py-1 text-[11px] font-semibold rounded transition-colors whitespace-nowrap ${
                              vehicleControls.parkingMotion === opt.id
                                ? 'bg-[#FF2B14] text-white'
                                : 'text-neutral-400 hover:text-white'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center gap-1 bg-black border border-white/10 rounded-lg p-0.5">
                        {PDC_VIEW_OPTIONS.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              setVehicleControls((p) => ({
                                ...p,
                                pdcViewMode: opt.id,
                                parkingMotion:
                                  opt.id === 'front'
                                    ? 'forward'
                                    : opt.id === 'rear'
                                      ? 'reverse'
                                      : p.parkingMotion,
                              }))
                            }
                            className={`px-2 py-1 text-[11px] font-semibold rounded transition-colors whitespace-nowrap ${
                              vehicleControls.pdcViewMode === opt.id
                                ? 'bg-[#FF2B14]/25 border border-[#FF2B14]/80 text-white'
                                : 'text-neutral-400 hover:text-white'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>

                      {/* Live Steering Angle Slider for Predictive Turning Circle */}
                      <div className="flex items-center gap-1.5 bg-black border border-white/10 rounded-lg px-2 py-1">
                        <span className="text-[11px] text-neutral-400 whitespace-nowrap">
                          Stuur
                        </span>
                        <input
                          type="range"
                          min={-30}
                          max={30}
                          step={1}
                          value={-vehicleControls.steerDeg}
                          onChange={(e) =>
                            setVehicleControls((p) => ({
                              ...p,
                              steerDeg: -Number(e.target.value),
                            }))
                          }
                          className="w-20 accent-[#FF2B14] cursor-pointer"
                          aria-label="Draaicirkel stuurhoek"
                        />
                        <span className="font-mono text-[11px] tabular-nums text-neutral-300 w-7 text-right">
                          {vehicleControls.steerDeg}°
                        </span>
                      </div>
                    </div>

                    {/* Row 2: Per-Side PDC Sector Triggers (click buttons OR directly on the 3D PDC zones!) */}
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <div className="flex items-center gap-1 flex-wrap">
                        <span className="text-[11px] text-neutral-400 mr-0.5">
                          {activePdcEnd === 'front' ? 'Voor:' : 'Achter:'}
                        </span>
                        {PDC_SECTORS.map((sec) => {
                          const lvl = signalState[activePdcEnd][sec.id];
                          return (
                            <button
                              key={`${activePdcEnd}-${sec.id}`}
                              type="button"
                              onClick={() =>
                                handleToggleSignalZone(`${activePdcEnd}-${sec.id}`)
                              }
                              className="px-2 py-1 text-[11px] rounded-lg border border-white/12 hover:border-white/35 bg-black flex items-center gap-1 whitespace-nowrap"
                            >
                              <span className="text-neutral-300">{sec.label}</span>
                              <span
                                className="font-mono font-semibold"
                                style={{ color: PDC_LEVEL_META[lvl].hex }}
                              >
                                {PDC_LEVEL_META[lvl].shortLabel}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            setSignalState((prev) => ({
                              ...prev,
                              front: { left: 'uit', center: 'groen', right: 'oranje' },
                              rear: { left: 'rood', center: 'oranje', right: 'uit' },
                            }));
                          }}
                          className="px-2 py-1 text-[11px] rounded-lg border border-[#FF2B14]/50 text-[#FF2B14] hover:bg-[#FF2B14]/15 whitespace-nowrap"
                        >
                          Demo
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            handleSetEndLevel('front', 'uit');
                            handleSetEndLevel('rear', 'uit');
                          }}
                          className="px-2 py-1 text-[11px] rounded-lg border border-white/12 text-neutral-300 hover:text-white whitespace-nowrap"
                        >
                          Wis
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {sceneMode === 'gordels' && (
                  <div className="flex flex-wrap items-center justify-between gap-1.5 pb-2 border-b border-white/8">
                    <div className="flex items-center gap-1 flex-wrap">
                      {SEAT_PRESETS.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => handleToggleSeat(s.id)}
                          className={`px-2 py-1 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                            unfastenedSeats[s.id]
                              ? 'bg-[#FF2B14]/20 border-[#FF2B14] text-white'
                              : 'bg-black border-white/12 text-neutral-400 hover:text-white'
                          }`}
                        >
                          {s.shortLabel}
                        </button>
                      ))}
                    </div>
                    <div className="flex items-center gap-1">
                      {SEATBELT_ZOOM_STYLES.slice(0, 2).map((st) => (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => setSeatbeltZoomStyle(st.id)}
                          className={`px-2 py-1 text-xs rounded-lg border whitespace-nowrap ${
                            seatbeltZoomStyle === st.id
                              ? 'border-[#FF2B14] text-white'
                              : 'border-white/12 text-neutral-400 hover:text-white'
                          }`}
                        >
                          {st.shortLabel}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => setUnfastenedSeats(createAllSeatsState(false))}
                        className="px-2 py-1 text-xs rounded-lg border border-white/12 text-neutral-300 hover:text-white whitespace-nowrap"
                      >
                        Vast
                      </button>
                    </div>
                  </div>
                )}

                {/* Primary Scenario Switcher Grid: clean 2-row 5-col layout in portrait (zero overlapping text!) */}
                <nav
                  className={`grid gap-1.5 ${
                    portraitFrame ? 'grid-cols-5' : 'grid-cols-3 sm:grid-cols-5 lg:grid-cols-9'
                  }`}
                >
                  {scenarioItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = sceneMode === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectScenario(item.id)}
                        className={`min-w-0 flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg text-[11px] font-semibold transition-colors border ${
                          isActive
                            ? 'bg-[#FF2B14]/20 border-[#FF2B14] text-white'
                            : 'bg-transparent border-transparent text-neutral-400 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        <Icon
                          className={`w-3.5 h-3.5 shrink-0 ${
                            isActive ? 'text-[#FF2B14]' : 'text-neutral-500'
                          }`}
                        />
                        <span className="truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>
            ) : dockTab === 'usb' ? (
              /* LIVE USB / CANBUS SIGNAL SIMULATOR: Steering, Headlights, Brakes, Blinkers, Hazards, Footwell LEDs, Music */
              <div className="flex flex-wrap items-center justify-between gap-2">
                {/* 1. Banden & Stuur Links <-> Rechts */}
                <div className="flex items-center gap-1.5 bg-black/70 border border-white/10 rounded-lg px-2 py-1">
                  <span className="text-[11px] font-medium text-neutral-400 whitespace-nowrap">
                    Banden
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setVehicleControls((p) => ({ ...p, steerDeg: 28 }))
                    }
                    className="p-1 rounded hover:bg-white/10 text-neutral-300 hover:text-white"
                    title="Stuur links (A / ←)"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                  <input
                    type="range"
                    min={-30}
                    max={30}
                    step={1}
                    value={-vehicleControls.steerDeg}
                    onChange={(e) =>
                      setVehicleControls((p) => ({
                        ...p,
                        steerDeg: -Number(e.target.value),
                      }))
                    }
                    className="w-20 accent-[#FF2B14] cursor-pointer"
                    aria-label="Stuurhoek banden"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setVehicleControls((p) => ({ ...p, steerDeg: -28 }))
                    }
                    className="p-1 rounded hover:bg-white/10 text-neutral-300 hover:text-white"
                    title="Stuur rechts (D / →)"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  {vehicleControls.steerDeg !== 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setVehicleControls((p) => ({ ...p, steerDeg: 0 }))
                      }
                      className="px-1.5 py-0.5 text-[11px] font-mono text-neutral-400 hover:text-white border border-white/12 rounded"
                    >
                      0°
                    </button>
                  )}
                </div>

                {/* 2. Koplamp Detectie (USB) */}
                <div className="flex items-center gap-0.5 bg-black/70 border border-white/10 rounded-lg p-1">
                  <Lightbulb className="w-3.5 h-3.5 text-neutral-400 mx-1 shrink-0" />
                  {HEADLIGHT_OPTIONS.map((opt) => {
                    const active = vehicleControls.headlightMode === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setVehicleControls((p) => ({
                            ...p,
                            headlightMode: opt.id,
                          }))
                        }
                        className={`px-2 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-[#FF2B14] text-white'
                            : 'text-neutral-400 hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                {/* 3. Rem, Knipperlichten, Alarmlichten & Binnen LEDs */}
                <div className="flex items-center gap-1 flex-wrap">
                  <button
                    type="button"
                    onClick={() =>
                      setVehicleControls((p) => ({
                        ...p,
                        brakeOverride: !p.brakeOverride,
                      }))
                    }
                    className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                      vehicleControls.brakeOverride
                        ? 'bg-[#FF2B14] border-[#FF2B14] text-white'
                        : 'bg-black border-white/12 text-neutral-300 hover:border-[#FF2B14]/60 hover:text-white'
                    }`}
                  >
                    <OctagonAlert className="w-3.5 h-3.5" />
                    <span>Rem</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleTurnSignal('left')}
                    title="Knipperlicht links"
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                      vehicleControls.turnSignalMode === 'left'
                        ? 'bg-amber-500/25 border-amber-400 text-amber-300'
                        : 'bg-black border-white/12 text-neutral-300 hover:text-white'
                    }`}
                  >
                    ← L
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleTurnSignal('right')}
                    title="Knipperlicht rechts"
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                      vehicleControls.turnSignalMode === 'right'
                        ? 'bg-amber-500/25 border-amber-400 text-amber-300'
                        : 'bg-black border-white/12 text-neutral-300 hover:text-white'
                    }`}
                  >
                    R →
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleTurnSignal('hazard')}
                    title="Alarmlichten (4x knipper)"
                    className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                      vehicleControls.turnSignalMode === 'hazard'
                        ? 'bg-[#FF2B14]/25 border-[#FF2B14] text-white'
                        : 'bg-black border-white/12 text-neutral-300 hover:text-white'
                    }`}
                  >
                    <AlertTriangle className="w-3.5 h-3.5 text-[#FF2B14]" />
                    <span>Alarm</span>
                  </button>
                </div>
              </div>
            ) : (
              /* Auto Customization: Kenteken & Car Paint */
              <div className="flex flex-wrap items-center justify-between gap-3 py-0.5">
                <div className="flex items-center gap-2">
                  <CarFront className="w-4 h-4 text-[#FF2B14] shrink-0" />
                  <label className="text-xs text-neutral-400 whitespace-nowrap">
                    Kenteken
                  </label>
                  <input
                    type="text"
                    maxLength={10}
                    value={plateText}
                    onChange={(e) => setPlateText(e.target.value.toUpperCase())}
                    className="w-28 px-2.5 py-1 text-xs font-mono font-semibold uppercase bg-black border border-white/15 focus:border-[#FF2B14] rounded-lg text-white focus:outline-none"
                  />
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <Sliders className="w-3.5 h-3.5 text-neutral-500" />
                  <span className="text-xs text-neutral-400">Lak:</span>
                  {CAR_PAINT_PRESETS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setCarColorHex(p.hex)}
                      title={p.label}
                      className={`w-6 h-6 rounded-md border transition-transform ${
                        carColorHex.toLowerCase() === p.hex.toLowerCase()
                          ? 'border-[#FF2B14] scale-110'
                          : 'border-white/20 hover:scale-105'
                      }`}
                      style={{ backgroundColor: p.hex }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Discreet Restore Handle when Dock is Hidden */}
        {dockCollapsed && (
          <button
            type="button"
            onClick={() => setDockCollapsed(false)}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#070709]/92 border border-white/15 hover:border-[#FF2B14]/65 text-xs font-medium text-neutral-300 hover:text-white transition-colors"
          >
            <ChevronUp className="w-3.5 h-3.5 text-[#FF2B14]" />
            <span>Bediening</span>
          </button>
        )}
      </div>
    </div>
  );
}
