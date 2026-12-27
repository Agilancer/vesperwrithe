// The kinds of the old families that have been remade from scratch: one module each (src/foes/redo/<kind>.js: kind,
// stats it changes, cloth, flame, and its own init / think / hit / die / draw), painted by
// tools/art/foes/redo/<family>/<kind>.mjs into a pack of its own (foe_rd_<kind>). Pure modules: nothing here imports
// the engine.
import acidjelly from './acidjelly.js';
import adderquill from './adderquill.js';
import alchemist from './alchemist.js';
import angler from './angler.js';
import anvilhead from './anvilhead.js';
import ape from './ape.js';
import apprentice from './apprentice.js';
import armoire from './armoire.js';
import ashmantle from './ashmantle.js';
import ashrisen from './ashrisen.js';
import astrologer from './astrologer.js';
import augur from './augur.js';
import ballerina from './ballerina.js';
import banshee from './banshee.js';
import basilisk from './basilisk.js';
import batswarm from './batswarm.js';
import bear from './bear.js';
import belfryowl from './belfryowl.js';
import bellauto from './bellauto.js';
import bellhead from './bellhead.js';
import bellringer from './bellringer.js';
import biledemon from './biledemon.js';
import blindaugur from './blindaugur.js';
import blinker from './blinker.js';
import bloat from './bloat.js';
import bloodacolyte from './bloodacolyte.js';
import blowfly from './blowfly.js';
import boar from './boar.js';
import boltwarden from './boltwarden.js';
import bombard from './bombard.js';
import bombardier from './bombardier.js';
import bonearcher from './bonearcher.js';
import bonecantor from './bonecantor.js';
import bonecrawler from './bonecrawler.js';
import bonegiant from './bonegiant.js';
import boneguard from './boneguard.js';
import bonehound from './bonehound.js';
import bonelobber from './bonelobber.js';
import bonesabre from './bonesabre.js';
import boneserpent from './boneserpent.js';
import boneshield from './boneshield.js';
import bonespear from './bonespear.js';
import bonevise from './bonevise.js';
import bonewitch from './bonewitch.js';
import brackenram from './brackenram.js';
import bramble from './bramble.js';
import brander from './brander.js';
import brassgolem from './brassgolem.js';
import bravo from './bravo.js';
import briarhart from './briarhart.js';
import brineclaw from './brineclaw.js';
import broodmother from './broodmother.js';
import bruiser from './bruiser.js';
import brute from './brute.js';
import bubbler from './bubbler.js';
import burnt from './burnt.js';
import butler from './butler.js';
import candelabrum from './candelabrum.js';
import candlemass from './candlemass.js';
import candlepage from './candlepage.js';
import carrioncrow from './carrioncrow.js';
import caseclock from './caseclock.js';
import cat from './cat.js';
import centipede from './centipede.js';
import chainback from './chainback.js';
import chainfiend from './chainfiend.js';
import chainman from './chainman.js';
import chair from './chair.js';
import chameleon from './chameleon.js';
import chandelier from './chandelier.js';
import charnelape from './charnelape.js';
import chatterskull from './chatterskull.js';
import cherub from './cherub.js';
import chestmimic from './chestmimic.js';
import chimesplitter from './chimesplitter.js';
import choirdodo from './choirdodo.js';
import chorister from './chorister.js';
import cinderdrake from './cinderdrake.js';
import cistocto from './cistocto.js';
import clamprelic from './clamprelic.js';
import claygolem from './claygolem.js';
import clockowl from './clockowl.js';
import clocksoldier from './clocksoldier.js';
import clotrose from './clotrose.js';
import cloudjelly from './cloudjelly.js';
import cockatrice from './cockatrice.js';
import coil from './coil.js';
import comet from './comet.js';
import convict from './convict.js';
import copyist from './copyist.js';
import corpsecandle from './corpsecandle.js';
import creeper from './creeper.js';
import crookjaw from './crookjaw.js';
import crow from './crow.js';
import crownhead from './crownhead.js';
import crystalspider from './crystalspider.js';
import cultist from './cultist.js';
import dirgeorgan from './dirgeorgan.js';
import dockhook from './dockhook.js';
import doll from './doll.js';
import drakeshaman from './drakeshaman.js';
import dressform from './dressform.js';
import drip from './drip.js';
import drowned from './drowned.js';
import duellistduke from './duellistduke.js';
import duskbat from './duskbat.js';
import duskrend from './duskrend.js';
import dustdevil from './dustdevil.js';
import eelsurgeon from './eelsurgeon.js';
import emberadept from './emberadept.js';
import emberkite from './emberkite.js';
import emberskull from './emberskull.js';
import embertortoise from './embertortoise.js';
import eyeooze from './eyeooze.js';
import falcon from './falcon.js';
import ferryman from './ferryman.js';
import fettered from './fettered.js';
import firenewt from './firenewt.js';
import flagellant from './flagellant.js';
import fleamheron from './fleamheron.js';
import flitter from './flitter.js';
import folio from './folio.js';
import footman from './footman.js';
import footpad from './footpad.js';
import frillspitter from './frillspitter.js';
import frostmoth from './frostmoth.js';
import frostprior from './frostprior.js';
import furnace from './furnace.js';
import gallowibis from './gallowibis.js';
import gallowshade from './gallowshade.js';
import gallwing from './gallwing.js';
import garrotter from './garrotter.js';
import gazehead from './gazehead.js';
import gearspider from './gearspider.js';
import gelcube from './gelcube.js';
import gibbetkey from './gibbetkey.js';
import gibbetmoon from './gibbetmoon.js';
import gillwretch from './gillwretch.js';
import glasslung from './glasslung.js';
import glazier from './glazier.js';
import gorehide from './gorehide.js';
import gorgon from './gorgon.js';
import gravehound from './gravehound.js';
import gravewheel from './gravewheel.js';
import gremlin from './gremlin.js';
import grindylow from './grindylow.js';
import grub from './grub.js';
import gutspool from './gutspool.js';
import haemomancer from './haemomancer.js';
import hangman from './hangman.js';
import harpy from './harpy.js';
import headless from './headless.js';
import headsman from './headsman.js';
import hedgeknife from './hedgeknife.js';
import hellcoil from './hellcoil.js';
import hellhound from './hellhound.js';
import herald from './herald.js';
import hexer from './hexer.js';
import hivesexton from './hivesexton.js';
import homunculus from './homunculus.js';
import hornbrute from './hornbrute.js';
import hound from './hound.js';
import icewraith from './icewraith.js';
import illusionist from './illusionist.js';
import imp from './imp.js';
import inkblot from './inkblot.js';
import inkray from './inkray.js';
import inkshade from './inkshade.js';
import inquisitor from './inquisitor.js';
import irongolem from './irongolem.js';
import ironhalberd from './ironhalberd.js';
import ironmaw from './ironmaw.js';
import ironrook from './ironrook.js';
import ironsting from './ironsting.js';
import ironsword from './ironsword.js';
import ironwidow from './ironwidow.js';
import jackbox from './jackbox.js';
import janus from './janus.js';
import jawjack from './jawjack.js';
import jester from './jester.js';
import kelpieflame from './kelpieflame.js';
import keystrider from './keystrider.js';
import kilnbadger from './kilnbadger.js';
import kingbolete from './kingbolete.js';
import kiteknight from './kiteknight.js';
import kiterider from './kiterider.js';
import knifeman from './knifeman.js';
import knitbones from './knitbones.js';
import lamprey from './lamprey.js';
import lankghast from './lankghast.js';
import lanternbat from './lanternbat.js';
import lanternghost from './lanternghost.js';
import lanternwyrm from './lanternwyrm.js';
import lashtoad from './lashtoad.js';
import lectern from './lectern.js';
import lichpriest from './lichpriest.js';
import livingstair from './livingstair.js';
import lizardman from './lizardman.js';
import lizjavelin from './lizjavelin.js';
import locust from './locust.js';
import longlink from './longlink.js';
import lycan from './lycan.js';
import lycanwhelp from './lycanwhelp.js';
import maid from './maid.js';
import mandrake from './mandrake.js';
import mantis from './mantis.js';
import marionette from './marionette.js';
import merrow from './merrow.js';
import mireghoul from './mireghoul.js';
import mirelynx from './mirelynx.js';
import mirror from './mirror.js';
import molarfly from './molarfly.js';
import mole from './mole.js';
import monitor from './monitor.js';
import moonhowler from './moonhowler.js';
import moth from './moth.js';
import mourninglace from './mourninglace.js';
import mousquet from './mousquet.js';
import necromancer from './necromancer.js';
import nix from './nix.js';
import oastfather from './oastfather.js';
import organmite from './organmite.js';
import ossuarch from './ossuarch.js';
import other from './other.js';
import pailworm from './pailworm.js';
import pallchoir from './pallchoir.js';
import pallsteed from './pallsteed.js';
import pearlwidow from './pearlwidow.js';
import pendulum from './pendulum.js';
import pillory from './pillory.js';
import pinpriest from './pinpriest.js';
import pitcher from './pitcher.js';
import pitchlobber from './pitchlobber.js';
import pitgargoyle from './pitgargoyle.js';
import plaguebeak from './plaguebeak.js';
import plaguedead from './plaguedead.js';
import poacher from './poacher.js';
import procession_26 from './procession_26.js';
import procession_29 from './procession_29.js';
import procession_34 from './procession_34.js';
import puddle from './puddle.js';
import puppethand from './puppethand.js';
import putto from './putto.js';
import quicksilver from './quicksilver.js';
import quillhog from './quillhog.js';
import rackwalker from './rackwalker.js';
import rat from './rat.js';
import ratking from './ratking.js';
import raven from './raven.js';
import redbow from './redbow.js';
import redhalberd from './redhalberd.js';
import rednotary from './rednotary.js';
import redshield from './redshield.js';
import redspear from './redspear.js';
import redsword from './redsword.js';
import retortimp from './retortimp.js';
import rimeback from './rimeback.js';
import rimehowl from './rimehowl.js';
import rimemagus from './rimemagus.js';
import rimescholar from './rimescholar.js';
import rimewolf from './rimewolf.js';
import risen from './risen.js';
import risewarden from './risewarden.js';
import roller from './roller.js';
import rollingbust from './rollingbust.js';
import roofrunner from './roofrunner.js';
import rootgnawer from './rootgnawer.js';
import rosaryfinch from './rosaryfinch.js';
import roselance from './roselance.js';
import rug from './rug.js';
import sablepike from './sablepike.js';
import salamander from './salamander.js';
import saltbison from './saltbison.js';
import sawcart from './sawcart.js';
import sawhelix from './sawhelix.js';
import scaldpot from './scaldpot.js';
import scorpion from './scorpion.js';
import screecher from './screecher.js';
import scribe from './scribe.js';
import seamstress from './seamstress.js';
import sergeant from './sergeant.js';
import shade from './shade.js';
import shardling from './shardling.js';
import shiverbun from './shiverbun.js';
import shortlink from './shortlink.js';
import shroom from './shroom.js';
import shroud from './shroud.js';
import skylancer from './skylancer.js';
import slag from './slag.js';
import slagmane from './slagmane.js';
import sleetsprite from './sleetsprite.js';
import slime from './slime.js';
import sluicecrab from './sluicecrab.js';
import sluiceguard from './sluiceguard.js';
import snatcher from './snatcher.js';
import snowgolem from './snowgolem.js';
import spider from './spider.js';
import spithead from './spithead.js';
import sporepod from './sporepod.js';
import squidcrown from './squidcrown.js';
import stag from './stag.js';
import stagreeve from './stagreeve.js';
import standardbearer from './standardbearer.js';
import starveling from './starveling.js';
import starwarden from './starwarden.js';
import starwisp from './starwisp.js';
import stormcaller from './stormcaller.js';
import stormeel from './stormeel.js';
import stormharpy from './stormharpy.js';
import stormherald from './stormherald.js';
import stormmagus from './stormmagus.js';
import stormspirit from './stormspirit.js';
import sumpglutton from './sumpglutton.js';
import tar from './tar.js';
import temptress from './temptress.js';
import thistle from './thistle.js';
import thornling from './thornling.js';
import thornreeve from './thornreeve.js';
import thurifer from './thurifer.js';
import tick from './tick.js';
import tithepurse from './tithepurse.js';
import tollhusk from './tollhusk.js';
import treant from './treant.js';
import tripepipe from './tripepipe.js';
import turnkey from './turnkey.js';
import turret from './turret.js';
import twinhound from './twinhound.js';
import valet from './valet.js';
import vampbat from './vampbat.js';
import vaultweaver from './vaultweaver.js';
import veilrazor from './veilrazor.js';
import velvetfan from './velvetfan.js';
import vesperwing from './vesperwing.js';
import wailmask from './wailmask.js';
import wallarcher from './wallarcher.js';
import waltzer from './waltzer.js';
import wardweaver from './wardweaver.js';
import wasp from './wasp.js';
import watchman from './watchman.js';
import waxvicar from './waxvicar.js';
import waylayer from './waylayer.js';
import weaponrack from './weaponrack.js';
import weirwarden from './weirwarden.js';
import wickeft from './wickeft.js';
import willowisp from './willowisp.js';
import windwraith from './windwraith.js';
import witch from './witch.js';
import wolf from './wolf.js';
import woodwraith from './woodwraith.js';
import wraith from './wraith.js';
import wyvernling from './wyvernling.js';

export const REDONE = [
  acidjelly, adderquill, alchemist, angler, anvilhead, ape, apprentice, armoire, ashmantle, ashrisen, astrologer,
  augur, ballerina, banshee, basilisk, batswarm, bear, belfryowl, bellauto, bellhead, bellringer, biledemon,
  blindaugur, blinker, bloat, bloodacolyte, blowfly, boar, boltwarden, bombard, bombardier, bonearcher, bonecantor,
  bonecrawler, bonegiant, boneguard, bonehound, bonelobber, bonesabre, boneserpent, boneshield, bonespear, bonevise,
  bonewitch, brackenram, bramble, brander, brassgolem, bravo, briarhart, brineclaw, broodmother, bruiser, brute,
  bubbler, burnt, butler, candelabrum, candlemass, candlepage, carrioncrow, caseclock, cat, centipede, chainback,
  chainfiend, chainman, chair, chameleon, chandelier, charnelape, chatterskull, cherub, chestmimic, chimesplitter,
  choirdodo, chorister, cinderdrake, cistocto, clamprelic, claygolem, clockowl, clocksoldier, clotrose, cloudjelly,
  cockatrice, coil, comet, convict, copyist, corpsecandle, creeper, crookjaw, crow, crownhead, crystalspider, cultist,
  dirgeorgan, dockhook, doll, drakeshaman, dressform, drip, drowned, duellistduke, duskbat, duskrend, dustdevil,
  eelsurgeon, emberadept, emberkite, emberskull, embertortoise, eyeooze, falcon, ferryman, fettered, firenewt,
  flagellant, fleamheron, flitter, folio, footman, footpad, frillspitter, frostmoth, frostprior, furnace, gallowibis,
  gallowshade, gallwing, garrotter, gazehead, gearspider, gelcube, gibbetkey, gibbetmoon, gillwretch, glasslung,
  glazier, gorehide, gorgon, gravehound, gravewheel, gremlin, grindylow, grub, gutspool, haemomancer, hangman, harpy,
  headless, headsman, hedgeknife, hellcoil, hellhound, herald, hexer, hivesexton, homunculus, hornbrute, hound,
  icewraith, illusionist, imp, inkblot, inkray, inkshade, inquisitor, irongolem, ironhalberd, ironmaw, ironrook,
  ironsting, ironsword, ironwidow, jackbox, janus, jawjack, jester, kelpieflame, keystrider, kilnbadger, kingbolete,
  kiteknight, kiterider, knifeman, knitbones, lamprey, lankghast, lanternbat, lanternghost, lanternwyrm, lashtoad,
  lectern, lichpriest, livingstair, lizardman, lizjavelin, locust, longlink, lycan, lycanwhelp, maid, mandrake,
  mantis, marionette, merrow, mireghoul, mirelynx, mirror, molarfly, mole, monitor, moonhowler, moth, mourninglace,
  mousquet, necromancer, nix, oastfather, organmite, ossuarch, other, pailworm, pallchoir, pallsteed, pearlwidow,
  pendulum, pillory, pinpriest, pitcher, pitchlobber, pitgargoyle, plaguebeak, plaguedead, poacher, procession_26,
  procession_29, procession_34, puddle, puppethand, putto, quicksilver, quillhog, rackwalker, rat, ratking, raven,
  redbow, redhalberd, rednotary, redshield, redspear, redsword, retortimp, rimeback, rimehowl, rimemagus, rimescholar,
  rimewolf, risen, risewarden, roller, rollingbust, roofrunner, rootgnawer, rosaryfinch, roselance, rug, sablepike,
  salamander, saltbison, sawcart, sawhelix, scaldpot, scorpion, screecher, scribe, seamstress, sergeant, shade,
  shardling, shiverbun, shortlink, shroom, shroud, skylancer, slag, slagmane, sleetsprite, slime, sluicecrab,
  sluiceguard, snatcher, snowgolem, spider, spithead, sporepod, squidcrown, stag, stagreeve, standardbearer,
  starveling, starwarden, starwisp, stormcaller, stormeel, stormharpy, stormherald, stormmagus, stormspirit,
  sumpglutton, tar, temptress, thistle, thornling, thornreeve, thurifer, tick, tithepurse, tollhusk, treant,
  tripepipe, turnkey, turret, twinhound, valet, vampbat, vaultweaver, veilrazor, velvetfan, vesperwing, wailmask,
  wallarcher, waltzer, wardweaver, wasp, watchman, waxvicar, waylayer, weaponrack, weirwarden, wickeft, willowisp,
  windwraith, witch, wolf, woodwraith, wraith, wyvernling,
];
