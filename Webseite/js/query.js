importScripts('sql-asm.js');
onmessage=async({data})=>{
 try{
  const SQL=await initSqlJs(),db=new SQL.Database();
  db.run("CREATE TABLE fach(id INTEGER PRIMARY KEY, name TEXT); CREATE TABLE projekt(titel TEXT, fach_id INTEGER, team INTEGER); INSERT INTO fach VALUES (1,'Gestaltung'),(2,'Webentwicklung'),(3,'Physical Computing'),(4,'Programmieren'); INSERT INTO projekt VALUES ('Smart Cloth',1,1),('Outer Space',1,1),('Layan',1,0),('Creed',1,0),('Mode-Shop',2,0),('Sun Breathing',3,NULL),('Herzspinnen',4,0); PRAGMA query_only=ON;");
  if(!/^\s*select\s/i.test(data))throw Error('Beginne mit SELECT. Die Beispieldaten sind schreibgeschützt.');
  const stmt=db.prepare(data),columns=stmt.getColumnNames(),values=[];
  while(stmt.step()&&values.length<100)values.push(stmt.get());
  postMessage({columns,values});
 }catch(e){postMessage({error:e.message})}
};
