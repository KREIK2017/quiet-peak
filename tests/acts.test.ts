import {describe,expect,it} from 'vitest';
import {Group} from 'three';
import {buildAct,chooseExit,specials} from '../src/scene/Acts';
import {figure,expression} from '../src/scene/Figures';
import {release} from '../src/scene/Carving';

describe('Епізоди кінотеатру',()=>{
  it('половина взяттів припадає на птеродактиля',()=>{
    for(const white of [true,false]){
      const outcomes=Array.from({length:100},(_,i)=>chooseExit(white,(i+.5)/100));
      expect(outcomes.filter(k=>k==='pterodactyl')).toHaveLength(50);
      expect(outcomes.filter(k=>k===(white?'police':'trapdoor'))).toHaveLength(25);
      for(const kind of specials)expect(outcomes.filter(k=>k===kind)).toHaveLength(5);
    }
  });
  it.each(specials)('%s має коректні трансформації на всій траєкторії',kind=>{
    const stage=new Group(),victim=figure('n','b');
    const {pose,cues}=buildAct(kind,stage,victim);
    const face=expression(victim,'n',1);
    expect(cues.length).toBeGreaterThan(0);
    for(let i=0;i<=60;i++){
      pose(i/60); face(i/30,Math.PI,'shock');
      for(const root of [stage,victim]){
        root.updateMatrixWorld(true);
        root.traverse(o=>{if(!o.matrixWorld.elements.every(Number.isFinite))throw Error('invalid transform')});
      }
    }
    release(stage);release(victim);
  });
});
