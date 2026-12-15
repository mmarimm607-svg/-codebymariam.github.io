const query=document.querySelector('textarea'), results=document.querySelector('#results');
let worker, timeout;
function run(){
 clearTimeout(timeout);
 if(worker)worker.terminate();
 results.textContent='Abfrage läuft …';
 worker=new Worker('js/query.js');
 const finish=message=>{clearTimeout(timeout);worker.terminate();results.textContent=message};
 worker.onerror=()=>finish('Bitte die Seite über den lokalen Server oder GitHub Pages öffnen.');
 timeout=setTimeout(()=>finish('Zeitlimit erreicht. Bitte vereinfache die Abfrage.'),5000);
 worker.onmessage=({data})=>{
  finish(data.error||'');
  if(data.error)return;
  const {columns,values}=data;
  const table=document.createElement('table');
  for(const [i,row] of [columns,...values].entries()){
   const tr=table.insertRow();
   for(const v of row){
    const c=document.createElement(i?'td':'th');c.textContent=v??'NULL';tr.append(c);
   }
  }
  results.append(values.length+' Treffer',table);
 };
 worker.postMessage(query.value);
}
document.querySelectorAll('.preset').forEach(b=>b.onclick=()=>{query.value=b.dataset.sql;run()});
document.querySelector('#execute').onclick=run;
run();
