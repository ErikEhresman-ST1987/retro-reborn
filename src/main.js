import Phaser from 'phaser';
import { Foundry } from './foundry.js';
document.querySelector('#start').addEventListener('click',()=>{
 document.querySelector('#launcher').hidden=true;
 document.querySelector('#game').hidden=false;
 new Phaser.Game({type:Phaser.AUTO,parent:'game',width:640,height:360,pixelArt:true,backgroundColor:'#172737',scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},input:{activePointers:4},physics:{default:'arcade',arcade:{gravity:{y:650}}},scene:[Foundry]});
},{once:true});
