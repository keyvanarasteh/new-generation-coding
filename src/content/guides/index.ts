import { problem } from './problem';
import { logic } from './logic';
import { foundations } from './foundations';
import { workshops } from './workshops';
import { plannedCoding } from './planned-coding';
import { verification } from './verification';
import { projects } from './projects';
import { continuationGuides } from '../expansion/continuation-guides';
import { expandedGuides } from '../expansion/guides';

export const guides = {
  ...problem,
  ...logic,
  ...foundations,
  ...workshops,
  ...plannedCoding,
  ...verification,
  ...projects,
  ...expandedGuides,
  ...continuationGuides,
};
