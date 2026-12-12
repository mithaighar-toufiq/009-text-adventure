"use strict";
// Story graph. Choice fields: text, to, hp (delta), give (item), need (item required),
// needText (disabled reason), log (extra line shown in the journal).
const NODES={
start:{title:"The Village of Kalapur",text:"<p>Rain has flooded the river three nights in a row. The old temple bell, which warns the village of floods, has fallen silent — its rope snapped and the bell chamber is locked.</p><p>The sarpanch asks you, the village bell-keeper's apprentice, to reach the temple on the hill and ring the bell before tonight's storm.</p>",
 choices:[{text:"Take the forest path (shorter, darker)",to:"forest"},
          {text:"Take the river road (longer, open)",to:"river"},
          {text:"Visit the blacksmith first",to:"smith"}]},
smith:{title:"The Blacksmith",text:"<p>Old Bhaskar is shoeing a horse. He listens, then hands you a sturdy iron hook. 'For the bell rope, beta. And take this roti — the hill is steep.'</p>",
 choices:[{text:"Thank him and take the forest path",to:"forest",give:"Iron hook"},
          {text:"Thank him and take the river road",to:"river",give:"Iron hook"}]},
forest:{title:"The Dark Forest",text:"<p>The path is slick with mud. Halfway through, you hear a low growl — a wild dog guards a fallen log across the path, teeth bared.</p>",
 choices:[{text:"Throw your roti to distract it",to:"forest2",hp:0},
          {text:"Run past it",to:"forest2",hp:-20,log:"The dog nipped your leg as you ran. -20 health."},
          {text:"Climb over the rocks beside the path",to:"forest2",hp:-10,log:"You slipped on wet rock. -10 health."}]},
forest2:{title:"A Hut in the Trees",text:"<p>Beyond the log stands a woodcutter's hut, door ajar. Inside: a coil of strong rope and a lantern, still warm. The woodcutter is nowhere to be seen.</p>",
 choices:[{text:"Take the rope and lantern, leave a coin",to:"hill",give:"Rope"},
          {text:"Take only the lantern",to:"hill",give:"Lantern"},
          {text:"Take nothing and hurry on",to:"hill"}]},
river:{title:"The River Road",text:"<p>The river is brown and fast. The wooden bridge has lost two planks in the middle. An old ferryman sits by his boat, watching you.</p>",
 choices:[{text:"Pay the ferryman to row you across",to:"ferry"},
          {text:"Jump the gap in the bridge",to:"hill",hp:-15,log:"You landed badly on the far planks. -15 health."},
          {text:"Wade through the shallows",to:"hill",hp:-25,log:"The current knocked you down twice. -25 health."}]},
ferry:{title:"The Ferryman",text:"<p>'No money needed, bell-keeper,' the ferryman says. 'Ring that bell and we are even.' Mid-river he points at a brass key hanging in his boat. 'Temple side-door key. The priest left it with me years ago.'</p>",
 choices:[{text:"Take the brass key and thank him",to:"hill",give:"Brass key"},
          {text:"Refuse — you will find another way in",to:"hill"}]},
hill:{title:"The Temple Hill",text:"<p>Thunder rolls in the distance. The temple stands above you, its bell tower dark. The main door is chained. A narrow side door sits in shadow, and a rain-pipe runs up the tower wall.</p>",
 choices:[{text:"Unlock the side door",to:"inside",need:"Brass key",needText:"needs the Brass key"},
          {text:"Climb the rain-pipe to the bell chamber",to:"climb"},
          {text:"Force the chained main door",to:"door",hp:-15,log:"The chain held. Your shoulder did not enjoy that. -15 health."}]},
door:{title:"The Chained Door",text:"<p>The chain is old but thick. Behind the temple you spot a cracked window, just wide enough to squeeze through.</p>",
 choices:[{text:"Squeeze through the cracked window",to:"inside",hp:-10,log:"Broken glass scratched your arm. -10 health."},
          {text:"Go back and climb the rain-pipe",to:"climb"}]},
climb:{title:"The Rain-Pipe",text:"<p>The pipe is wet and cold. Halfway up, a bracket creaks and bends under your weight.</p>",
 choices:[{text:"Tie yourself to the pipe with the rope",to:"chamber",need:"Rope",needText:"needs the Rope"},
          {text:"Hook the iron hook over the ledge and haul up",to:"chamber",need:"Iron hook",needText:"needs the Iron hook"},
          {text:"Climb fast before it breaks",to:"fall",hp:-35,log:"The bracket snapped. You fell into the bushes. -35 health."}]},
fall:{title:"In the Bushes",text:"<p>You are bruised but alive. The storm is close now — you can smell the rain. The cracked window behind the temple is your remaining way in.</p>",
 choices:[{text:"Squeeze through the cracked window",to:"inside",hp:-10,log:"Broken glass scratched your arm. -10 health."},
          {text:"Give up and run home",to:"end_giveup"}]},
inside:{title:"Inside the Temple",text:"<p>Darkness, incense, and dripping water. Stone steps spiral up to the bell chamber. Halfway up, a step crumbles under your foot in the dark.</p>",
 choices:[{text:"Light the way with the lantern",to:"chamber",need:"Lantern",needText:"needs the Lantern"},
          {text:"Feel your way up slowly",to:"chamber",hp:-10,log:"You stumbled on the broken step. -10 health."}]},
chamber:{title:"The Bell Chamber",text:"<p>The great bell hangs above you, silent. Its rope is snapped — only a short frayed end remains, just out of easy reach. The storm is minutes away. The village below is lighting lamps, unaware.</p>",
 choices:[{text:"Tie your rope to the bell and pull",to:"end_hero",need:"Rope",needText:"needs the Rope"},
          {text:"Catch the frayed end with the iron hook and pull",to:"end_hero",need:"Iron hook",needText:"needs the Iron hook"},
          {text:"Jump and grab the frayed end",to:"jump"},
          {text:"Strike the bell with a loose stone",to:"end_stone"}]},
jump:{title:"The Leap",text:"<p>You jump. Your fingers close on the frayed rope — it holds for one glorious ring, then snaps completely, dropping you to the chamber floor.</p>",
 choices:[{text:"Ring it again by striking with a stone",to:"end_stone",hp:-15,log:"The fall winded you. -15 health."},
          {text:"Shout a warning from the tower",to:"end_shout"}]},
end_hero:{ending:"hero",title:"Ending: The Bell Rings True",text:"<p class='ending'>The bell's voice rolls over Kalapur — deep, clear, unmistakable.</p><p>Lamps move below as families climb to high ground. By morning the river has taken two fields and no lives. The sarpanch presses a marigold garland over your head, and Bhaskar the blacksmith just grins: 'Bell-keeper,' he says, 'proper one now.'</p>"},
end_stone:{ending:"stone",title:"Ending: A Cracked Warning",text:"<p class='ending'>Stone on bronze — a harsh, cracked clang, again and again.</p><p>It is not the true bell-voice, but it is enough. Most of the village reaches high ground; a few cattle are lost. You are thanked, bandaged, and given a new rope to fit in the morning.</p>"},
end_shout:{ending:"shout",title:"Ending: A Voice in the Storm",text:"<p class='ending'>You shout until your throat burns, waving the lantern at the lamps below.</p><p>Some hear you. Some do not. The village survives the night, but two houses by the river are ruined — and you will always wonder if you could have done more.</p>"},
end_giveup:{ending:"giveup",title:"Ending: The Silent Bell",text:"<p class='ending'>You run home through the first sheets of rain.</p><p>The river rises in the night with no warning bell. Kalapur rebuilds, as villages do — but nobody asks you to keep the bell again.</p>"},
end_dead:{ending:"dead",title:"Ending: The Hill Keeps You",text:"<p class='ending'>Your strength gives out before the bell can speak.</p><p>The storm passes over a silent tower. Some endings are not about courage — only about arriving with enough left to finish.</p>"}
};
const $=id=>document.getElementById(id);
let state;
const END_KEY="tousi-adventure-endings-v1";
let foundEndings;try{foundEndings=new Set(JSON.parse(localStorage.getItem(END_KEY))||[]);}catch(e){foundEndings=new Set();}
function start(){
  state={node:"start",hp:100,inv:[],steps:0,log:[]};
  render();
}
function render(){
  const node=NODES[state.node];
  $("nodeTitle").textContent=node.title;
  $("nodeText").innerHTML=node.text;
  $("hpText").textContent=Math.max(0,state.hp);
  $("hpBar").style.width=Math.max(0,state.hp)+"%";
  $("hpBar").style.background=state.hp>50?"#7db35c":state.hp>25?"#c8a13a":"#c0392b";
  $("inv").textContent=state.inv.length?state.inv.join(", "):"empty";
  $("steps").textContent=state.steps;
  $("endings").textContent=foundEndings.size+" / 4";
  const box=$("choices");box.innerHTML="";
  (node.choices||[]).forEach(ch=>{
    const btn=document.createElement("button");
    const missing=ch.need&&!state.inv.includes(ch.need);
    btn.textContent=ch.text+(missing?" ("+ch.needText+")":"");
    btn.disabled=missing;
    btn.onclick=()=>choose(ch);
    box.appendChild(btn);
  });
  if(node.ending){
    const p=document.createElement("p");
    p.style.cssText="font-family:Arial;color:#c8a13a;font-weight:700";
    p.textContent="Story complete in "+state.steps+" steps with "+Math.max(0,state.hp)+" health left. Restart to find another ending.";
    box.appendChild(p);
  }
  $("log").innerHTML=state.log.length?"<b>Journal:</b><br>"+state.log.map(l=>"• "+l).join("<br>"):"";
  window.scrollTo({top:0,behavior:"smooth"});
}
function choose(ch){
  state.steps++;
  if(ch.give&&!state.inv.includes(ch.give)){state.inv.push(ch.give);state.log.push("Picked up: "+ch.give);}
  if(ch.hp){state.hp+=ch.hp;}
  if(ch.log)state.log.push(ch.log);
  state.node=state.hp<=0?"end_dead":ch.to;
  const node=NODES[state.node];
  if(node.ending&&node.ending!=="dead"){
    foundEndings.add(node.ending);
    try{localStorage.setItem(END_KEY,JSON.stringify([...foundEndings]));}catch(e){}
  }
  render();
}
$("restart").onclick=start;
start();
