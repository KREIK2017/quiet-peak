import {it,expect,describe} from 'vitest';
import * as T from 'three';
import type {PieceSymbol} from 'chess.js';
import {figure,expression} from '../src/scene/Figures';
import {directDuel} from '../src/scene/Director';
import {mountKnight} from '../src/scene/Gallop';
import {release} from '../src/scene/Carving';
import {signatures} from '../src/game/episodes';

function castPiece(piece:PieceSymbol,white:boolean){
  const model=figure(piece,white?'w':'b');
  model.userData.type=piece;
  expression(model,piece,1)(0,'awe');
  return model;
}

describe('Individual captures',()=>{
  it.each(['p','k'] as const)('%s keeps its right hand on the same shoulder across camera angles and exits',piece=>{
    for(const white of [true,false])for(const bonus of [false,true]){
      const root=new T.Group(),effects=new T.Group();
      const attacker=castPiece(piece,white),target=castPiece(white?'p':'q',!white);
      attacker.position.set(1.5,.11,white?2.5:-1.5);
      target.position.set(.5,.11,white?1.5:-.5);
      const square=target.position.clone();
      root.add(attacker,target);
      const camera=new T.PerspectiveCamera(39,.72,.3,80);
      camera.position.set(bonus?8:-8,6,white?8:-8);
      const shield=attacker.getObjectByName('shield');
      const rest=shield?.position.clone();
      const film=directDuel(signatures[piece],white,attacker,target,[attacker,target],effects,camera,false,bonus);
      film.enter(1);
      const arm=attacker.getObjectByName('right-arm')!,hand=arm.getObjectByName('right-hand')!;
      const thumb=hand.getObjectByName('right-thumb')!;
      const elbow=arm.getObjectByName('elbow')!;
      expect(arm.position.x).toBeLessThan(0);
      expect(thumb.position.x).toBeGreaterThan(0);
      if(piece==='p'){
        expect(shield?.parent?.name).toBe('left-hand');
        expect(shield?.parent?.parent?.name).toBe('left-arm');
        expect(attacker.getObjectByName('left-arm')!.position.x).toBeGreaterThan(0);
      }
      const localX=(part:T.Object3D)=>attacker.worldToLocal(part.getWorldPosition(new T.Vector3())).x;
      for(let i=0;i<=120;i++){
        film.pose(i/120);
        if(shield)expect(localX(shield)).toBeGreaterThan(0);
        if(!arm.visible)continue;
        expect(localX(hand)).toBeLessThan(0);
        expect(hand.matrixWorld.determinant()).toBeGreaterThan(0);
        const forearm=hand.position.clone().sub(elbow.position);
        const axis=new T.Vector3(0,1,0).applyQuaternion(hand.quaternion);
        const bend=axis.angleTo(forearm);
        if(piece==='k')expect(bend).toBeLessThan(Math.PI/4);
        else expect(Math.abs(bend-Math.PI/2)).toBeLessThan(.89);
      }
      film.detach(bonus);film.finish();
      expect(attacker.getObjectByName('right-arm')).toBeUndefined();
      expect(attacker.getObjectByName('left-arm')).toBeUndefined();
      if(shield){
        expect(shield.parent).toBe(attacker);
        expect(shield.position).toEqual(rest);
      }
      if(bonus){
        expect(target.parent).toBe(root);
        expect(target.visible).toBe(true);
        expect(target.position.distanceTo(square)).toBeLessThan(.0001);
        expect(target.scale.y).toBeCloseTo(.92);
      }
      release(root);
      if(!bonus)release(target);
    }
  });

  it('keeps the muzzle closed and both nostrils on the head throughout a leap',()=>{
    for(const white of [true,false]){
      const knight=castPiece('n',white);
      const mount=mountKnight(knight,white);
      const muzzle=knight.getObjectByName('muzzle')!;
      expect(muzzle.children).toHaveLength(2);
      for(const lift of [0,.5,1]){
        mount.pose(1,.17,lift);
        const from=muzzle.localToWorld(new T.Vector3(0,-.8,0));
        const aim=muzzle.localToWorld(new T.Vector3(0,-.24,0));
        const ray=new T.Raycaster(from,aim.sub(from).normalize());
        expect(ray.intersectObject(muzzle,false)[0]!.distance).toBeLessThan(.4);
      }
      mount.dispose();
      expect(knight.getObjectByName('muzzle')).toBe(muzzle);
      release(knight);
    }
  });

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
      const arm=effects.getObjectByName('right-arm');
      if(piece==='p'||piece==='k')expect(arm).toBeDefined();
      let lengths:number[]|undefined;
      for(let i=0;i<=100;i++){
        director.pose(i/100);
        effects.updateMatrixWorld(true);
        effects.traverse(node=>{
          if(!node.matrixWorld.elements.every(Number.isFinite))throw Error('Non-finite pose for '+piece+' at '+i);
        });
        expect(camera.position.toArray().every(Number.isFinite)).toBe(true);
        if(arm?.visible){
          const elbow=arm.getObjectByName('elbow')!,palm=arm.getObjectByName('right-hand')!;
          const current=[elbow.position.length(),palm.position.distanceTo(elbow.position)];
          lengths??=current;
          expect(current[0]).toBeCloseTo(lengths[0]!,6);
          expect(current[1]).toBeCloseTo(lengths[1]!,6);
          expect(arm.scale.x).toBe(arm.scale.y);
          expect(arm.scale.x).toBe(arm.scale.z);
        }
      }
      if(arm)expect(lengths).toBeDefined();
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
