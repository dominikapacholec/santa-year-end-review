import airplaneTakeoff from '@iconify-icons/ph/airplane-takeoff';
import arrowsSplit from '@iconify-icons/ph/arrows-split';
import batteryWarning from '@iconify-icons/ph/battery-warning';
import bellRinging from '@iconify-icons/ph/bell-ringing';
import broom from '@iconify-icons/ph/broom';
import calendarCheck from '@iconify-icons/ph/calendar-check';
import carrot from '@iconify-icons/ph/carrot';
import checkCircle from '@iconify-icons/ph/check-circle';
import clipboardText from '@iconify-icons/ph/clipboard-text';
import cloudSnow from '@iconify-icons/ph/cloud-snow';
import coffee from '@iconify-icons/ph/coffee';
import compass from '@iconify-icons/ph/compass';
import confetti from '@iconify-icons/ph/confetti';
import cookie from '@iconify-icons/ph/cookie';
import detective from '@iconify-icons/ph/detective';
import flagChecked from '@iconify-icons/ph/flag-checkered';
import gift from '@iconify-icons/ph/gift';
import handCoins from '@iconify-icons/ph/hand-coins';
import heart from '@iconify-icons/ph/heart';
import hourglass from '@iconify-icons/ph/hourglass';
import lightbulb from '@iconify-icons/ph/lightbulb';
import listChecks from '@iconify-icons/ph/list-checks';
import magnifyingGlass from '@iconify-icons/ph/magnifying-glass';
import moonStars from '@iconify-icons/ph/moon-stars';
import packageIcon from '@iconify-icons/ph/package';
import pauseCircle from '@iconify-icons/ph/pause-circle';
import question from '@iconify-icons/ph/question';
import scales from '@iconify-icons/ph/scales';
import sealCheck from '@iconify-icons/ph/seal-check';
import siren from '@iconify-icons/ph/siren';
import snowflake from '@iconify-icons/ph/snowflake';
import sparkle from '@iconify-icons/ph/sparkle';
import star from '@iconify-icons/ph/star';
import thermometerCold from '@iconify-icons/ph/thermometer-cold';
import treeEvergreen from '@iconify-icons/ph/tree-evergreen';
import usersThree from '@iconify-icons/ph/users-three';
import warningCircle from '@iconify-icons/ph/warning-circle';
import { defineIcons } from '@workflowbuilder/sdk';

/**
 * Every icon the diagram, palette and app chrome name. Only these are
 * bundled; the SDK shows a question mark for an unknown name.
 */
export const appIcons = defineIcons({
  AirplaneTakeoff: airplaneTakeoff,
  ArrowsSplit: arrowsSplit,
  BatteryWarning: batteryWarning,
  BellRinging: bellRinging,
  Broom: broom,
  CalendarCheck: calendarCheck,
  Carrot: carrot,
  CheckCircle: checkCircle,
  ClipboardText: clipboardText,
  CloudSnow: cloudSnow,
  Coffee: coffee,
  Compass: compass,
  Confetti: confetti,
  Cookie: cookie,
  Detective: detective,
  FlagCheckered: flagChecked,
  Gift: gift,
  HandCoins: handCoins,
  Heart: heart,
  Hourglass: hourglass,
  Lightbulb: lightbulb,
  ListChecks: listChecks,
  MagnifyingGlass: magnifyingGlass,
  MoonStars: moonStars,
  Package: packageIcon,
  PauseCircle: pauseCircle,
  Question: question,
  Scales: scales,
  SealCheck: sealCheck,
  Siren: siren,
  Snowflake: snowflake,
  Sparkle: sparkle,
  Star: star,
  ThermometerCold: thermometerCold,
  TreeEvergreen: treeEvergreen,
  UsersThree: usersThree,
  WarningCircle: warningCircle,
});

declare module '@workflowbuilder/sdk' {
  interface Register {
    icons: typeof appIcons;
  }
}

export type AppIconName = keyof typeof appIcons;
