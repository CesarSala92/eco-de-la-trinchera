/* Puntos (15/10/7/5) y clasificación con desempates. Lo usan index.html y brigada.html. */
const pts=(r,l)=>r==="E"?[10,"E"]:r==="np"+l?[5,"D"]:r===l||r==="np"+(l==="A"?"B":"A")?[15,"V"]:[7,"D"];
function tabla(G){
  const T=DATOS.bandas.map(b=>({b,p:0,pj:0,V:0,E:0,D:0,dif:0,baj:0,ges:0})),t=Object.fromEntries(T.map(x=>[x.b.id,x]));
  for(const g of G)for(const[l,o]of[["A","B"],["B","A"]]){const x=t[g[l.toLowerCase()]],[n,k]=pts(g.resultado,l);x.p+=n;x.pj++;x[k]++;x.dif+=(g["pv"+l]||0)-(g["pv"+o]||0);x.baj+=g["bajas"+l]||0;x.ges+=g["gestas"+l].length}
  const dir=(x,y)=>G.reduce((s,g)=>{const a=pts(g.resultado,"A")[0],b=pts(g.resultado,"B")[0];return g.a===x&&g.b===y?s+b-a:g.a===y&&g.b===x?s+a-b:s},0);
  return T.sort((x,y)=>y.p-x.p||dir(x.b.id,y.b.id)||y.dif-x.dif||y.pj-x.pj||x.b.jugador.localeCompare(y.b.jugador));
}
