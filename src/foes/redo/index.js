// The kinds of the old families that have been remade from scratch: one module each (src/foes/redo/<kind>.js: kind,
// stats it changes, cloth, flame, and its own init / think / hit / die / draw), painted by
// tools/art/foes/redo/<family>/<kind>.mjs into a pack of its own (foe_rd_<kind>). Pure modules: nothing here imports
// the engine.
import witch from './witch.js';
import hexer from './hexer.js';
import cultist from './cultist.js';
import alchemist from './alchemist.js';
import astrologer from './astrologer.js';
import lichpriest from './lichpriest.js';
import rimescholar from './rimescholar.js';
import scribe from './scribe.js';
import thurifer from './thurifer.js';
import stormcaller from './stormcaller.js';
import apprentice from './apprentice.js';
import augur from './augur.js';
import haemomancer from './haemomancer.js';
import illusionist from './illusionist.js';
import emberadept from './emberadept.js';
import rimemagus from './rimemagus.js';
import stormmagus from './stormmagus.js';
import blinker from './blinker.js';
import wardweaver from './wardweaver.js';
import necromancer from './necromancer.js';
import bonewitch from './bonewitch.js';
import blindaugur from './blindaugur.js';
import bloodacolyte from './bloodacolyte.js';
import convict from './convict.js';
import headsman from './headsman.js';
import ironwidow from './ironwidow.js';
import pillory from './pillory.js';
import brute from './brute.js';
import turnkey from './turnkey.js';
import brander from './brander.js';
import hangman from './hangman.js';
import flagellant from './flagellant.js';
import inquisitor from './inquisitor.js';
import boltwarden from './boltwarden.js';
import starveling from './starveling.js';
import doll from './doll.js';
import ballerina from './ballerina.js';
import marionette from './marionette.js';
import dressform from './dressform.js';
import puppethand from './puppethand.js';
import jackbox from './jackbox.js';
import butler from './butler.js';
import maid from './maid.js';
import jester from './jester.js';
import valet from './valet.js';
import footman from './footman.js';
import herald from './herald.js';
import seamstress from './seamstress.js';
import candlepage from './candlepage.js';

export const REDONE = [witch, hexer, cultist, alchemist, astrologer, lichpriest, rimescholar, scribe, thurifer, stormcaller, apprentice, augur, haemomancer, illusionist, emberadept, rimemagus, stormmagus, blinker, wardweaver, necromancer, bonewitch, blindaugur, bloodacolyte, convict, headsman, ironwidow, pillory, brute, turnkey, brander, hangman, flagellant, inquisitor, boltwarden, starveling, doll, ballerina, marionette, dressform, puppethand, jackbox, butler, maid, jester, valet, footman, herald, seamstress, candlepage];
