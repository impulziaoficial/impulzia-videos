// Día 7 — Lista: 5 trucos para limpiar una tabla desordenada
var V={title:'5 TRUCOS PARA LIMPIAR<br><span>UNA TABLA EN SEGUNDOS</span>',dur:32,music:'pop',
draw(t,S){
  const items=['Ctrl + L  reemplazar todo','F5 › Especial › En blanco','Quitar duplicados','Texto en columnas','Borrar formatos'];
  const marks=[2.5,8,13.5,18.5,24];
  let i=0; for(let k=0;k<5;k++) if(t>=marks[k]) i=k+1;
  S.counter= i? {i,n:5,label:items[i-1],s:pop((t-marks[i-1])/0.3)} : {i:0,n:5,label:'Guárdalo 📌'};
  S.fname='Base_clientes.xlsx'; S.stick='neutral';
  if(t<8){ // 1 reemplazar
    const data=[['Cliente','Ciudad','Compras'],['Ana Castro','Bta','$320.000'],['Luis Herrera','Cali','$150.000'],['Sara Medina','Bta','$890.000'],['Jorge Peña','Bta','$410.000'],['Lina Vargas','Pasto','$270.000'],['Iván Duarte','Bta','$630.000'],['Carla Mejía','Cali','$90.000']];
    const g={cols:colsOf([130,120,120]),rows:tbl(data)}; S.grid=g;
    const done=t>=6.2;
    g.rows.forEach((r,k)=>{ if(k&&data[k][1]==='Bta'){ if(done){r.c[1]='<b style="color:#1E8E4F">Bogotá</b>';} else r.st[1]='background:#fff4c2';}});
    if(t>=3&&t<6.2){ S.pops=[dialog(150,110,300,'Buscar y reemplazar',field('Buscar:',typeText('Bta',t,3.6,4.1),t<4.1)+field('Reemplazar con:',typeText('Bogotá',t,4.3,5.1),t>=4.1)+'<div style="text-align:right">'+btn('Reemplazar todos',t>=5.9)+'</div>')]; }
    if(t>=2.7&&t<3.4) S.keys={k:['Ctrl','L'],dn:t>=3&&t<3.3};
    S.cursor=path(t,[[2.5,300,600],[5.6,WIN.x+390,WIN.y+290]]); S.clicks=[5.9];
    if(done){S.stick='happy'; S.extra=`<div style="position:absolute;left:150px;top:${WIN.y+260}px;font:800 18px Inter;background:#1E8E4F;color:#fff;border-radius:10px;padding:6px 12px;opacity:${clamp((7.6-t)*3)}">✓ 4 reemplazos</div>`;}
  } else if(t<13.5){ // 2 celdas en blanco
    const base=[['Cliente','Ciudad','Compras'],['Ana Castro','Bogotá','$320.000'],['','',''],['Luis Herrera','Cali','$150.000'],['','',''],['','',''],['Sara Medina','Bogotá','$890.000'],['','',''],['Jorge Peña','Bogotá','$410.000'],['Lina Vargas','Pasto','$270.000']];
    const data= t>=12 ? base.filter((r,k)=>k===0||r[0]) : base;
    const g={cols:colsOf([130,120,120]),rows:tbl(data)}; S.grid=g;
    if(t>=8.4&&t<8.8) S.keys={k:['F5'],dn:t>=8.5};
    if(t>=8.8&&t<10.6) S.pops=[dialog(140,90,240,'Ir a Especial',['Comentarios','Constantes','Fórmulas','<b style="color:#14683a">◉ Celdas en blanco</b>','Región actual'].map(x=>x.startsWith('<b')?x:'○ '+x).join('<br>')+'<div style="text-align:right">'+btn('Aceptar',t>=10.3)+'</div>')];
    if(t>=10.6&&t<12) base.forEach((r,k)=>{ if(k&&!r[0]) g.rows[k].st=[0,1,2].map(()=>'background:#cfe9d8'); });
    if(t>=11.2&&t<12) S.pops=[popup(170,140,['Eliminar...','Filas completas ✓'],1)];
    S.cursor=path(t,[[8,300,600],[10,WIN.x+330,WIN.y+290],[11,WIN.x+250,WIN.y+250]]); S.clicks=[10.3,11.6];
    if(t>=12) S.stick='happy';
  } else if(t<18.5){ // 3 duplicados
    const base=[['Cliente','Ciudad','Compras'],['Ana Castro','Bogotá','$320.000'],['Luis Herrera','Cali','$150.000'],['Ana Castro','Bogotá','$320.000'],['Sara Medina','Bogotá','$890.000'],['Luis Herrera','Cali','$150.000'],['Jorge Peña','Bogotá','$410.000'],['Ana Castro','Bogotá','$320.000']];
    const dup=[3,5,7]; const data= t>=16.8? base.filter((r,k)=>!dup.includes(k)) : base;
    const g={cols:colsOf([130,120,120]),rows:tbl(data)}; S.grid=g;
    if(t<16.8) dup.forEach(k=>g.rows[k].st=[0,1,2].map(()=>RED));
    S.ribbon={items:['Inicio','Insertar','Datos','Revisar'],on:t>=14.6?2:-1};
    if(t>=14.8&&t<16.8) S.pops=[popup(170,30,['Ordenar','Filtro','Quitar duplicados','Texto en columnas'],t>=15.6?2:-1)];
    S.cursor=path(t,[[13.5,300,600],[14.5,WIN.x+40+2*52+20,WIN.y+43],[15.6,WIN.x+240,WIN.y+130]]); S.clicks=[14.5,16.3];
    if(t>=16.8){S.stick='happy'; S.extra=`<div style="position:absolute;left:130px;top:${WIN.y+250}px;font:800 18px Inter;background:#1E8E4F;color:#fff;border-radius:10px;padding:6px 12px">✓ 3 duplicados eliminados</div>`;}
  } else if(t<24){ // 4 texto en columnas
    const ppl=['Ana Castro','Luis Herrera','Sara Medina','Jorge Peña','Lina Vargas','Iván Duarte','Carla Mejía'];
    const split=t>=22;
    const data=[[split?'Nombre':'Nombre completo',split?'Apellido':''],...ppl.map(p=>split?p.split(' '):[p,''])];
    const g={cols:colsOf([140,140]),rows:tbl(data)}; S.grid=g;
    if(split) g.rows.forEach((r,k)=>{if(k&&t<22+k*0.1) r.c[1]='';});
    S.ribbon={items:['Inicio','Insertar','Datos','Revisar'],on:t>=19.4?2:-1};
    if(t>=19.6&&t<20.6) S.pops=[popup(170,30,['Ordenar','Filtro','Quitar duplicados','Texto en columnas'],t>=20.1?3:-1)];
    if(t>=20.6&&t<22) S.pops=[dialog(130,90,270,'Texto en columnas','Separar por:<br><b style="color:#14683a">☑ Espacio</b><br>☐ Coma<br>☐ Punto y coma<div style="text-align:right">'+btn('Finalizar',t>=21.7)+'</div>')];
    S.cursor=path(t,[[18.5,300,600],[19.3,WIN.x+40+2*52+20,WIN.y+43],[20.1,WIN.x+240,WIN.y+150],[21.5,WIN.x+370,WIN.y+260]]); S.clicks=[19.3,20.3,21.7];
    if(split) S.stick='happy';
  } else if(t<28.5){ // 5 borrar formatos
    const data=[['Cliente','Ciudad','Compras'],['Ana Castro','Bogotá','$320.000'],['Luis Herrera','Cali','$150.000'],['Sara Medina','Bogotá','$890.000'],['Jorge Peña','Bogotá','$410.000'],['Lina Vargas','Pasto','$270.000']];
    const g={cols:colsOf([130,120,120]),rows:tbl(data)}; S.grid=g;
    const messy=['background:#ff0;font-family:Comic Sans MS,cursive;color:#c0c','background:#0ff;font-style:italic;font-size:15px','color:#f00;font-weight:900;text-decoration:underline','background:#f6c;color:#03c','background:#fc6;font-family:serif;font-size:14px'];
    const clean=t>=26.8;
    if(!clean) g.rows.forEach((r,k)=>r.st=[0,1,2].map(j=>messy[(k+j)%5]));
    S.ribbon={items:['Inicio','Insertar','Datos','Revisar'],on:0};
    if(t>=25.2&&t<26.8) S.pops=[popup(300,30,['Borrar todo','Borrar formatos','Borrar contenido','Borrar comentarios'],t>=25.9?1:-1,'🧽 Borrar')];
    S.cursor=path(t,[[24,300,600],[25,WIN.x+360,WIN.y+43],[25.9,WIN.x+380,WIN.y+125]]); S.clicks=[25,26.4];
    if(clean) S.stick='happy'; else if(t<25) S.stick='shock';
  } else {S.grid={cols:colsOf([130,120,120]),rows:tbl([['Cliente','Ciudad','Compras']])};}
  S.sub=subAt(t,[
    [0,2.5,"5 trucos para limpiar<br>una tabla <span class='bad'>desordenada</span>."],
    [2.5,8,"<span class='hl'>Ctrl + L</span>: cambias Bta<br>por Bogotá en toda la hoja."],
    [8,13.5,"<span class='hl'>F5, Especial, En blanco</span>:<br>borras las filas vacías."],
    [13.5,18.5,"<span class='hl'>Quitar duplicados</span>:<br>adiós a los repetidos."],
    [18.5,24,"<span class='hl'>Texto en columnas</span>:<br>nombre y apellido en un clic."],
    [24,28.5,"<span class='hl'>Borrar formatos</span>:<br>chao colores raros."]]);
  if(t>=28.5) S.card={p:(t-28.5)/0.5};
}};
