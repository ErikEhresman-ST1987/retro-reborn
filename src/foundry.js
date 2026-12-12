import Phaser from 'phaser';
const KEY='retro-reborn.alloy-force.save';
export class Foundry extends Phaser.Scene {
 constructor(){super('foundry')}
 create(){
 this.hp=100;this.checkpoint=80;this.upgrade=false;this.won=false;this.nextShot=0;this.hurtUntil=0;this.held={};this.chargeStart=0;
 try{const s=JSON.parse(localStorage.getItem(KEY));if(s?.schemaVersion===1){this.checkpoint=s.checkpoint===1200?1200:80;this.upgrade=!!s.upgrade;this.won=!!s.won}}catch{}
 const g=this.make.graphics({add:false});
 const texture=(key,w,h,draw)=>{g.clear();draw(g);g.generateTexture(key,w,h)};
 const rect=(c,x,y,w,h)=>g.fillStyle(c).fillRect(x,y,w,h);
 texture('tile',32,16,()=>{rect(0x455664,0,0,32,16);rect(0x9caeb3,0,0,32,3);rect(0x263945,2,6,28,8);rect(0x73838a,3,7,3,3);rect(0x73838a,26,7,3,3)});
 for(let i=0;i<6;i++)texture('hero'+i,48,48,()=>{
 const stride=[0,3,5,0,-3,-5][i];
 const armor=(x,y,w,h)=>{rect(0x101c2c,x-1,y-1,w+2,h+2);rect(0x25516b,x,y,w,h);rect(0x4597aa,x+1,y+1,w-2,h-3);rect(0x9ed6cf,x+2,y+1,w-4,2);rect(0x18384d,x+2,y+h-3,w-4,2)};
 armor(13-stride,32,8,10);armor(24+stride,32,8,10);armor(11-stride,41,12,5);armor(22+stride,41,12,5);
 armor(8,19,8,14);armor(15,17,18,17);rect(0x17283a,19,21,10,9);rect(0xe6b85c,21,23,6,5);rect(0xffe3a0,22,23,3,2);
 armor(13,4,23,14);rect(0x14263a,23,8,14,8);rect(0x8ce8d9,25,9,11,4);rect(0xd8fff0,25,9,5,1);rect(0x24516b,11,8,4,8);rect(0x92b9c5,16,3,14,2);
 armor(29,20,10,12);armor(34,22,12,8);rect(0x172b3c,43,23,4,6);rect(0xf5c36a,44,24,2,3);
 });
 texture('enemy',32,24,()=>{rect(0x18212c,1,7,30,15);rect(0x724438,4,5,24,13);rect(0xc47b48,6,4,20,8);rect(0xe6b36b,8,5,15,2);rect(0x252c38,15,9,13,6);rect(0xffba55,18,10,8,3);for(const x of [4,22]){rect(0x151e29,x,17,8,7);rect(0x74828b,x+1,18,6,4);rect(0x374956,x+3,19,2,3)}rect(0x9ba9aa,0,11,5,4)});
 texture('boss',80,80,()=>{rect(0x17222d,8,10,64,65);rect(0x743c35,14,9,52,51);rect(0xb65b3b,18,12,44,44);rect(0xe9a35c,20,13,40,4);rect(0x26313b,24,20,32,15);rect(0xffc75d,27,23,26,6);rect(0xffedab,29,23,12,2);rect(0x353e48,28,39,24,17);for(let x=30;x<52;x+=5)rect(0xe38d42,x,42,2,11);for(const x of [0,58]){rect(0x182630,x,33,22,24);rect(0x687b85,x+2,35,18,20);rect(0xb5bdb7,x+3,36,15,3);rect(0x313f4a,x+5,44,12,9)}for(const x of [12,45]){rect(0x263440,x,59,23,19);rect(0x94684e,x+2,61,19,13);rect(0xc9a075,x+3,62,16,3)}});
 texture('shot',12,5,()=>rect(0xffdd72,0,0,12,5));texture('hostile',9,9,()=>rect(0xff754b,0,0,9,9));g.destroy();
 this.anims.create({key:'run',frames:[0,1,2,3,4,5].map(i=>({key:'hero'+i})),frameRate:12,repeat:-1});
 this.physics.world.setBounds(0,0,2560,360);this.cameras.main.setBounds(0,0,2560,360);
 const bg=this.add.graphics();bg.fillStyle(0x111d2b).fillRect(0,0,2560,360);
 for(let x=0;x<2560;x+=128){bg.fillStyle(0x203344).fillRect(x+8,24,112,282);bg.fillStyle(0x293f50).fillRect(x+12,28,104,5);bg.fillStyle(0x172633).fillRect(x+18,48,92,190);for(let y=56;y<235;y+=24){bg.fillStyle(0x344b59).fillRect(x+22,y,84,3)}bg.fillStyle(0x3b505b).fillRect(x,0,9,310);bg.fillStyle(0x17232e).fillRect(x+9,0,4,310);for(let y=16;y<300;y+=32)bg.fillStyle(0x84908b).fillRect(x+2,y,3,3);
 if(x%256===0){bg.fillStyle(0x111b25).fillRect(x+35,112,72,134);bg.fillStyle(0x59636a).fillRect(x+39,116,64,126);bg.fillStyle(0x292e36).fillRect(x+45,125,52,106);bg.fillStyle(0x873e2b).fillRect(x+50,152,42,67);bg.fillStyle(0xe08036).fillRect(x+54,170,34,45);bg.fillStyle(0xffbc59).fillRect(x+59,190,24,24);for(let j=0;j<4;j++)bg.fillStyle(0x3c4145).fillRect(x+49+j*13,148,4,74);}
 }
 for(const y of [42,91,266]){bg.fillStyle(0x101a24).fillRect(0,y-2,2560,13);bg.fillStyle(0x50616a).fillRect(0,y,2560,8);bg.fillStyle(0x87918e).fillRect(0,y,2560,2);for(let x=0;x<2560;x+=64)bg.fillStyle(0x283b47).fillRect(x,y-2,5,12)}
 bg.fillStyle(0x283642).fillRect(0,328,2560,32);for(let x=0;x<2560;x+=32){bg.fillStyle(0x43515a).fillRect(x+2,333,28,4);bg.fillStyle(0x151f29).fillRect(x+4,340,24,15)}
 this.floor=this.physics.add.staticGroup();for(let x=16;x<2560;x+=32)this.floor.create(x,320,'tile');
 for(const [x,y] of [[350,250],[382,250],[600,220],[632,220],[900,260],[932,260],[1550,245],[1582,245]])this.floor.create(x,y,'tile');
 this.hero=this.physics.add.sprite(this.checkpoint,260,'hero0').setCollideWorldBounds(true);this.hero.body.setSize(26,42);this.physics.add.collider(this.hero,this.floor);this.cameras.main.startFollow(this.hero,true,.12,.12);
 this.enemies=this.physics.add.group();for(const x of [420,720,1030,1450,1740,1930]){const e=this.enemies.create(x,280,'enemy');e.home=x;e.hp=3;e.setVelocityX(-40)}
 this.physics.add.collider(this.enemies,this.floor);this.boss=this.physics.add.sprite(2320,260,'boss').setImmovable(true);this.boss.hp=24;this.physics.add.collider(this.boss,this.floor);
 this.shots=this.physics.add.group({allowGravity:false});this.hostile=this.physics.add.group({allowGravity:false});
 this.physics.add.overlap(this.shots,this.enemies,(s,e)=>{e.hp-=s.power;s.destroy();if(e.hp<=0)e.destroy()});
 this.physics.add.overlap(this.shots,this.boss,(s,b)=>{b.hp-=s.power;s.destroy();if(b.hp<=0)this.finish()});
 this.physics.add.overlap(this.hero,this.enemies,()=>this.damage(12));this.physics.add.overlap(this.hero,this.boss,()=>this.damage(18));this.physics.add.overlap(this.hero,this.hostile,(_,s)=>{s.destroy();this.damage(10)});
 this.hazards=[520,1100,1660].map(x=>this.add.rectangle(x,306,48,10,0xe47b39));
 this.marker=this.add.rectangle(1200,275,8,60,0x55dfac);this.pickup=this.add.rectangle(616,193,15,15,0x80f0d4).setVisible(!this.upgrade);
 if(this.upgrade)this.hp=120;this.keys=this.input.keyboard.createCursorKeys();this.extra=this.input.keyboard.addKeys('SHIFT,Z,X,C');
 const release=p=>{if(this.held[p.id]==='charge'&&this.time.now-(this.chargeStart||0)>=500)this.fire(3);delete this.held[p.id]};
 this.input.on('pointerup',release);this.input.on('pointerupoutside',release);
 for(const [x,y,label,action] of [[42,278,'◀','left'],[112,278,'▶','right'],[595,278,'JUMP','jump'],[510,278,'FIRE','fire'],[78,213,'DASH','dash'],[510,213,'CHG','charge'],...(this.won?[[425,278,'PULSE','pulse']]:[])]){
 const b=this.add.text(x,y,label,{fontSize:'18px',backgroundColor:'#20394d',padding:{x:12,y:14}}).setOrigin(.5).setScrollFactor(0).setDepth(20).setAlpha(.48).setInteractive();b.on('pointerdown',p=>{this.held[p.id]=action;if(action==='charge')this.chargeStart=this.time.now;if(action==='pulse'&&this.won)this.fire(4)});}
 this.game.events.on('blur',()=>{this.held={};this.scene.pause()});this.game.events.on('focus',()=>this.scene.resume());
 this.hud=this.add.text(12,10,'',{fontSize:'15px',backgroundColor:'#142331'}).setScrollFactor(0).setDepth(20);
 this.add.text(630,10,'MENU',{fontSize:'14px',backgroundColor:'#20394d'}).setOrigin(1,0).setScrollFactor(0).setDepth(20).setInteractive().on('pointerdown',()=>location.reload());
 this.nextBoss=0;
 }
 save(){try{localStorage.setItem(KEY,JSON.stringify({schemaVersion:1,checkpoint:this.checkpoint,upgrade:this.upgrade,won:this.won}));this.saveError=false}catch{this.saveError=true}}
 fire(power=1){if(!this.hero?.active||this.finished)return;const d=this.hero.flipX?-1:1;const s=this.shots.create(this.hero.x+d*25,this.hero.y-5,'shot');s.power=power;s.setScale(power>1?2:1);s.setVelocityX(d*420);s.expires=this.time.now+1800}
 damage(n){if(this.time.now<this.hurtUntil||this.finished)return;this.hurtUntil=this.time.now+900;this.hp-=n;if(this.hp<=0){this.hp=this.upgrade?120:100;this.hero.setPosition(this.checkpoint,250);this.hero.setVelocity(0);this.boss.hp=24;this.hostile.clear(true,true)}}
 finish(){if(this.finished)return;this.finished=true;this.won=true;this.checkpoint=80;this.save();this.boss.destroy();this.add.text(320,150,'FOUNDRY COMPLETE\nThermal Pulse acquired\nTap MENU to replay',{fontSize:'22px',align:'center',backgroundColor:'#142331',padding:{x:15,y:15}}).setOrigin(.5).setScrollFactor(0).setDepth(30);this.hero.setVelocityX(0)}
 update(t){if(this.finished)return;const h=Object.values(this.held),left=this.keys.left.isDown||h.includes('left'),right=this.keys.right.isDown||h.includes('right'),speed=this.extra.SHIFT.isDown||h.includes('dash')?260:150;this.hero.setVelocityX(left?-speed:right?speed:(h.includes('dash')||this.extra.SHIFT.isDown)?(this.hero.flipX?-speed:speed):0);if(left||right){this.hero.setFlipX(left);this.hero.play('run',true)}else{this.hero.anims.stop();this.hero.setTexture('hero0')}
 if((this.keys.up.isDown||h.includes('jump'))&&this.hero.body.blocked.down)this.hero.setVelocityY(-340);
 if((this.extra.Z.isDown||h.includes('fire'))&&t>=this.nextShot){this.fire(1);this.nextShot=t+240}if(Phaser.Input.Keyboard.JustUp(this.extra.X))this.fire(3);if(this.won&&Phaser.Input.Keyboard.JustDown(this.extra.C))this.fire(4);
 for(const e of this.enemies.getChildren()){if(e.x<e.home-65)e.setVelocityX(40);if(e.x>e.home+65)e.setVelocityX(-40)}
 for(const s of [...this.shots.getChildren(),...this.hostile.getChildren()])if(t>s.expires)s.destroy();
 if(this.hero.x>1200&&this.checkpoint!==1200){this.checkpoint=1200;this.hp=this.upgrade?120:100;this.save()}
 if(!this.upgrade&&Phaser.Math.Distance.Between(this.hero.x,this.hero.y,616,193)<30){this.upgrade=true;this.pickup.setVisible(false);this.hp=120;this.save()}
 for(const a of this.hazards)if(Math.abs(this.hero.x-a.x)<28&&this.hero.y>275)this.damage(15);
 if(this.hero.x>2000&&t>this.nextBoss){const s=this.hostile.create(this.boss.x-40,this.boss.y,'hostile');s.setVelocityX(-210);s.expires=t+3000;this.nextBoss=t+1100}
 this.hud.setText('HP '+this.hp+' | '+(this.checkpoint===1200?'Checkpoint':'Foundry')+(this.won?' | Thermal Pulse: C':'')+(this.saveError?' | SAVE FAILED':'')+(this.hero.x>2000?' | Guardian '+this.boss.hp:''));
 }
}
