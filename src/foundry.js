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
 for(let i=0;i<4;i++)texture('hero'+i,48,48,()=>{rect(0x142b3a,10,3,25,43);rect(0x4ba2ad,12,4,21,14);rect(0xc6f4db,23,8,12,6);rect(0x33738a,10,19,25,15);rect(0x9ebac0,29,21,17,9);rect(0x5caeb7,13,34,8,10-(i%2)*3);rect(0x8eb8c4,26,34,8,7+(i%2)*3);rect(0xe7b65e,15,22,5,5)});
 texture('enemy',32,24,()=>{rect(0x452d29,1,6,30,17);rect(0xc37a45,4,3,24,14);rect(0xffdc70,18,7,9,4);rect(0x83939b,4,19,7,5);rect(0x83939b,22,19,7,5)});
 texture('boss',80,80,()=>{rect(0x382d35,8,10,64,65);rect(0xa54e37,13,8,54,53);rect(0xe3a052,20,14,40,18);rect(0xffe28b,25,19,30,6);rect(0x71848a,0,34,22,22);rect(0x71848a,58,34,22,22);rect(0x9a6a4e,13,61,22,17);rect(0x9a6a4e,45,61,22,17)});
 texture('shot',12,5,()=>rect(0xffdd72,0,0,12,5));texture('hostile',9,9,()=>rect(0xff754b,0,0,9,9));g.destroy();
 this.anims.create({key:'run',frames:[0,1,2,3].map(i=>({key:'hero'+i})),frameRate:12,repeat:-1});
 this.physics.world.setBounds(0,0,2560,360);this.cameras.main.setBounds(0,0,2560,360);
 for(let x=0;x<2560;x+=96){this.add.rectangle(x+40,150,78,250,0x25394a);this.add.rectangle(x+20,100,9,190,0x3a5260);this.add.rectangle(x+55,80,20,5,0xb87a44)}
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
 for(const [x,y,label,action] of [[42,278,'◀','left'],[112,278,'▶','right'],[595,278,'JUMP','jump'],[510,278,'FIRE','fire'],[595,213,'DASH','dash'],[510,213,'CHG','charge'],...(this.won?[[425,278,'PULSE','pulse']]:[])]){
 const b=this.add.text(x,y,label,{fontSize:'18px',backgroundColor:'#20394d',padding:{x:12,y:14}}).setOrigin(.5).setScrollFactor(0).setDepth(20).setInteractive();b.on('pointerdown',p=>{this.held[p.id]=action;if(action==='charge')this.chargeStart=this.time.now;if(action==='pulse'&&this.won)this.fire(4)});}
 this.game.events.on('blur',()=>{this.held={};this.scene.pause()});this.game.events.on('focus',()=>this.scene.resume());
 this.hud=this.add.text(12,10,'',{fontSize:'15px',backgroundColor:'#142331'}).setScrollFactor(0).setDepth(20);
 this.add.text(630,10,'MENU',{fontSize:'14px',backgroundColor:'#20394d'}).setOrigin(1,0).setScrollFactor(0).setDepth(20).setInteractive().on('pointerdown',()=>location.reload());
 this.nextBoss=0;
 }
 save(){try{localStorage.setItem(KEY,JSON.stringify({schemaVersion:1,checkpoint:this.checkpoint,upgrade:this.upgrade,won:this.won}));this.saveError=false}catch{this.saveError=true}}
 fire(power=1){if(!this.hero?.active||this.finished)return;const d=this.hero.flipX?-1:1;const s=this.shots.create(this.hero.x+d*25,this.hero.y-5,'shot');s.power=power;s.setScale(power>1?2:1);s.setVelocityX(d*420);s.expires=this.time.now+1800}
 damage(n){if(this.time.now<this.hurtUntil||this.finished)return;this.hurtUntil=this.time.now+900;this.hp-=n;if(this.hp<=0){this.hp=this.upgrade?120:100;this.hero.setPosition(this.checkpoint,250);this.hero.setVelocity(0);this.boss.hp=24;this.hostile.clear(true,true)}}
 finish(){if(this.finished)return;this.finished=true;this.won=true;this.checkpoint=80;this.save();this.boss.destroy();this.add.text(320,150,'FOUNDRY COMPLETE\nThermal Pulse acquired\nTap MENU to replay',{fontSize:'22px',align:'center',backgroundColor:'#142331',padding:{x:15,y:15}}).setOrigin(.5).setScrollFactor(0).setDepth(30);this.hero.setVelocityX(0)}
 update(t){if(this.finished)return;const h=Object.values(this.held),left=this.keys.left.isDown||h.includes('left'),right=this.keys.right.isDown||h.includes('right'),speed=this.extra.SHIFT.isDown||h.includes('dash')?260:150;this.hero.setVelocityX(left?-speed:right?speed:0);if(left||right){this.hero.setFlipX(left);this.hero.play('run',true)}else{this.hero.anims.stop();this.hero.setTexture('hero0')}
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
