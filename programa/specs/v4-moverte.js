// Día 4 — Lista: 6 atajos para moverte en tablas gigantes
const NN=["Andrés","Camila","Diego","Juliana","Mateo","Paula","Sergio","Valentina","Felipe","Natalia","Óscar","Daniela"];
const CC=["Cali","Bogotá","Medellín","Pasto","Neiva","Tunja"];
function bigRows(seed){const R=[{n:1,c:['<b>Fecha</b>','<b>Vendedor</b>','<b>Ciudad</b>','<b>Ventas</b>','<b>Meta</b>'],st:[]}];
  for(let i=2;i<=2000;i++) R.push({n:num(i),c:[`${(i%28)+1}/${seed}`,NN[(i*7)%12],CC[(i*5)%6],'$'+num(((i*37+seed*11)%90+10)*10000),i%3?'Sí':'No'],st:[]}); return R;}
const SHEETS={1:bigRows(1),2:bigRows(2),3:bigRows(3)};
var V={title:'6 ATAJOS PARA MOVERTE<br><span>EN TABLAS GIGANTES</span>',dur:36,music:'pop',
draw(t,S){
  const items=['Ctrl + ↓  última fila','Ctrl + Inicio  arriba','Ctrl + Fin  última celda','Ctrl + Av Pág  otra hoja','Ctrl + I  ir a una celda','Ctrl + Retroceso  volver'];
  const marks=[2.5,7,11.5,16,21,27];
  let i=0; for(let k=0;k<6;k++) if(t>=marks[k]) i=k+1;
  S.counter= i? {i,n:6,label:items[i-1],s:pop((t-marks[i-1])/0.3)} : {i:0,n:6,label:'Guárdalo 📌'};
  S.fname='Ventas_2026.xlsx';
  let sheet=1; if(t>=18) sheet=2; if(t>=19.2) sheet=3; if(t>=21) sheet=1;
  S.tabs={items:['Enero','Febrero','Marzo'],on:sheet-1};
  const rows=SHEETS[sheet].map(r=>({n:r.n,c:r.c,st:[]}));
  const g={cols:colsOf([70,90,90,100,62]),rows}; S.grid=g;
  const end=(1999-9)*30;
  let scroll=0,sel=[1,0];
  if(t<2.5){sel=[1,0];}
  else if(t<7){ if(t>=4.2){scroll=lerp(0,end,(t-4.2)/0.35); sel=[t>=4.5?1999:1,0];} S.keys={k:['Ctrl','↓'],dn:t>=4.1&&t<4.6}; }
  else if(t<11.5){ scroll= t<8.6? end : lerp(end,0,(t-8.6)/0.35); sel=t>=8.9?[0,0]:[1999,0]; S.keys={k:['Ctrl','Inicio'],dn:t>=8.5&&t<9}; }
  else if(t<16){ scroll= t<13.2?0:lerp(0,end,(t-13.2)/0.35); sel=t>=13.5?[1999,4]:[0,0]; S.keys={k:['Ctrl','Fin'],dn:t>=13.1&&t<13.6}; }
  else if(t<21){ scroll=0; sel=[0,0]; S.keys={k:['Ctrl','Av Pág'],dn:(t>=17.8&&t<18.2)||(t>=19&&t<19.4)}; }
  else if(t<27){
    const ref=typeText('D1500',t,22.6,23.6);
    if(t>=22&&t<24.4) S.pops=[dialog(110,90,270,'Ir a',field('Referencia:',ref,t<23.8)+'<div style="text-align:right">'+btn('Aceptar',t>=24.1)+'</div>')];
    scroll= t<24.4?0:lerp(0,(1499-6)*30,(t-24.4)/0.35); sel=t>=24.6?[1499,3]:[0,0];
    S.keys={k:['Ctrl','I'],dn:t>=21.7&&t<22.1};
  } else {
    // te alejas con la ruedita y vuelves
    const away=(1499-6)*30+lerp(0,9000,(t-27.5)/1.5);
    scroll= t<27.5?(1499-6)*30 : t<30.2? away : lerp(away,(1499-6)*30,(t-30.2)/0.35);
    sel=[1499,3]; S.keys= t>=29.6?{k:['Ctrl','Retroceso'],dn:t>=30.1&&t<30.5}:null;
    if(t>=27.5&&t<29.5) S.cursor=[300,500+10*Math.sin(t*12)];
  }
  g.scroll=scroll;
  const rr=g.rows[sel[0]]; rr.st[sel[1]]=SELG+';background:#eaf6ee;font-weight:700';
  S.nm='ABCDE'[sel[1]]+(sel[0]+1);
  S.fx=rr.c[sel[1]].replace(/<\/?b>/g,'');
  S.stick= (t>4.5&&t<6.5)||(t>24.7&&t<26.5)||(t>30.5&&t<32)?'happy':(t>27.5&&t<30.1?'think':'neutral');
  S.sub=subAt(t,[
    [0,2.5,"6 atajos para moverte<br>en <span class='hl'>tablas gigantes</span>."],
    [2.5,7,"<span class='hl'>Ctrl + flecha abajo</span>:<br>a la última fila al instante."],
    [7,11.5,"<span class='hl'>Ctrl + Inicio</span>:<br>vuelves al principio."],
    [11.5,16,"<span class='hl'>Ctrl + Fin</span>: a la última<br>celda con datos."],
    [16,21,"<span class='hl'>Ctrl + Av Pág</span>:<br>pasas a la siguiente hoja."],
    [21,27,"<span class='hl'>Ctrl + I</span>: escribes la celda<br>y llegas directo."],
    [27,32,"¿Te perdiste? <span class='hl'>Ctrl + Retroceso</span><br>y vuelves a tu celda."]]);
  if(t>=32) S.card={p:(t-32)/0.5};
}};
