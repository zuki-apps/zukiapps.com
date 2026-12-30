import type { LucideIcon } from 'lucide-react';
import {
  Binary,
  Compass,
  FolderTree,
  Flame,
  Gamepad2,
  Grid3X3,
  History,
  Layers,
  LayoutGrid,
  Lightbulb,
  LineChart,
  Lock,
  Map as MapIcon,
  MapPinned,
  Music,
  Share2,
  Shield,
  Sparkles,
  Target,
  Timer,
  Trophy,
  Users,
  Megaphone,
  CalendarClock,
  Hash,
  Puzzle,
  Volume2,
  Wand2,
  Palette,
  ImageIcon,
  Contact,
  Wifi,
  PenLine,
  Flag,
  Camera,
  ScanSearch,
  WifiOff,
} from 'lucide-react';

export type CarouselFeatureCell = {
  Icon: LucideIcon;
  labelKey: string;
  cellClass: string;
  iconClassName: string;
};

export function getCarouselFeatureCells(appId: string): CarouselFeatureCell[] | null {
  switch (appId) {
    case 'zulist':
      return [
        {
          Icon: Users,
          labelKey: 'zulist.features.realtime',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-blue-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-blue-500/50 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-blue-400 mb-2',
        },
        {
          Icon: Wifi,
          labelKey: 'zulist.features.offline',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-blue-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-blue-500/50 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-blue-400 mb-2',
        },
        {
          Icon: Sparkles,
          labelKey: 'zulist.features.smart',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-blue-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-blue-500/50 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-blue-400 mb-2',
        },
      ];
    case 'hush-gallery':
      return [
        {
          Icon: Shield,
          labelKey: 'hushGallery.features.privacy',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-purple-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-purple-500/50 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-purple-400 mb-2',
        },
        {
          Icon: Lock,
          labelKey: 'hushGallery.features.secure',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-purple-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-purple-500/50 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-purple-400 mb-2',
        },
        {
          Icon: FolderTree,
          labelKey: 'hushGallery.features.organized',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-purple-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-purple-500/50 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-purple-400 mb-2',
        },
      ];
    case 'whistle-camera':
      return [
        {
          Icon: Volume2,
          labelKey: 'whistleCamera.features.handsFree',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-amber-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-amber-500/50 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-amber-400 mb-2',
        },
        {
          Icon: Target,
          labelKey: 'whistleCamera.features.calibration',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-amber-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-amber-500/50 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-amber-400 mb-2',
        },
        {
          Icon: Sparkles,
          labelKey: 'whistleCamera.features.widgets',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-amber-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-amber-500/50 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-amber-400 mb-2',
        },
      ];
    case 'power-interval-timer':
      return [
        {
          Icon: Timer,
          labelKey: 'powerIntervalTimer.features.configurable',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-orange-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-orange-500/50 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-orange-400 mb-2',
        },
        {
          Icon: Timer,
          labelKey: 'powerIntervalTimer.features.display',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-orange-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-orange-500/50 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-orange-400 mb-2',
        },
        {
          Icon: Timer,
          labelKey: 'powerIntervalTimer.features.offline',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-orange-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-orange-500/50 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-orange-400 mb-2',
        },
      ];
    case 'bit-scope':
      return [
        {
          Icon: Binary,
          labelKey: 'bitScope.features.bitEditor',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-cyan-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-cyan-500/50 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-cyan-400 mb-2',
        },
        {
          Icon: Binary,
          labelKey: 'bitScope.features.formats',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-cyan-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-cyan-500/50 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-cyan-400 mb-2',
        },
        {
          Icon: Binary,
          labelKey: 'bitScope.features.bases',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-cyan-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-cyan-500/50 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-cyan-400 mb-2',
        },
      ];
    case 'sudoku-puzzle':
      return [
        {
          Icon: Grid3X3,
          labelKey: 'sudokuPuzzle.features.difficulty',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-teal-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-teal-500/50 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-teal-400 mb-2',
        },
        {
          Icon: Grid3X3,
          labelKey: 'sudokuPuzzle.features.gameplay',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-teal-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-teal-500/50 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-teal-400 mb-2',
        },
        {
          Icon: Grid3X3,
          labelKey: 'sudokuPuzzle.features.offline',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-teal-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-teal-500/50 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-teal-400 mb-2',
        },
      ];
    case 'tempo-lab-pro':
      return [
        {
          Icon: Music,
          labelKey: 'tempoLabPro.features.tempoPitch',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-violet-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-violet-500/50 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-violet-400 mb-2',
        },
        {
          Icon: Music,
          labelKey: 'tempoLabPro.features.tapTempo',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-violet-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-violet-500/50 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-violet-400 mb-2',
        },
        {
          Icon: Music,
          labelKey: 'tempoLabPro.features.export',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-violet-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-violet-500/50 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-violet-400 mb-2',
        },
      ];
    case 'football-trivia':
      return [
        {
          Icon: Trophy,
          labelKey: 'footballTrivia.features.categories',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-blue-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-sky-500/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-sky-300 mb-2',
        },
        {
          Icon: Trophy,
          labelKey: 'footballTrivia.features.difficulty',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-slate-500/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-slate-400/50 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-slate-200 mb-2',
        },
        {
          Icon: Trophy,
          labelKey: 'footballTrivia.features.stats',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-blue-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-sky-500/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-sky-300 mb-2',
        },
      ];
    case 'fun-facts-trivia':
      return [
        {
          Icon: Lightbulb,
          labelKey: 'funFactsTrivia.features.categories',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-amber-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-amber-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-amber-300 mb-2',
        },
        {
          Icon: Lightbulb,
          labelKey: 'funFactsTrivia.features.gameplay',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-amber-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-amber-400/40 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-amber-200 mb-2',
        },
        {
          Icon: Lightbulb,
          labelKey: 'funFactsTrivia.features.extras',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-amber-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-amber-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-amber-300 mb-2',
        },
      ];
    case 'track-ledger':
      return [
        {
          Icon: MapPinned,
          labelKey: 'trackLedger.features.gnss',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-cyan-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-cyan-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-cyan-300 mb-2',
        },
        {
          Icon: Share2,
          labelKey: 'trackLedger.features.export',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-cyan-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-cyan-400/40 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-cyan-200 mb-2',
        },
        {
          Icon: MapIcon,
          labelKey: 'trackLedger.features.map',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-cyan-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-cyan-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-cyan-300 mb-2',
        },
      ];
    case 'noise-meter-shusher':
      return [
        {
          Icon: Volume2,
          labelKey: 'noiseMeterShusher.features.meter',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-violet-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-violet-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-violet-300 mb-2',
        },
        {
          Icon: History,
          labelKey: 'noiseMeterShusher.features.history',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-violet-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-violet-400/40 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-fuchsia-200 mb-2',
        },
        {
          Icon: LineChart,
          labelKey: 'noiseMeterShusher.features.premium',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-violet-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-violet-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-violet-300 mb-2',
        },
      ];
    case 'paratrooper-blitz':
      return [
        {
          Icon: Gamepad2,
          labelKey: 'paratrooperBlitz.features.modes',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-orange-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-orange-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-orange-300 mb-2',
        },
        {
          Icon: Target,
          labelKey: 'paratrooperBlitz.features.action',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-orange-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-orange-400/40 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-amber-200 mb-2',
        },
        {
          Icon: Trophy,
          labelKey: 'paratrooperBlitz.features.social',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-orange-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-orange-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-orange-300 mb-2',
        },
      ];
    case 'zuli-collage':
      return [
        {
          Icon: Layers,
          labelKey: 'zuliCollage.features.layouts',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-pink-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-pink-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-pink-300 mb-2',
        },
        {
          Icon: Palette,
          labelKey: 'zuliCollage.features.filters',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-pink-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-pink-400/40 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-pink-200 mb-2',
        },
        {
          Icon: Shield,
          labelKey: 'zuliCollage.features.private',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-pink-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-pink-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-pink-300 mb-2',
        },
      ];
    case 'geo-calc':
      return [
        {
          Icon: Compass,
          labelKey: 'geoCalc.features.converter',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-amber-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-amber-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-amber-300 mb-2',
        },
        {
          Icon: MapPinned,
          labelKey: 'geoCalc.features.distance',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-amber-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-amber-400/40 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-amber-200 mb-2',
        },
        {
          Icon: Wifi,
          labelKey: 'geoCalc.features.offline',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-amber-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-amber-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-amber-300 mb-2',
        },
      ];
    case 'timesince':
      return [
        {
          Icon: Flame,
          labelKey: 'timeSince.features.streaks',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-orange-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-orange-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-orange-300 mb-2',
        },
        {
          Icon: Target,
          labelKey: 'timeSince.features.goals',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-orange-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-orange-400/40 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-amber-200 mb-2',
        },
        {
          Icon: LayoutGrid,
          labelKey: 'timeSince.features.widgets',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-orange-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-orange-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-orange-300 mb-2',
        },
      ];
    case 'eventtick':
      return [
        {
          Icon: CalendarClock,
          labelKey: 'eventTick.features.countdown',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-sky-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-sky-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-sky-300 mb-2',
        },
        {
          Icon: LayoutGrid,
          labelKey: 'eventTick.features.widgets',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-sky-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-sky-400/40 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-sky-200 mb-2',
        },
        {
          Icon: Sparkles,
          labelKey: 'eventTick.features.styles',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-sky-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-sky-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-sky-300 mb-2',
        },
      ];
    case 'tally-nudge':
      return [
        {
          Icon: Hash,
          labelKey: 'tallyNudge.features.tap',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-emerald-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-emerald-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-emerald-300 mb-2',
        },
        {
          Icon: Target,
          labelKey: 'tallyNudge.features.targets',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-emerald-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-emerald-400/40 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-teal-200 mb-2',
        },
        {
          Icon: Volume2,
          labelKey: 'tallyNudge.features.premium',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-emerald-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-emerald-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-emerald-300 mb-2',
        },
      ];
    case 'blockiva':
      return [
        {
          Icon: Puzzle,
          labelKey: 'blockiva.features.rules',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-amber-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-amber-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-amber-300 mb-2',
        },
        {
          Icon: LayoutGrid,
          labelKey: 'blockiva.features.difficulty',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-amber-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-amber-400/40 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-amber-200 mb-2',
        },
        {
          Icon: Sparkles,
          labelKey: 'blockiva.features.combo',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-amber-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-amber-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-amber-300 mb-2',
        },
      ];
    case 'photo-stamp':
      return [
        {
          Icon: ImageIcon,
          labelKey: 'photoStamp.features.gallery',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-teal-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-teal-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-teal-300 mb-2',
        },
        {
          Icon: MapPinned,
          labelKey: 'photoStamp.features.metadata',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-teal-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-teal-400/40 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-emerald-200 mb-2',
        },
        {
          Icon: Sparkles,
          labelKey: 'photoStamp.features.export',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-teal-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-teal-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-teal-300 mb-2',
        },
      ];
    case 'contacts-toolbox':
      return [
        {
          Icon: Contact,
          labelKey: 'contactsToolbox.features.scan',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-violet-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-violet-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-violet-300 mb-2',
        },
        {
          Icon: Sparkles,
          labelKey: 'contactsToolbox.features.preview',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-violet-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-violet-400/40 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-fuchsia-200 mb-2',
        },
        {
          Icon: Shield,
          labelKey: 'contactsToolbox.features.private',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-violet-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-violet-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-violet-300 mb-2',
        },
      ];
    case 'ztl-guard':
      return [
        {
          Icon: MapPinned,
          labelKey: 'ztlGuard.features.map',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-orange-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-orange-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-orange-300 mb-2',
        },
        {
          Icon: Compass,
          labelKey: 'ztlGuard.features.alerts',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-orange-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-orange-400/40 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-amber-200 mb-2',
        },
        {
          Icon: Shield,
          labelKey: 'ztlGuard.features.private',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-orange-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-orange-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-orange-300 mb-2',
        },
      ];
    case 'coloring-my-photo':
      return [
        {
          Icon: Palette,
          labelKey: 'coloringMyPhoto.features.onDevice',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-rose-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-rose-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-rose-300 mb-2',
        },
        {
          Icon: Sparkles,
          labelKey: 'coloringMyPhoto.features.detail',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-rose-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-rose-400/40 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-pink-200 mb-2',
        },
        {
          Icon: Share2,
          labelKey: 'coloringMyPhoto.features.share',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-rose-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-rose-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-rose-300 mb-2',
        },
      ];
    case 'toldya':
      return [
        {
          Icon: Megaphone,
          labelKey: 'toldya.features.predictions',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-emerald-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-emerald-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-emerald-300 mb-2',
        },
        {
          Icon: Users,
          labelKey: 'toldya.features.arena',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-emerald-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-emerald-400/40 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-teal-200 mb-2',
        },
        {
          Icon: Share2,
          labelKey: 'toldya.features.share',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-emerald-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-emerald-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-emerald-300 mb-2',
        },
      ];
    case 'questivo':
      return [
        {
          Icon: Flag,
          labelKey: 'questivo.features.codes',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-violet-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-violet-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-violet-300 mb-2',
        },
        {
          Icon: MapPinned,
          labelKey: 'questivo.features.missions',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-violet-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-violet-400/40 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-fuchsia-200 mb-2',
        },
        {
          Icon: Users,
          labelKey: 'questivo.features.host',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-violet-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-violet-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-violet-300 mb-2',
        },
      ];
    case 'drawingpilot':
      return [
        {
          Icon: Camera,
          labelKey: 'drawingPilot.features.trace',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-cyan-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-cyan-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-cyan-300 mb-2',
        },
        {
          Icon: PenLine,
          labelKey: 'drawingPilot.features.lineArt',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-cyan-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-cyan-400/40 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-sky-200 mb-2',
        },
        {
          Icon: Shield,
          labelKey: 'drawingPilot.features.private',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-cyan-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-cyan-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-cyan-300 mb-2',
        },
      ];
    case 'trickyrooms':
      return [
        {
          Icon: ScanSearch,
          labelKey: 'trickyRooms.features.spot',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-emerald-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-emerald-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-emerald-300 mb-2',
        },
        {
          Icon: LayoutGrid,
          labelKey: 'trickyRooms.features.halls',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-emerald-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-emerald-400/40 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-teal-200 mb-2',
        },
        {
          Icon: WifiOff,
          labelKey: 'trickyRooms.features.offline',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-emerald-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-emerald-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-emerald-300 mb-2',
        },
      ];
    case 'triggerlab':
      return [
        {
          Icon: Timer,
          labelKey: 'triggerLab.features.precise',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-cyan-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-cyan-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-cyan-300 mb-2',
        },
        {
          Icon: Volume2,
          labelKey: 'triggerLab.features.sound',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-cyan-600/30 shadow-lg hover:shadow-xl hover:scale-105 hover:border-cyan-400/40 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-sky-200 mb-2',
        },
        {
          Icon: Shield,
          labelKey: 'triggerLab.features.private',
          cellClass:
            'flex flex-col items-center p-4 bg-gradient-to-br from-indigo-950/65 to-slate-950/85 rounded-xl border-2 border-cyan-600/35 shadow-lg hover:shadow-xl hover:scale-105 hover:border-cyan-400/45 transition-all duration-300',
          iconClassName: 'w-8 h-8 text-cyan-300 mb-2',
        },
      ];
    default:
      return null;
  }
}
