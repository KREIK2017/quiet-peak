import {describe,expect,it} from 'vitest';
import {Group,Vector3} from 'three';
import {buildAct,chooseExit,specials,signatures} from '../src/scene/Acts';
import type {PieceSymbol} from 'chess.js';
import {figure,facing,expression} from '../src/scene/Figures';
import {release} from '../src/scene/Carving';

describe('Епізоди кінотеатру',()=>{
  it.each(Object.keys(signatures) as PieceSymbol[])('signature and rare captures for %s',type=>{
    const rolls=Array.from({length:100},(_,i)=>(i+.5)/100);
    const outcomes=rolls.map(r=>chooseExit(type,[],r));
    expect(outcomes.filter(k=>k===signatures[type])).toHaveLength(76);
    for(const kind of [...specials,'police','trapdoor','pterodactyl'])expect(outcomes.filter(k=>k===kind)).toHaveLength(3);
    for(const r of rolls){
      expect(['pterodactyl','balloon',signatures[type]]).not.toContain(chooseExit(type,['pterodactyl','balloon',signatures[type]],r));
    }
  });
  it('на кожній клітинці напрямок фігури вказує на центр дошки',()=>{
    for(let x=-3.5;x<=3.5;x++)for(let z=-3.5;z<=3.5;z++){
      const yaw=facing(x,z);
      expect(Math.sin(yaw)*x+Math.cos(yaw)*z).toBeCloseTo(-Math.hypot(x,z));
    }
  });
  it('очі коней залишаються на голові',()=>{
    for(const x of [-2.5,2.5])for(const z of [-3.5,3.5]){
      const color=z>0?'w':'b',horse=figure('n',color);
      const pose=expression(horse,'n',1);
      horse.rotation.y=facing(x,z);
      pose(1,'wonder');
      expect(horse.getObjectByName('face')!.rotation.y).toBe(0);
      release(horse);
    }
  });
  it('пасажир залишається в кошику з обох боків дошки та під кутом',()=>{
    const board=new Group(),stage=new Group(),victim=figure('q','b');
    board.add(victim);
    stage.position.set(-2.5,.11,1.5);
    victim.position.copy(stage.position);
    const {pose}=buildAct('balloon',stage,victim);
    const balloon=stage.children[0]!;
    for(const yaw of [Math.PI,0,Math.PI/2,-Math.PI/2,.67,-2.14]){
      stage.rotation.y=yaw;
      for(let i=0;i<=100;i++){
        pose(i/100);
        const seat=balloon.localToWorld(new Vector3(0,.16,0));
        expect(victim.getWorldPosition(new Vector3()).distanceTo(seat)).toBeLessThan(1e-6);
      }
    }
    release(stage);release(victim);
  });
  it.each(specials)('%s має коректні трансформації на всій траєкторії',kind=>{
    const stage=new Group(),victim=figure('n','b');
    const {pose,cues}=buildAct(kind,stage,victim);
    const face=expression(victim,'n',1);
    expect(cues.length).toBeGreaterThan(0);
    for(let i=0;i<=60;i++){
      pose(i/60); face(i/30,'shock');
      for(const root of [stage,victim]){
        root.updateMatrixWorld(true);
        root.traverse(o=>{if(!o.matrixWorld.elements.every(Number.isFinite))throw Error('invalid transform')});
      }
    }
    release(stage);release(victim);
  });
});
