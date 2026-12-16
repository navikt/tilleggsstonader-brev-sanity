import {
  Divider,
  ListItem,
  ListItemBuilder,
  StructureBuilder,
  StructureResolverContext,
} from 'sanity/structure';

import { Resultat, ResultatTittel, Ytelse, ytelseTittel } from './src/typer';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const structure = (S: StructureBuilder, _context: StructureResolverContext) => {
  const lagYtelsemappe = lagYtelseMappeFunksjon(S);
  const lagTypemappe = lagTypemappeFunksjon(S);

  return S.list()
    .title('Tilleggsstønader brev')
    .items([
      lagYtelsemappe(Ytelse.BARNETILSYN, [
        lagTypemappe(Ytelse.BARNETILSYN, Resultat.INNVILGET),
        lagTypemappe(Ytelse.BARNETILSYN, Resultat.AVSLAG),
        lagTypemappe(Ytelse.BARNETILSYN, Resultat.FRITTSTAENDE),
        lagTypemappe(Ytelse.BARNETILSYN, Resultat.REVURDERING),
        lagTypemappe(Ytelse.BARNETILSYN, Resultat.OPPHOR),
      ]),
      lagYtelsemappe(Ytelse.LAREMIDLER, [
        lagTypemappe(Ytelse.LAREMIDLER, Resultat.INNVILGET),
        lagTypemappe(Ytelse.LAREMIDLER, Resultat.AVSLAG),
        lagTypemappe(Ytelse.LAREMIDLER, Resultat.FRITTSTAENDE),
        lagTypemappe(Ytelse.LAREMIDLER, Resultat.REVURDERING),
        lagTypemappe(Ytelse.LAREMIDLER, Resultat.OPPHOR),
      ]),
      lagYtelsemappe(Ytelse.BOUTGIFTER, [
        lagTypemappe(Ytelse.BOUTGIFTER, Resultat.INNVILGET),
        lagTypemappe(Ytelse.BOUTGIFTER, Resultat.AVSLAG),
        lagTypemappe(Ytelse.BOUTGIFTER, Resultat.FRITTSTAENDE),
        lagTypemappe(Ytelse.BOUTGIFTER, Resultat.REVURDERING),
        lagTypemappe(Ytelse.BOUTGIFTER, Resultat.OPPHOR),
      ]),
      lagYtelsemappe(Ytelse.DAGLIG_REISE_TSO, [
        lagTypemappe(Ytelse.DAGLIG_REISE_TSO, Resultat.INNVILGET),
        lagTypemappe(Ytelse.DAGLIG_REISE_TSO, Resultat.AVSLAG),
        lagTypemappe(Ytelse.DAGLIG_REISE_TSO, Resultat.FRITTSTAENDE),
        lagTypemappe(Ytelse.DAGLIG_REISE_TSO, Resultat.REVURDERING),
        lagTypemappe(Ytelse.DAGLIG_REISE_TSO, Resultat.OPPHOR),
      ]),
      lagYtelsemappe(Ytelse.REISE_TIL_SAMLING_TSO, [
        lagTypemappe(Ytelse.REISE_TIL_SAMLING_TSO, Resultat.INNVILGET),
        lagTypemappe(Ytelse.REISE_TIL_SAMLING_TSO, Resultat.AVSLAG),
        lagTypemappe(Ytelse.REISE_TIL_SAMLING_TSO, Resultat.FRITTSTAENDE),
        lagTypemappe(Ytelse.REISE_TIL_SAMLING_TSO, Resultat.REVURDERING),
        lagTypemappe(Ytelse.REISE_TIL_SAMLING_TSO, Resultat.OPPHOR),
      ]),
      lagYtelsemappe(Ytelse.FLYTTING_TSO, [
        lagTypemappe(Ytelse.FLYTTING_TSO, Resultat.INNVILGET),
        lagTypemappe(Ytelse.FLYTTING_TSO, Resultat.AVSLAG),
        lagTypemappe(Ytelse.FLYTTING_TSO, Resultat.FRITTSTAENDE),
        lagTypemappe(Ytelse.FLYTTING_TSO, Resultat.REVURDERING),
        lagTypemappe(Ytelse.FLYTTING_TSO, Resultat.OPPHOR),
      ]),
      lagYtelsemappe(Ytelse.REISE_OPPSTART_AVSLUTNING_HJEMREISER_TSO, [
        lagTypemappe(Ytelse.REISE_OPPSTART_AVSLUTNING_HJEMREISER_TSO, Resultat.INNVILGET),
        lagTypemappe(Ytelse.REISE_OPPSTART_AVSLUTNING_HJEMREISER_TSO, Resultat.AVSLAG),
        lagTypemappe(Ytelse.REISE_OPPSTART_AVSLUTNING_HJEMREISER_TSO, Resultat.FRITTSTAENDE),
        lagTypemappe(Ytelse.REISE_OPPSTART_AVSLUTNING_HJEMREISER_TSO, Resultat.REVURDERING),
        lagTypemappe(Ytelse.REISE_OPPSTART_AVSLUTNING_HJEMREISER_TSO, Resultat.OPPHOR),
      ]),
      S.divider(),
      lagYtelsemappe(Ytelse.DAGLIG_REISE_TSR, [
        lagTypemappe(Ytelse.DAGLIG_REISE_TSR, Resultat.INNVILGET),
        lagTypemappe(Ytelse.DAGLIG_REISE_TSR, Resultat.AVSLAG),
        lagTypemappe(Ytelse.DAGLIG_REISE_TSR, Resultat.FRITTSTAENDE),
        lagTypemappe(Ytelse.DAGLIG_REISE_TSR, Resultat.REVURDERING),
        lagTypemappe(Ytelse.DAGLIG_REISE_TSR, Resultat.OPPHOR),
      ]),
      lagYtelsemappe(Ytelse.REISE_TIL_SAMLING_TSR, [
        lagTypemappe(Ytelse.REISE_TIL_SAMLING_TSR, Resultat.INNVILGET),
        lagTypemappe(Ytelse.REISE_TIL_SAMLING_TSR, Resultat.AVSLAG),
        lagTypemappe(Ytelse.REISE_TIL_SAMLING_TSR, Resultat.FRITTSTAENDE),
        lagTypemappe(Ytelse.REISE_TIL_SAMLING_TSR, Resultat.REVURDERING),
        lagTypemappe(Ytelse.REISE_TIL_SAMLING_TSR, Resultat.OPPHOR),
      ]),
      lagYtelsemappe(Ytelse.FLYTTING_TSR, [
        lagTypemappe(Ytelse.FLYTTING_TSR, Resultat.INNVILGET),
        lagTypemappe(Ytelse.FLYTTING_TSR, Resultat.AVSLAG),
        lagTypemappe(Ytelse.FLYTTING_TSR, Resultat.FRITTSTAENDE),
        lagTypemappe(Ytelse.FLYTTING_TSR, Resultat.REVURDERING),
        lagTypemappe(Ytelse.FLYTTING_TSR, Resultat.OPPHOR),
      ]),
      lagYtelsemappe(Ytelse.REISE_OPPSTART_AVSLUTNING_HJEMREISER_TSR, [
        lagTypemappe(Ytelse.REISE_OPPSTART_AVSLUTNING_HJEMREISER_TSR, Resultat.INNVILGET),
        lagTypemappe(Ytelse.REISE_OPPSTART_AVSLUTNING_HJEMREISER_TSR, Resultat.AVSLAG),
        lagTypemappe(Ytelse.REISE_OPPSTART_AVSLUTNING_HJEMREISER_TSR, Resultat.FRITTSTAENDE),
        lagTypemappe(Ytelse.REISE_OPPSTART_AVSLUTNING_HJEMREISER_TSR, Resultat.REVURDERING),
        lagTypemappe(Ytelse.REISE_OPPSTART_AVSLUTNING_HJEMREISER_TSR, Resultat.OPPHOR),
      ]),
      lagYtelsemappe(Ytelse.REISE_ARBEID, [
        lagTypemappe(Ytelse.REISE_ARBEID, Resultat.INNVILGET),
        lagTypemappe(Ytelse.REISE_ARBEID, Resultat.AVSLAG),
        lagTypemappe(Ytelse.REISE_ARBEID, Resultat.FRITTSTAENDE),
        lagTypemappe(Ytelse.REISE_ARBEID, Resultat.REVURDERING),
        lagTypemappe(Ytelse.REISE_ARBEID, Resultat.OPPHOR),
      ]),
      S.divider(),
      lagYtelsemappe(Ytelse.FELLES, [lagTypemappe(Ytelse.FELLES, Resultat.FRITTSTAENDE)]),
      S.divider(),
      ...S.documentTypeListItems().filter((listItem) =>
        ['delmal', 'variabel', 'valgfelt', 'tekst'].includes(listItem.getId() || ''),
      ),
    ]);
};

const lagTypemappeFunksjon =
  (S: StructureBuilder) =>
  (ytelse: Ytelse, resultat: Resultat): ListItemBuilder =>
    S.listItem()
      .title(ResultatTittel[resultat])
      .child(S.documentTypeList(`${ytelse}_${resultat}`).title(ResultatTittel[resultat]));

const lagYtelseMappeFunksjon =
  (S: StructureBuilder) => (ytelse: Ytelse, items: (ListItemBuilder | ListItem | Divider)[]) =>
    S.listItem()
      .title(ytelseTittel[ytelse])
      .child(S.list().title(ytelseTittel[ytelse]).items(items));
