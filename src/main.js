const button=document.querySelector('#start');
const launcher=document.querySelector('#launcher');
const parent=document.querySelector('#game');
const status=document.querySelector('#boot-status');status.textContent='Revision 7 — game script ready. Tap to start.';
button.addEventListener('click',async()=>{
 button.disabled=true;status.textContent='Loading Alloy Force…';
 try{
 const [{default:Phaser},{Foundry}]=await Promise.all([import('phaser'),import('./foundry.js')]);
 parent.hidden=false;launcher.hidden=true;
 await new Promise(resolve=>requestAnimationFrame(resolve));
 const game=new Phaser.Game({type:Phaser.CANVAS,parent:'game',width:640,height:360,pixelArt:true,backgroundColor:'#172737',scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},input:{activePointers:4},physics:{default:'arcade',arcade:{gravity:{y:650}}},scene:[Foundry]});
 const fail=e=>{game.destroy(true);parent.hidden=true;launcher.hidden=false;button.disabled=false;status.textContent='Game startup failed: '+(e.message||String(e));};
 window.addEventListener('error',e=>fail(e.error||e.message),{once:true});
 }catch(e){parent.hidden=true;launcher.hidden=false;button.disabled=false;status.textContent='Game startup failed: '+e.message;}
});
