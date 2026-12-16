import { Resultat, Ytelse } from '../../typer';
import mal from '../mal';

export const reiseArbeid = () => {
  const malForStønad = mal(Ytelse.REISE_ARBEID);

  return [
    malForStønad(Resultat.INNVILGET),
    malForStønad(Resultat.AVSLAG),
    malForStønad(Resultat.FRITTSTAENDE),
    malForStønad(Resultat.REVURDERING),
    malForStønad(Resultat.OPPHOR),
  ];
};
