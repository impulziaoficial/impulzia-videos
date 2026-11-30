// Día 1 — Duelo: buscar un dato en 2.000 filas (BUSCARX)
const NAMES=["Andrés Ruiz","Camila Ortiz","Diego Mora","Juliana Ríos","Mateo Silva","Paula Vega","Sergio León","Valentina Cruz","Felipe Rojas","Natalia Díaz","Óscar Pardo","Daniela Gil","Tomás Ríos","Sara Medina","Luis Herrera","Ana Castro","Jorge Peña","Lina Vargas","Iván Duarte","Carla Mejía","Pablo Ortega","Manuela Ruiz","Esteban Soto","Gabriela Leal"];
const CARGOS=["Analista","Auxiliar","Coordinad.","Asesora","Analista","Jefe","Auxiliar","Asesora","Contador","Técnico"];
const money=i=>"$"+num(1800000+((i*7919)%34)*100000);
const ROWS=[];
for(let i=1;i<=1400;i++){
  let a=NAMES[i%NAMES.length],b=CARGOS[i%CARGOS.length],c=money(i);
  if(i===1){a='<b>Nombre</b>';b='<b>Cargo</b>';c='<b>Sueldo</b>';}
  if(i===7){a='Paula Vega';b='Jefe';c='$5.200.000';}
  if(i===1284){a='Laura Gómez';b='Contadora';c='$3.450.000';}
  ROWS.push({n:num(i),c:[a,b,c,i===1?'<b>Buscar</b>':'',i===1?'<b>Sueldo</b>':'']});
}
const FULL="=BUSCARX(D2;A:A;C:C)";
const color=s=>s.replace('D2','<span class="r1">D2</span>').replace('A:A','<span class="r2">A:A</span>').replace('C:C','<span class="r3">C:C</span>');
var V={title:'BUSCAR UN DATO<br><span>EN 2.000 FILAS</span>',dur:30,music:'suspense',
draw(t,S){
  S.fname='Nómina.xlsx';
  const red = t<2.2?0:t<12?lerp(0,300,(t-2.2)/9.8):300;
  const green = t<14.6?0:t<21.1?lerp(0,3,(t-14.6)/6.5):3;
  S.timers={r:red,g:green,rRun:t>2.2&&t<12,gRun:t>14.6&&t<21.1,rDim:t>=12,gWin:t>=21.1&&t<22};
  const cols=[{w:92,h:'A'},{w:78,h:'B'},{w:84,h:'C'},{w:96,h:'D'},{w:102,h:'E'}];
  const rows=ROWS.map(r=>({n:r.n,c:r.c.slice(),st:[]}));
  const g={cols,rows,scroll:0}; S.grid=g;
  const lauraIdx=1283;
  if(t>=2.2&&t<12){
    g.scroll=ease((t-2.2)/5.6)*(lauraIdx-6)*30;
    const k=(t-2.2); S.cursor=[300+6*Math.sin(k*9),520+16*Math.sin(k*12)];
    S.stick='sweat'; S.nm='A'+num(Math.floor(g.scroll/30)+1);
    if(t>=7.9){rows[lauraIdx].rowStyle='background:#fff4c2';}
    if(t>=9.5){ // copia la fila equivocada
      S.cursor=path(t,[[9.5,300,520],[10.3,...cellXY(g,lauraIdx+1,2)]]);
      if(t>=10.3){rows[lauraIdx+1].st[2]='background:#ffd9d9;outline:2.5px solid #D64545;outline-offset:-2px';
        S.extra=`<div style="position:absolute;left:${cellXY(g,lauraIdx+1,2)[0]+30}px;top:${cellXY(g,lauraIdx+1,2)[1]-26}px;font-size:44px;color:#D64545;font-weight:800;transform:scale(${pop((t-10.3)/0.3)})">✗</div>`;
        S.stick='shock';}
      S.clicks=[10.3];
    }
  } else if(t<2.2){ S.cursor=path(t,[[0,420,780],[2.2,300,520]]); S.stick='neutral'; }
  if(t>=12){
    const name = t>=23.4? typeText('Paula Vega',t,23.4,24.0) : (t>=13.6?typeText('Laura Gómez',t,13.6,14.3):'');
    const d2=cellXY(g,1,3), e2=cellXY(g,1,4);
    S.cursor=path(t,[[12,300,560],[13.4,d2[0]-6,d2[1]-4],[14.3,d2[0]-6,d2[1]-4],[14.5,e2[0]-10,e2[1]-4],[23,e2[0]-10,e2[1]-4],[23.2,d2[0]-6,d2[1]-4]]);
    S.clicks=[13.4,14.5,23.2];
    rows[1].c[3]=name;
    if(t>=13.4) rows[1].st[3]='background:rgba(43,111,214,.12);outline:2.5px solid #2b6fd6;outline-offset:-2px;font-weight:700';
    const typed = t>=14.6? typeText(FULL,t,14.6,20.3):'';
    const done = t>=21.05;
    if(t>=14.5){S.nm='E2'; rows[1].st[4]='outline:2.5px solid #1E8E4F;outline-offset:-2px';
      if(!done){rows[1].c[4]=typed; S.fx=color(typed); S.caret=true;}
      else {S.fx=color(FULL); const v=t>=24.2?'$5.200.000':'$3.450.000';
        rows[1].c[4]=`<b style="color:#1E8E4F">${v}</b>`; rows[1].st[4]+=';background:#eaf6ee';}
    } else if(t>=13.4){S.nm='D2'; S.fx=name;}
    if(typed.includes('A:A')&&!done) rows.forEach(r=>r.st[0]=(r.st[0]||'')+';background:rgba(194,65,12,.09)');
    if(typed.includes('C:C')&&!done) rows.forEach(r=>r.st[2]=(r.st[2]||'')+';background:rgba(124,58,237,.12)');
    S.flash=(t>=21.05&&t<21.45)?(1-(t-21.05)/0.4)*0.6:0;
    if(t>=20.3&&t<22.5) S.keys={k:['Enter'],dn:t>=20.9&&t<21.2};
    S.stick= t>=21.05?'happy':(t>=14.5?'think':'neutral');
  }
  S.sub=subAt(t,[
    [0,2.2,"Él tarda <span class='bad'>5 minutos</span>.<br>Tú... <span class='hl'>3 segundos</span>."],
    [2.2,8,"Baja fila por fila buscando a <span class='hl'>Laura</span>..."],
    [8,12,"La encuentra... copia el sueldo<br>y se <span class='bad'>equivoca de fila</span>."],
    [12,14.5,"Tú haces <span class='hl'>esto</span>."],
    [14.5,21,"Escribes <span class='hl'>BUSCARX</span>: el nombre, la columna de nombres y la de sueldos."],
    [21,23.2,"Enter. <span class='hl'>Listo.</span>"],
    [23.2,25.5,"Cambias el nombre<br>y el sueldo <span class='hl'>cambia solo</span>."]]);
  if(t>=25.5) S.card={p:(t-25.5)/0.5};
}};
