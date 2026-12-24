// Outside Bellmourn's east gate, the one room of the town where anything is met (src/encounters/index.js has the format): his first swing is asked for within a
// minute of the lodge, on lit and level ground. Nothing hostile is ever stood inside the walls.
const RISE = { sp: 'earth' };
export default {
  bellmourn_gate: { why: 'hold: the first fight there is. Off the bridge, one dead man comes up by the old headstone, alone; when he is past the wayside shrine, another under the old tree. Nothing else, and both doors are clear of them',
    foes: [['walker', 19.5, 23, RISE], ['walker', 28.5, 23, { ...RISE, near: 88 }]] },
};
