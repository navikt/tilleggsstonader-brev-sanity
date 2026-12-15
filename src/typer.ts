export enum DokumentNavn {
  DELMAL = 'delmal',
  DELMAL_REFERANSE = 'delmalReferanse',
  FRITEKST = 'fritekst',
  MAL = 'mal',
  TEKST = 'tekst',
  VALGFELT = 'valgfelt',
  VALGFELT_REFERANSE = 'valgfeltReferanse',
  VARIABEL = 'variabel',
}

export enum FeltNavn {
  TEKNISK_NAVN = 'tekniskNavn',
  VISNINGSNAVN = 'visningsnavn',
}

export enum SanityTyper {
  STRING = 'string',
  REFERENCE = 'reference',
  BOOLEAN = 'boolean',
  OBJECT = 'object',
  ARRAY = 'array',
  BLOCK = 'block',
  DOCUMENT = 'document',
}

export enum Ytelse {
  BARNETILSYN = 'BARNETILSYN',
  LAREMIDLER = 'LAREMIDLER',
  BOUTGIFTER = 'BOUTGIFTER',
  DAGLIG_REISE_TSO = 'DAGLIG_REISE_TSO',
  DAGLIG_REISE_TSR = 'DAGLIG_REISE_TSR',
  REISE_TIL_SAMLING_TSO = 'REISE_TIL_SAMLING_TSO',
  REISE_TIL_SAMLING_TSR = 'REISE_TIL_SAMLING_TSR',
  FLYTTING_TSO = 'FLYTTING_TSO',
  FLYTTING_TSR = 'FLYTTING_TSR',
  REISE_OPPSTART_AVSLUTNING_HJEMREISER_TSO = 'REISE_OPPSTART_AVSLUTNING_HJEMREISER_TSO',
  REISE_OPPSTART_AVSLUTNING_HJEMREISER_TSR = 'REISE_OPPSTART_AVSLUTNING_HJEMREISER_TSR',
  REISE_ARBEID = 'REISE_ARBEID',
  FELLES = 'FELLES',
}

export const ytelseTittel: Record<Ytelse, string> = {
  BARNETILSYN: 'Barnetilsyn',
  LAREMIDLER: 'Læremidler',
  BOUTGIFTER: 'Boutgifter',
  DAGLIG_REISE_TSO: 'Daglige reiser folketrygdloven',
  DAGLIG_REISE_TSR: 'Daglige reiser arbeidsmarkedsloven',
  REISE_TIL_SAMLING_TSO: 'Reise til samling folketrygdloven',
  REISE_TIL_SAMLING_TSR: 'Reise til samling arbeidsmarkedsloven',
  FLYTTING_TSO: 'Flytting folketrygdloven',
  FLYTTING_TSR: 'Flytting arbeidsmarkedsloven',
  REISE_OPPSTART_AVSLUTNING_HJEMREISER_TSO: 'Reise oppstart/avslutning/hjemreiser folketrygdloven',
  REISE_OPPSTART_AVSLUTNING_HJEMREISER_TSR:
    'Reise oppstart/avslutning/hjemreiser arbeidsmarkedsloven',
  REISE_ARBEID: 'Reise for å komme i arbeid',
  FELLES: 'Felles',
};

export enum Resultat {
  INNVILGET = 'INNVILGET',
  AVSLAG = 'AVSLAG',
  FRITTSTAENDE = 'FRITTSTAENDE',
  REVURDERING = 'REVURDERING',
  OPPHOR = 'OPPHOR',
}

export const ResultatTittel: Record<Resultat, string> = {
  INNVILGET: 'Invilgelse',
  AVSLAG: 'Avslag',
  FRITTSTAENDE: 'Frittstående brev',
  REVURDERING: 'Revurdering',
  OPPHOR: 'Opphør',
};
