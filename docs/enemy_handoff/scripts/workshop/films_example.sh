cd "$(git rev-parse --show-toplevel)"; mkdir -p shots/tmp; D=${1:-shots/r32}; mkdir -p $D
cat <<L | grep "${2:-.}" | xargs -P 2 -L 1 node shots/film.mjs
$D/keel_fling.png procession_26 90 0 28 5 barbican_1 heft,fling,spent/drag force
$D/keel_strew.png procession_26 140 0 28 6 barbican_1 wrench,strew force
$D/keel_crash.png procession_26 40 0 28 5 barbican_1 rear,crash,spent/sag force
$D/keel_lasso.png procession_26 130 0 36 7 barbican_1 lasso,hurl,taut,plough,spent/weigh force
$D/moth_puff.png procession_29 130 0 28 6 barbican_1 swing,puff force
$D/moth_clap.png procession_29 40 0 28 4 barbican_1 spread,clap force
$D/moth_lick.png procession_29 90 0 28 5 barbican_1 probe,lick,spent/reel force
$D/moth_sweep.png procession_29 70 0 32 5 barbican_1 whirl,sweep,spent/sway force
$D/thorn_lash.png procession_34 50 0 28 5 barbican_1 cock,lash,spent/round force
$D/thorn_pods.png procession_34 130 0 28 6 barbican_1 swell,shed force
$D/thorn_gaze.png procession_34 110 0 28 7 barbican_1 bloom,stare force
$D/thorn_brier.png procession_34 90 0 36 6 barbican_1 delve,plunge,spent/stuck force
$D/jaw_spring.png jawjack 70 0 28 5 barbican_1 gape,spring,spent/crank force
$D/jaw_set.png jawjack 70 0 36 7 barbican_1 lay,set,trip,snap,spent/jam force
$D/comet_fall.png comet 110 40 24 5 barbican_1 bright,fall,spent force
$D/comet_lash.png comet 20 40 28 5 barbican_1 furl,lash,spent force
$D/keel_death.png procession_26 60 0 30 5 barbican_1 idle kill
$D/moth_death.png procession_29 60 0 30 5 barbican_1 idle kill
$D/thorn_death.png procession_34 60 0 30 5 barbican_1 idle kill
$D/jaw_death.png jawjack 60 0 30 5 barbican_1 idle kill
$D/comet_death.png comet 60 40 30 5 barbican_1 idle kill
$D/keel_guard.png procession_26 44 0 14 4 barbican_1 guard hit
$D/moth_guard.png procession_29 44 0 14 4 barbican_1 guard hit
$D/thorn_guard.png procession_34 44 0 14 4 barbican_1 guard hit
$D/jaw_trip.png jawjack 24 0 24 4 barbican_1 trip,snap,spent/jam force
$D/jaw_guard.png jawjack 44 0 14 4 barbican_1 guard hit
$D/comet_guard.png comet 40 24 14 4 barbican_1 guard fhit
L
