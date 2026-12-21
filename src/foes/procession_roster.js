// No roll-table changes. Each creature has one authored encounter.
import {ARTS} from './procession_arts.js';
import {cast,company} from './procession_cast.js';
export const procession=cast.map(row=>company(row,ARTS[row[0]]));
const places=new Map(procession.filter(k=>!k.elite).map(k=>[k.room,k]));
export function placeProcession(r){
  const k=places.get(r.id);
  if(k)(r.spawns??=[]).push({kind:k.id,x:k.x,y:k.y});
}
