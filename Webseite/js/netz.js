const pick = id => document.getElementById(id);
const points = [[50,125],[205,55],[205,195],[390,125],[550,125]];
const links = [[0,1,6],[1,3,7],[0,2,9],[2,3,12],[3,4,5]];
const names = ['PC','A','B','C','Server'];
const svg = pick('map');
let frame;
function draw(send=false){
 cancelAnimationFrame(frame);
 const blocked=Number(pick('cut').value);
 let markup='';
 const dist=[0,Infinity,Infinity,Infinity,Infinity], prev=[];
 links.forEach(([a,b,c],i)=>{
  const [x,y]=points[a], [u,v]=points[b];
  markup+='<path d="M'+x+' '+y+' L'+u+' '+v+'" stroke="'+(i===blocked?'#ba4235" stroke-dasharray="6 6':'#9a735c')+'" stroke-width="4"/><text x="'+(x+u)/2+'" y="'+((y+v)/2-12)+'">'+(i===blocked?'×':c)+'</text>';
 });
 // Kürzeste Laufzeit durch wiederholtes Prüfen aller Verbindungen
 for(let k=1;k<points.length;k++) links.forEach(([a,b,c],i)=>{
  if(i===blocked)return;
  for(const [u,v] of [[a,b],[b,a]]) if(dist[u]+c<dist[v]){dist[v]=dist[u]+c;prev[v]=u}
 });
 const route=[];
 if(isFinite(dist[4]))for(let v=4;v!==undefined;v=prev[v])route.unshift(v);
 if(route.length)markup+='<polyline points="'+route.map(i=>points[i].join(',')).join(' ')+'" stroke="#2e7758" stroke-width="6" fill="none"/>';
 points.forEach(([x,y],i)=>markup+='<circle cx="'+x+'" cy="'+y+'" r="36" fill="#46261c"/><text x="'+x+'" y="'+(y+6)+'" fill="white">'+names[i]+'</text>');
 svg.innerHTML=markup+'<circle id="dot" r="10" cx="50" cy="125"/>';
 const msg=pick('route');
 if(!route.length){msg.textContent='Server unerreichbar. Beide Wege führen über C. Stelle die Verbindung zum Server wieder her.';return}
 const summary=route.map(i=>names[i]).join(' → ')+' · '+dist[4]+' ms';
 msg.textContent=summary;
 if(!send)return;
 const start=performance.now();
 function move(now){
  const t=matchMedia('(prefers-reduced-motion: reduce)').matches?dist[4]:Math.min(dist[4],(now-start)/95);
  let j=1;
  while(dist[route[j]]<t)j++;
  const a=route[j-1],b=route[j],f=(t-dist[a])/(dist[b]-dist[a]);
  ['cx','cy'].forEach((attr,k)=>pick('dot').setAttribute(attr,points[a][k]+f*(points[b][k]-points[a][k])));
  if(t<dist[4])frame=requestAnimationFrame(move);
  else msg.textContent='Angekommen · '+summary;
 }
 frame=requestAnimationFrame(move);
}
pick('cut').onchange=()=>draw();
pick('send').onclick=()=>draw(true);
draw();
