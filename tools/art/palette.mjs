// Master palette. Every ramp runs dark -> light and shifts hue as it climbs: shadows lean to plum and
// night blue, lights lean warm (torch, skin) or to the cold teal of the moon.
import { ramp, C } from './px.mjs';

export const INK = C('#140d1f');

export const HERO = {
  skin: ramp('#6e3440', '#a85c4e', '#d88f6a', '#f4c097', '#ffe3c6'),
  hair: ramp('#3a1218', '#6d2318', '#a8431f', '#d8702c', '#f6a650'),
  buzz: ramp('#2c1f2b', '#46323f', '#62495a'),
  coat: ramp('#0a1520', '#0f2733', '#17404b', '#226169', '#3c8d8a', '#7fc4b4'),
  lining: ramp('#2a0f24', '#4a1836', '#742746'),
  scarf: ramp('#24103f', '#3f1b6e', '#6a30a6', '#9a57d8', '#c995ff'),
  shirt: ramp('#5e6a92', '#98a4c6', '#d3daee', '#fbfcff'),
  trouser: ramp('#110f1c', '#1d1b2f', '#2e2b47', '#454266'),
  leather: ramp('#14080e', '#26101a', '#3e1620', '#5c2226', '#844030'),
  glove: ramp('#150d14', '#2a1a22', '#473039', '#6a4a52'),
  steel: ramp('#262c44', '#4a587a', '#8394b4', '#c3d1e4', '#f4fbff'),
  gold: ramp('#5a3510', '#9a6417', '#d69d2e', '#f7d564', '#fff7c2'),
};

export const ZOMBIE = {
  flesh: ramp('#1b2a2a', '#2f4a43', '#4e7460', '#7fa37a', '#b5c99a'),
  fleshB: ramp('#2a2233', '#473a52', '#6d5e78', '#9a8ea0', '#c8c0c0'),
  rot: ramp('#2a0d14', '#541722', '#8a2a2a'),
  rag: ramp('#1c1622', '#31283a', '#4b4156', '#6b6278'),
  ragB: ramp('#1f1a12', '#3a301f', '#5a4b30', '#7d6c48'),
  shroud: ramp('#3a3a52', '#5d6080', '#8c92ac', '#bfc6d6'),
  bone: ramp('#4a4258', '#857c8c', '#c2bab4', '#efe8d6'),
  dirt: ramp('#140e14', '#2a1a1c', '#44291f', '#634027', '#84603a'),
  eye: C('#ffd95e'), eyeGlow: C('#ff7a2a'),
};

export const ENV = {
  // cold night stone (exterior walls, ruins)
  stone: ramp('#0d0b18', '#17152a', '#24223f', '#353558', '#4c4f76', '#6a7095', '#8f98b5', '#b9c4d6'),
  // hall stone warmed by candlelight
  hall: ramp('#120a16', '#201224', '#321c30', '#4a2a3c', '#683f48', '#8a5a55', '#b07e66', '#d6aa80'),
  // far interior, cooled and dimmed for depth
  deep: ramp('#0a0814', '#110e20', '#1a1730', '#252342', '#333358', '#45486e'),
  earth: ramp('#0c0911', '#171019', '#241720', '#35212a', '#4a2f31', '#63433a'),
  grass: ramp('#06121a', '#0b2224', '#12372f', '#1f523a', '#37733f', '#62984a'),
  leaf: ramp('#050c14', '#08181d', '#0e2826', '#173a30'),
  bark: ramp('#0a0810', '#15101a', '#231a24', '#362831', '#4d3b40'),
  wood: ramp('#170d10', '#2b1814', '#45271a', '#653c22', '#8a5a30', '#b3824a'),
  iron: ramp('#090a14', '#141828', '#232a40', '#3a4560', '#5d6c88', '#93a3b8'),
  carpet: ramp('#2a0613', '#4d0a1c', '#7a1124', '#a81d2b', '#d2433a', '#ee7a55'),
  gold: ramp('#3b2010', '#6e4312', '#a8721c', '#d9a633', '#f7d868', '#fff6c4'),
  sky: ramp('#04030c', '#080818', '#0d0e28', '#14173a', '#1c224e', '#283264', '#38467c', '#4f6094'),
  cloud: ramp('#0d0e28', '#171a3e', '#232a55', '#36416f', '#56628c', '#8a93ae'),
  moon: ramp('#8f93a8', '#c9cbc4', '#ecebd2', '#fffbe6'),
  glass: ramp('#0c1030', '#16215a', '#24408c', '#3d6cc0', '#74a8e8', '#c2e2ff'),
  glassR: ramp('#2a0618', '#5e0c26', '#9c1830', '#d8413a', '#f6905a'),
  glassG: ramp('#3a2408', '#7a5210', '#c08a1c', '#f0c440', '#fff0a0'),
  flame: ramp('#7a1608', '#c83a0c', '#f47a18', '#ffc23c', '#fff3a8', '#ffffff'),
  mist: ramp('#1a2040', '#2a3560', '#44588a'),
  water: ramp('#060a1c', '#0c1632', '#152850', '#234474'),
  blood: ramp('#2a0410', '#5e0818', '#981020', '#d42a2a'),
};
