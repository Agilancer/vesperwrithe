// The four Blood-red soldiers of the Phobos line (redsword, redspear, redhalberd, redshield): what makes each his own
// man on the shared rig of _gatehouse.mjs. Nothing here moves a hand, a blade or a box: `solve()` stays the contract.
//
//   redsword    the line's swordsman: a blood-red surcoat over the cuirass (gold collar, a gold lozenge, a gold hem),
//               a two-feather panache, a gold browed sallet, an empty scabbard on the far hip
//   redspear    the levy: a kettle hat (its brim is his silhouette) over a mail coif, a quilted leather jack for a
//               breast, a forked pennon under the spear's head that droops, lifts and streams
//   redhalberd  the heavy of the four: a combed burgonet with the livery band round its bowl, a haute-piece standing
//               on the leading pauldron, a knotted sash at the hip, a true halberd (spike, blade and fluke)
//   redshield   the wall: a flat-topped great helm with a stiff brush crest and breaths, a tower shield with a lit
//               steel rim, a boss and two gold chevrons, carried IN FRONT of the sword arm until the sword strikes
//
// The helms and the shield's face are this family's own weapon types, so they are set on the shared tables here (one
// place, and no line of _harness.mjs moves under the other painters). `plate.gambeson` is a new key.
// Letters as in _harness.mjs (0..6 metal, a..f cloth, g..j brass, m..o leather, k ink, * slit) plus p..t, the full
// leather ramp, for the jack and the scabbard.
import {gheads as heads,garms as arms,plate,suit} from './_harness.mjs';
import {PHOBOS as P} from '../palette.mjs';

heads.falchion=[
 '.....3443','...3456543','..345654332','.23554333221','.23433222221','1hhiihhiihhg',
 '24322kkkkk**','32123232235','.1123342123','.112233212','..11222211','...111221'];
// the kettle hat's bowl and the coif under it; its brim is laid over rows 5..7 by helm() below
heads.spear=[
 '....34443','..3456543','.345654332','.355433322','2454333222','.344332221',
 '.333222211','.1221kkkk*','.2121kkk**','.12123kkk3','.2121232321','..12121212'];
heads.axe=[
 '......345','....3456543','...345654332','..35543333221','.3ddeeddccbb1','.3443322122211',
 '155566666555432','.33221221122','.21234kkkk**','.1224312134','.1123223123','.1132212112','...122211'];
heads.tower=[
 '..deedddcdc','cdeeddcdccba','bcddccbcbbaa','..hiiiiiih','..545554443','.3454433332','.3543322222','.3433222221',
 '1234hhiihhhg','22332kkkk**k','12333312254','1223332k343','.1223k1k233','.1223211232','..12221122','...111111'];
arms.tower=[
 '....45566554..','..455666655443','4566deedddc543','56deeddddccc43','56eeddddcccb42','56edddddccbb42',
 '56ddd4554cbb32','56dd456654bb32','56dd356543bb32','56dd245432bb32','56ddc2332bbb32','56ddddccccbb32',
 '56dddddcccbb32','56ihdddccbhi32','56dihddcbhib32','56ddihdchibb32','56dddihhibbb32','56ddddiibbbb32',
 '56ihdddccbhi32','46dihddcbhib32','46ddihdchibb32','46dddihhibbb32','46ddddiibbbb32','46dddddcbbbb32',
 '46ddddccbbba32','45ddddccbbba32','45ddddccbbba32','45dddcccbbba31','45dddcccbbba31','45ddccccbbaa31',
 '45dcccccbbaa31','45hhhhhhhggg31','45ccccbbbaaa31','445ccbbbaaa321','.3444333222211','..33322221111','....222111'];
// a padded jack: quilted in upright channels, each lit on its back edge, stitched across at the ribs and the waist
plate.gambeson=[
 '....rssssr....','...rsttssrq...','..rsttsrsrqq..','.rstsrqsrrqpq.','.rssrqpsrqrpq.','qrsrqprsrqrqpq',
 'qrsrqprsrqrqpp','qrrqpprrqpqqpp','.rsrqpsrqrqpq.','.rsrqprsrqrqp.','.rrqpprrqpqqp.','..srqpsrqrqp..',
 '..rrqprsrqqp..','..rsrqpsrqrqq.','..qqpppqqppqp.','..rsrqpsrqrqq.','..rsrqprsrqqp.','..qrqppqrqppq.'];

// the jack's own sleeve: a padded roll at the shoulder, one stitch at the elbow
plate.padded=['.rssrq.','qrstsrq','qrssrqp','qrsrrqp','pqqqqpp','qrssrqp','.rsrrqp','.qrrqp.','.pqqp.'];
const kettleBrim=['....3445555554433.','134455566665554432','.1122222211111111.'];
// two feathers from one gold socket: the tall one arches over and droops, the short one lies back along the crown
const panache=[
 '........cdeedc','.....cdeffffedc','...cdeffeeddeeddc','..cdeedcbbaabcdddc','.cdedcba......bcddc','cddcba..cdddc..bcdc',
 'cdba..cdeeeddcb.bcdc','ca..cdeedccbcdcbabch','...cddcbba.abccccbhg','..cdcba.......bbb.g','.ccba','.ba'];
const surcoat=[
 '..............','....hiiiih....','...cdeeddccb..','..cdeedddccbb.','.bcdeddcdccbba','.bcdddcchcbbba',
 'abcddcchihbbba','abcddchijihbba','abcddcchihbbaa','.abcdccchcbbaa','.abcddccccbbaa','.abccdcccbbbaa',
 '..abcdccbbbaa.','..abccccbbaaa.','..bcddccbbbaa.','..abcdccbbaaa.','..bcddccbbbaa.','..abccccbbaaa.'];
const surcoatSkirt=['.bcddccbbba','.bcdddcbbba','abcddccbbaa','abcdddcbbaa','abcddccbbaa','.bcddccbba.','.hihhihhig.','..bcb.aba..'];
const scabbard=['ihg.','qrsq','qrsq','qrrq','qrsq','qrsq','qrrq','qrsq','ghig','.hg.'];
const sash=['.cdeeddddccbbbb.','cdeddcccccbbbbba','.bccccbbbbbbaaa.'];
const sashTails=['cdc...','cddcb.','cdedcb','.cddcb','.cdecb','.cddcb','.hihhg','.g.hg.'];
const hautePiece=['..5','.46','.35','345','234','123'];
// the halberd's head, grip to point: langets, the blade's crescent on the leading side, the fluke behind, the spike
export const halberd=[
 '.........232.........','.........242.........','..34.....242.........','.3554....242.........','.45543...242.........',
 '355543...242......2..','455543322242211..232.','5555433214hih222343..','5655433214ihi22343...','5655433214hih2132....',
 '565543322242.........','566543...242.........','.66543...343.........','.6654....343.........','..65.....343.........',
 '.........353.........','.........353.........','.........454.........','.........45..........','.........56..........',
 '.........6...........'];
// a winged spear: lugs under a long leaf
export const spearHead=['...6','...56','..456','..4556','.34456','.34456','.23345','..2345','..234','1.23.4','12233','.hih','.ghg'];
// the pennon, hoist at its right edge: hanging, lifting, streaming
const pennon={
 hang:['..cdddcb','.cdeedcb','.cdehdcb','cdeihccb','cddhdcbb','cdddccb','cdccccb','cc.bcb','c...bb','.....b'],
 lift:['......cddcb','....cdeedcb','..cdeehdccb','.cdddihccbb','cddcchccbb','cdc.cccbb','c....bbb','......b'],
 fly:['.cddeeedddcb','cdeeeddddccb','..cdddhihccb','..ccddhihcbb','cdddccccccbb','.bccbbbbbbba']
};

// the full leather ramp for the jack and the scabbard
export const letters={p:P.leather[1],q:P.leather[2],r:P.leather[3],s:P.leather[4],t:P.leather[5]};

// Struck, a two-handed polearm is driven down across the body, not thrown up like a wind-up.
export function poses(id,A,ready){
 if(id==='redhalberd'){Object.assign(A.hurt.frames[0].p,{w:ready+16,v:3,h:5});A.hurt.frames[1].p.w=ready+26;}
 if(id==='redspear'){Object.assign(A.hurt.frames[0].p,{w:ready-14,v:2,h:4});A.hurt.frames[1].p.w=ready+14;}
}

const round=a=>a.map(Math.round);
// behind the legs: the swordsman's scabbard off the far hip, swinging a beat behind him
export function behind(X){
 if(X.id!=='redsword'||X.flat)return;
 const a=X.pt(X.hip,-3,-1),k=-X.wind*.4;
 X.fit(scabbard,round(a),round(X.pt(a,-11+k,13)),X.far);
}
// over the breast and the belt
export function chest(X){
 const {id,flat,hip,neck,wind,p}=X;
 if(flat)return;
 if(id==='redsword'){
  X.fit(surcoat,neck,hip);
  X.stamp(surcoatSkirt,hip,-6,1,X.pal,-wind*.3+(p.kick||0)*.5);
  X.stamp(suit.waist,hip,-8,-2);
 }
 if(id==='redhalberd'){
  X.stamp(sash,hip,-8,-3);
  X.stamp(sashTails,hip,2,0,X.pal,-wind*.6+(p.kick||0));
 }
}
// on the crown
export function helm(X){
 const {id,flat,head,h,p,wind}=X,tilt=(p.tilt||0)*Math.PI/180;
 if(id==='redspear'){
  // the brim lies across the bowl's own axis, upright, knocked askew or on the ground
  const a=flat?X.pt(head,6,-1):tilt?X.pt(X.step(head,-Math.PI/2+tilt,h-1),1,0):[Math.round(head[0])+1,Math.round(head[1])-h+1];
  const b=flat?X.pt(head,-7,-1):tilt?X.pt(head,1,1):[a[0],a[1]+h];
  const at=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
  X.fit(kettleBrim,at(5/h),at(8/h));
 }
 if(id==='redsword'&&!flat){
  const top=X.step(head,-Math.PI/2+tilt,h-1);
  X.stamp(panache,X.pt(top,0,h-1),-18-Math.round(wind*.3),-h-6,X.pal,-wind*.5);
 }
}
// the spear's pennon under the socket
export function flag(X){
 const {p,wind}=X;
 if(p.drop)return;
 const rows=p.jab||wind>=6?pennon.fly:wind>=4?pennon.lift:pennon.hang,w=Math.max(...rows.map(q=>q.length));
 X.stamp(rows,X.edge(X.reach-17),-w,2,X.pal,rows===pennon.hang?-wind*.8:0);
}
// in front of the weapon arm
export function front(X){
 const {id,flat,p}=X;
 if(id==='redshield'&&!flat&&p.trail===undefined&&!p.jab&&!p.press)
  X.stamp(arms.tower,X.offN,-6,-16,X.pal,p.guard?-3:2);
}
// on the pauldron
export function shoulder(X){
 if(X.id==='redhalberd'&&!X.flat)X.stamp(hautePiece,X.sh,-4,-9);
}
