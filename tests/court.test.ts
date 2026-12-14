import { expect,it } from 'vitest';
import { Group } from 'three';
import { courtroom } from '../src/scene/Court';

it('клітка падає після вироку, замок з’являється лише на зачинених дверцятах',()=>{
  const stage=new Group(),king=new Group();
  const pose=courtroom(stage,new Group(),king);
  const cage=stage.getObjectByName('cage')!;
  const gate=stage.getObjectByName('gate')!;
  const lock=stage.getObjectByName('lock')!;
  pose(.22);
  expect(cage.visible).toBe(false);
  pose(.41);
  expect(cage.visible).toBe(true);
  expect(cage.position.y).toBeGreaterThan(0);
  pose(.45);
  expect(cage.position.y).toBeCloseTo(0);
  expect(gate.rotation.y).toBeLessThan(-Math.PI/2);
  pose(.67);
  expect(king.position.z).toBeGreaterThan(.3);
  for(let i=0;i<=200;i++){
    pose(i/200);
    expect(cage.position.y).toBeGreaterThanOrEqual(-1e-6);
    expect(gate.rotation.y).toBeLessThanOrEqual(0);
    if(lock.visible) expect(gate.rotation.y).toBeCloseTo(0,1);
  }
  expect(lock.visible).toBe(true);
  expect(lock.scale.x).toBeCloseTo(1);
  expect(king.position.z).toBeCloseTo(0);
});
