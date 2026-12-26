// WHO SPEAKS in the castle's scenes (src/castlescenes.js): the name on the slip, the voice (VOX in src/audio.js), the pace and the colours of each; which atlas
// the castle's own folk are in; and what the foes sound like when, for once, they are asked. tall: how high over the feet a slip hangs.
const c = (name, voice, col, rule, dim, o = {}) => ({ name, voice, col, rule, dim, small: dim, ...o });
export const FOLK = { ormolu: 'folk_rival', pomfret: 'folk_rival', pike: 'folk_wander', bettany: 'folk_wander', lark: 'folk_wander', odo: 'folk_wander', harke: 'folk_wander', nell: 'folk_wander', pip: 'folk_house', tallis: 'folk_house', ondine: 'folk_house' };
export const CAST = {
  ormolu: c('LORD ORMOLU', 'ormolu', '#fbeec4', '#d9a633', '#f7d868', { pace: 0.6, small: '#d8c690' }),
  pomfret: c('POMFRET', 'pomfret', '#d9d6cc', '#5d6484', '#9aa2c0', { pace: 0.5 }),
  pike: c('ANSGAR PIKE', 'pike', '#e6dcbc', '#946642', '#cf9a5e'), bettany: c('BETTANY LOCKE', 'bettany', '#d8ecdc', '#2f7a68', '#63bfa2', { pace: 0.66 }), lark: c('CORIN LARK', 'lark', '#f2dce6', '#a43c70', '#e07fae', { tall: 72 }),
  odo: c('SIR ODO THE IMMINENT', 'odo', '#dfe3ee', '#5b6c9c', '#94a8d8', { pace: 0.48 }), harke: c('HARKE', 'harke', '#e8d8c0', '#8a4a2a', '#d08a56'), nell: c('NELL', 'nell', '#e2ead0', '#5c7a34', '#a4c468', { pace: 0.62 }),
  pip: c('PIP', 'pip', '#f6e2c4', '#c8702a', '#f4a45c', { tall: 52, pace: 0.64 }), tallis: c('JORY TALLIS', 'tallis', '#d8d4cc', '#6c6b80', '#a9a8bc', { pace: 0.5 }), ondine: c('ONDINE', 'ondine', '#dcecf4', '#3f7896', '#84bcd8', { pace: 0.46 }),
  pell: c('MASTER PELL', 'pell', '#e8e2cc', '#7a5a34', '#c8a46c', { pace: 0.48 }), archivist: c('THE LAST ARCHIVIST', 'widow', '#c8c4b0', '#5a5648', '#9a9680', { pace: 0.4 }),
  // the lords who will talk before they fight (src/scenes/lords.js): by the area each holds, or by `as` where he is more than one
  caldris: c('CALDRIS, THE RED VOW', 'vow', '#f2d6cc', '#a8242c', '#e0645c', { pace: 0.5 }), hall: c('THE GATEWARDEN', 'gate', '#dcdce8', '#5a608c', '#98a0d0', { pace: 0.5 }), wharf: c('THE SLOUGH HERMIT', 'shell', '#f4dcc0', '#b85a20', '#f0944c', { pace: 0.6 }), tanners: c('THE LANTERN PROVOST', 'provost', '#f4ecc4', '#a07c1c', '#e4bc4c', { pace: 0.5 }),
  dukesrow: c('DUKE ORMOLU', 'duke', '#f4dcf0', '#8a3c94', '#cc7cd4', { pace: 0.5 }), castellan1: c('THE ELDER CASTELLAN', 'twin1', '#e4dcd0', '#8a3a30', '#d07a68', { pace: 0.54 }), castellan2: c('THE YOUNGER CASTELLAN', 'twin2', '#d4dce8', '#3c5c94', '#7ca0dc', { pace: 0.56 }), mirrors: c('THE REFLECTION', 'mirror', '#dcf0f0', '#3c8a90', '#7cccd0'),
  herald1: c('THE RED HERALD', 'cry1', '#f6d8cc', '#b03028', '#ec7460', { pace: 0.6 }), herald2: c('THE GREEN HERALD', 'cry2', '#dcecd0', '#3c7a3c', '#80c078', { pace: 0.58 }), herald3: c('THE BLACK HERALD', 'cry3', '#dcdce0', '#54545c', '#a0a0ac', { pace: 0.6 }),
  gribb: c('GRIBB', 'gribb', '#c8c0a6', '#5a5f82', '#8f98b5', { pace: 0.52 }), velscour: c('LORD VELSCOUR', 'v', '#ee7a55', '#a81d2b', '#d2433a', { pace: 0.6, hot: '#ffb38f' }),   // (from another room)
};
const F = {
  walker: c('THE DEAD MAN', 'corpse', '#c8ccb0', '#5c6b3c', '#98aa68', { pace: 0.44 }), mourner: c('THE WIDOW', 'widow', '#d2ccd8', '#5c4a72', '#9a86b4', { pace: 0.46 }), guard: c('THE DEAD SENTRY', 'corpse', '#c8ccd0', '#5a6478', '#93a0b8', { pace: 0.46 }),
  chorister: c('CHORISTER', 'choir', '#dceaf0', '#4a7a96', '#8ebcd4', { pace: 0.48, tall: 60 }), scribe: c('THE SCRIBE', 'scribe', '#e4dcc4', '#5a4a7a', '#a08cc8', { pace: 0.66 }), homunculus: c('SOMETHING NEW', 'baby', '#f0dcd0', '#a04a3a', '#e08a70', { tall: 36, pace: 0.4 }),
  knitbones: c('KNITBONES', 'bones', '#ece4c8', '#8a7a4a', '#c8b67a', { pace: 0.6 }), hollowplate: c('THE SUIT', 'plate', '#d4dae4', '#5f6c88', '#96a6c8', { pace: 0.5, tall: 66 }), hound: c('THE HOUND', 'beast', '#e0d0bc', '#7a4a2a', '#c08850', { tall: 40 }), doll: c('A DOLL', 'doll', '#f4e4ec', '#a8486c', '#e88cac', { tall: 50, pace: 0.5 }),
  gremlin: c('THE FOREMAN', 'imp', '#e4e4bc', '#7a8a2a', '#b8c860', { tall: 42 }), imp: c('IMP', 'imp', '#f4d4b8', '#b04a1a', '#f08a4a', { tall: 40, pace: 0.62 }), clocksoldier: c('CLOCKWORK SENTRY', 'clock', '#ecdcae', '#946a22', '#d6a848', { tall: 66, pace: 0.7 }),
  turnkey: c('THE TURNKEY', 'corpse', '#d8d0bc', '#6a5a3a', '#ac9868', { pace: 0.5 }), footman: c('THE FOOTMAN', 'pomfret', '#e8dcd4', '#8a2436', '#cc5a64', { pace: 0.5 }), rimescholar: c('THE RIME SCHOLAR', 'pike', '#dcecf4', '#4a7ca4', '#8cc0e4', { pace: 0.52 }),
  halberdier: c('THE TALL ONE', 'plate', '#d8dce8', '#5c6890', '#94a4d0', { tall: 74, pace: 0.56 }), other: c('THE OTHER STRAKER', 'S', '#e2ecf6', '#a81d2b', '#8cc4d2', { pace: 0.5 }), shieldknight: c('THE WIDE ONE', 'odo', '#e4dcd0', '#7a5c4a', '#b8947c', { tall: 66, pace: 0.54 }),
};
export const foeVoice = (kind) => F[kind] || F.walker;
