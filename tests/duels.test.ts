import {it,expect,describe} from 'vitest';
import * as T from 'three';
import type {PieceSymbol} from 'chess.js';
import {figure,expression} from '../src/scene/Figures';
import {directDuel} from '../src/scene/Director';
import {release} from '../src/scene/Carving';
import {signatures} from '../src/game/episodes';

function castPiece(piece:PieceSymbol,white:boolean){
  const model=figure(piece,white?'w':'b');
  model.userData.type=piece;
  expression(model,piece,1)(0,'awe');
  return model;
}

describe('Individual captures',()=>{
  it.each(Object.keys(signatures) as PieceSymbol[])('%s hits the right square, mirrors and leaves no props',piece=>{
    for(const white of [true,false]){
      const root=new T.Group(),effects=new T.Group();
      const attacker=castPiece(piece,white),target=castPiece('q',!white);
      const screen=castPiece('r',white);
      const camera=new T.PerspectiveCamera(39,white?1.64:.73,.3,80);
      camera.position.set(1,6,white?9:-9);
      attacker.position.set(white?-3.5:-1.5,.11,-2.5);
      target.position.set(1.5,.11,-2.5);
      screen.position.set(1.5,.11,-1.5);
      root.add(attacker,target,screen);
      const count=attacker.children.length;
      const director=directDuel(signatures[piece],white,attacker,target,[attacker,target,screen],effects,camera,false);
      const {act}=director;
      expect(act.cues.map(c=>c[0])).toEqual(act.cues.map(c=>c[0]).sort((a,b)=>a-b));
      director.enter(1);
      for(let i=0;i<=100;i++){
        director.pose(i/100);
        effects.updateMatrixWorld(true);
        effects.traverse(node=>{
          if(!node.matrixWorld.elements.every(Number.isFinite))throw Error('Non-finite pose for '+piece+' at '+i);
        });
        expect(camera.position.toArray().every(Number.isFinite)).toBe(true);
      }
      director.detach();
      expect(attacker.parent).toBe(root);
      expect(attacker.position.distanceTo(new T.Vector3(1.5,.11,-2.5))).toBeLessThan(.001);
      expect(target.parent).toBeNull();
      director.returnView(1);
      director.finish();
      expect(screen.visible).toBe(true);
      expect(screen.position.y).toBeCloseTo(.11);
      expect(effects.children.length).toBe(0);
      expect(attacker.children.length).toBe(count);
      if(piece==='n')expect(attacker.getObjectByName('plinth')!.visible).toBe(true);
      release(root);release(target);
    }
  });
});
