import Phaser from 'phaser';
export class Foundry extends Phaser.Scene {
 constructor(){super('foundry')}
 create(){
 const g=this.make.graphics({add:false});
 g.fillStyle(0x657887).fillRect(0,0,32,16);g.fillStyle(0xaab8bd).fillRect(0,0,32,3);g.generateTexture('tile',32,16);g.clear();
 g.fillStyle(0x2a6d82).fillRect(8,3,16,13);g.fillStyle(0xbce4db).fillRect(13,6,12,5);g.fillStyle(0x468fa4).fillRect(6,16,20,17);g.fillStyle(0x9cb9c8).fillRect(24,18,8,8);g.fillRect(7,33,8,12);g.fillRect(18,33,8,12);g.generateTexture('hero',32,48);g.destroy();
 this.physics.world.setBounds(0,0,2400,360);this.cameras.main.setBounds(0,0,2400,360);
 this.floor=this.physics.add.staticGroup();
 for(let x=16;x<2400;x+=32)this.floor.create(x,320,'tile');
 for(const [x,y] of [[350,250],[382,250],[600,220],[632,220],[900,260],[932,260]])this.floor.create(x,y,'tile');
 this.hero=this.physics.add.sprite(80,260,'hero').setCollideWorldBounds(true);this.physics.add.collider(this.hero,this.floor);
 this.cameras.main.startFollow(this.hero,true,.12,.12);
 this.keys=this.input.keyboard.createCursorKeys();this.dash=this.input.keyboard.addKey('SHIFT');
 this.held={};this.input.on('pointerup',p=>{delete this.held[p.id]});this.input.on('pointerupoutside',p=>{delete this.held[p.id]});
 for(const [x,y,label,action] of [[45,275,'◀','left'],[115,275,'▶','right'],[590,275,'JUMP','jump'],[510,275,'DASH','dash']]){
 const b=this.add.text(x,y,label,{fontSize:'20px',backgroundColor:'#20394d',padding:{x:12,y:14}}).setOrigin(.5).setScrollFactor(0).setDepth(20).setInteractive();
 b.on('pointerdown',p=>{this.held[p.id]=action});b.on('pointerup',p=>{delete this.held[p.id]});
 }
 this.game.events.on('blur',()=>{this.held={}});
 this.add.text(12,12,'AF01 • Movement prototype',{fontSize:'14px'}).setScrollFactor(0).setDepth(20);
 }
 update(){const h=Object.values(this.held),left=this.keys.left.isDown||h.includes('left'),right=this.keys.right.isDown||h.includes('right'),speed=this.dash.isDown||h.includes('dash')?260:150;this.hero.setVelocityX(left?-speed:right?speed:0);if(left||right)this.hero.setFlipX(left);if((this.keys.up.isDown||h.includes('jump'))&&this.hero.body.blocked.down)this.hero.setVelocityY(-340);}
}
