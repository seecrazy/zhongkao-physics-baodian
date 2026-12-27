import { soundLightDiagrams } from './sound-light';
import { heatDiagrams } from './heat';
import { densityDiagrams } from './density';
import { motionDiagrams } from './motion';
import { pressureDiagrams } from './pressure';
import { machinesDiagrams } from './machines';
import { electricityDiagrams } from './electricity';
import { experimentDiagrams } from './electricity-experiment';
import { powerHomeDiagrams } from './electricity-power';
import { electromagnetismDiagrams } from './electromagnetism';
import { electromagnetDiagrams } from './electromagnet';
import type { DiagramDef } from './types';

export type { DiagramDef } from './types';

export const DIAGRAMS: Record<string, DiagramDef> = {
  ...soundLightDiagrams,
  ...heatDiagrams,
  ...densityDiagrams,
  ...motionDiagrams,
  ...pressureDiagrams,
  ...machinesDiagrams,
  ...electricityDiagrams,
  ...experimentDiagrams,
  ...powerHomeDiagrams,
  ...electromagnetismDiagrams,
  ...electromagnetDiagrams,
};
