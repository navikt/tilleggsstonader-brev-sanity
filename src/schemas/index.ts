import Delmal from './delmal';
import Fritekstområde from './felter/fritekst';
import Variabel from './felter/variabel';
import Tekst from './tekst';
import Valgfelt from './valgfelt';
import { barnetilsyn } from './ytelse/barnetilsyn';
import { boutgifter } from './ytelse/boutgifter';
import { dagligReiseTSO } from './ytelse/dagligReiseTSO';
import { dagligReiseTSR } from './ytelse/dagligReiseTSR';
import { felles } from './ytelse/felles';
import { flyttingTSO } from './ytelse/flyttingTSO';
import { flyttingTSR } from './ytelse/flyttingTSR';
import { laremidler } from './ytelse/laremidler';
import { reiseArbeid } from './ytelse/reiseArbeid';
import { reiseOppstartAvslutningHjemreiserTSO } from './ytelse/reiseOppstartAvslutningHjemreiserTSO';
import { reiseOppstartAvslutningHjemreiserTSR } from './ytelse/reiseOppstartAvslutningHjemreiserTSR';
import { reiseTilSamlingTSO } from './ytelse/reiseTilSamlingTSO';
import { reiseTilSamlingTSR } from './ytelse/reiseTilSamlingTSR';

export const schemaTypes = [
  ...barnetilsyn(),
  ...laremidler(),
  ...boutgifter(),
  ...dagligReiseTSO(),
  ...dagligReiseTSR(),
  ...reiseTilSamlingTSO(),
  ...reiseTilSamlingTSR(),
  ...flyttingTSO(),
  ...flyttingTSR(),
  ...reiseOppstartAvslutningHjemreiserTSO(),
  ...reiseOppstartAvslutningHjemreiserTSR(),
  ...reiseArbeid(),
  ...felles(),
  Delmal,
  Fritekstområde,
  Tekst,
  Variabel,
  Valgfelt,
];
