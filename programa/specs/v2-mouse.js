// Día 2 — Lista: 5 trucos con el mouse que nadie usa
var V={title:'5 TRUCOS CON EL MOUSE<br><span>QUE NADIE USA</span>',dur:32,music:'pop',
draw(t,S){
  const items=['Doble clic en la esquinita','Doble clic en el borde','Shift + arrastrar columna','Ctrl + ruedita = zoom','Clic derecho + arrastrar'];
  const marks=[2.5,8,13,18.5,23];
  let i=0; for(let k=0;k<5;k++) if(t>=marks[k]) i=k+1;
  S.counter= i? {i,n:5,label:items[i-1],s:pop((t-marks[i-1])/0.3)} : {i:0,n:5,label:'¿Cuál no sabías? 👇'};
  S.stick='neutral';
  if(t<8){ // 1: fill handle double click
    const data=[['Producto','Precio','Cant.','Total'],['Mouse','$45.000','3',''],['Teclado','$80.000','2',''],['Monitor','$650.000','1',''],['Audífonos','$120.000','4',''],['Cable HDMI','$25.000','6',''],['Webcam','$180.000','2',''],['Silla','$420.000','1',''],['Base laptop','$60.000','5','']];
    const tot=['$135.000','$160.000','$650.000','$480.000','$150.000','$360.000','$420.000','$300.000'];
    const g={cols:colsOf([110,100,70,150]),rows:tbl(data)}; S.grid=g; S.fname='Pedidos.xlsx';
    g.rows[1].c[3]=tot[0]; S.nm='D2'; S.fx='=B2*C2';
    const filled= t<4.9?0:Math.min(8,Math.floor((t-4.9)/0.1)+1);
    for(let r=2;r<=8;r++) if(r<filled+1) g.rows[r].c[3]=`<b style="color:#1E8E4F">${tot[r-1]}</b>`;
    g.rows[1].st[3]=SELG+';font-weight:700';
    const h=cellXY(g,1,3); const hx=h[0]+75-4, hy=h[1]+15-4;
    S.extra=`<div style="position:absolute;left:${hx-4}px;top:${hy-4}px;width:9px;height:9px;background:#1E8E4F;border:2px solid #fff;transform:scale(${t>3.8&&t<4.9?1.6:1})"></div>`;
    S.cursor=path(t,[[0,300,560],[3.8,hx-2,hy-2]]); S.clicks=[4.5,4.7];
    if(t>4.9) S.stick='happy';
  } else if(t<13){ // 2: autofit column
    const names=['Nombre completo','Andrés Felipe Ruiz','Camila Ortiz Gómez','Diego Alejandro Mora','Juliana Ríos Pardo','Mateo Silva Herrera','Paula Andrea Vega'];
    const w = t<9.9?62:lerp(62,170,(t-9.9)/0.35);
    const g={cols:colsOf([w,90,90,90]),rows:tbl(names.map((n,k)=>[n,k?'Bogotá':'Ciudad',k?'$'+(k*730+410)+'.000':'Ventas',k?'Sí':'Activo']))}; S.grid=g; S.fname='Clientes.xlsx';
    const bx=WIN.x+40+w, by=WIN.y+30+34+15;
    S.extra=`<div style="position:absolute;left:${bx-1}px;top:${by-15}px;width:3px;height:${t>9?30:0}px;background:#1E8E4F"></div>`;
    S.cursor=path(t,[[8,300,560],[9.2,bx-6,by-4]]); S.clicks=[9.6,9.8]; if(t>10.3) S.stick='happy';
  } else if(t<18.5){ // 3: move column with shift
    const base=[['Nombre','Ciudad','Ventas','Meta'],['Andrés','Cali','$4,1 M','$4 M'],['Camila','Bogotá','$3,8 M','$4 M'],['Diego','Medellín','$5,2 M','$5 M'],['Juliana','Pasto','$2,9 M','$3 M'],['Mateo','Cali','$4,6 M','$4 M'],['Paula','Bogotá','$6,0 M','$5 M']];
    const swapped = t>=16.6;
    const data= swapped? base.map(r=>[r[0],r[2],r[1],r[3]]) : base;
    const g={cols:colsOf([100,100,100,100]),rows:tbl(data)}; S.grid=g; S.fname='Ventas.xlsx';
    const selCol= swapped?1:2;
    if(t>=13.8) g.rows.forEach(r=>r.st[selCol]='background:#e3f3e8');
    const c0=cellXY(g,0,2), dest=[WIN.x+40+100+2, c0[1]];
    S.cursor=path(t,[[13,320,600],[14.2,c0[0]+46,c0[1]+40],[14.8,c0[0]+46,c0[1]+40],[16.4,dest[0]+4,c0[1]+40]]);
    if(t>=14.8&&t<16.6){ const x=S.cursor[0]-4; S.extra=`<div style="position:absolute;left:${Math.min(x,c0[0]+46)}px;top:${WIN.y+64}px;width:3px;height:240px;background:#1E8E4F;box-shadow:0 0 0 2px rgba(30,142,79,.25)"></div>`;}
    if(t>=14.3&&t<16.8) S.keys={k:['Shift'],dn:t>=14.6};
    if(t>16.6) S.stick='happy';
  } else if(t<23){ // 4: zoom
    const data=[['Mes','Ingresos','Gastos','Utilidad'],['Enero','$12 M','$8 M','$4 M'],['Febrero','$14 M','$9 M','$5 M'],['Marzo','$11 M','$7 M','$4 M'],['Abril','$16 M','$10 M','$6 M'],['Mayo','$18 M','$11 M','$7 M'],['Junio','$17 M','$10 M','$7 M'],['Julio','$19 M','$12 M','$7 M'],['Agosto','$20 M','$12 M','$8 M'],['Sept.','$21 M','$13 M','$8 M'],['Oct.','$22 M','$13 M','$9 M'],['Nov.','$24 M','$14 M','$10 M'],['Dic.','$27 M','$15 M','$12 M']];
    const z= t<19.6?1: t<20.8? lerp(1,1.7,(t-19.6)/0.8) : t<21.8? lerp(1.7,0.62,(t-20.8)/0.8) : lerp(0.62,1,(t-21.8)/0.6);
    S.grid={cols:colsOf([100,100,100,100]),rows:tbl(data),zoom:z}; S.fname='Resultados.xlsx';
    S.cursor=[300+3*Math.sin(t*10),480]; if(t>=19.2) S.keys={k:['Ctrl','🖱️ ruedita'],dn:t>=19.5&&t<22.2};
    S.extra=`<div style="position:absolute;right:30px;top:${WIN.y+8}px;background:#fff;border-radius:6px;padding:0 8px;font:700 13px Inter;color:#1E8E4F">${Math.round(z*100)}%</div>`;
  } else { // 5: right drag weekdays
    const wd=['lun 1/12','mar 2/12','mié 3/12','jue 4/12','vie 5/12','lun 8/12','mar 9/12','mié 10/12','jue 11/12'];
    const data=[['Fecha','Tarea','Responsable'],['lun 1/12','Informe','Ana'],...Array.from({length:8},()=>['','',''])];
    const g={cols:colsOf([110,140,140]),rows:tbl(data)}; S.grid=g; S.fname='Agenda.xlsx';
    const a2=cellXY(g,1,0), a10=cellXY(g,9,0);
    const hx=a2[0]+55-4, hy=a2[1]+15-4;
    S.cursor=path(t,[[23,320,600],[23.8,hx,hy],[24.2,hx,hy],[25.4,hx,a10[1]+11]]);
    if(t>=24.2&&t<25.9){const y2=Math.max(hy+4,S.cursor[1]+4); S.extra=`<div style="position:absolute;left:${WIN.x+40}px;top:${a2[1]-15}px;width:110px;height:${y2-a2[1]+15}px;border:2.5px dashed #1E8E4F"></div>`;}
    if(t>=24.2&&t<25.9) S.keys={k:['Clic derecho'],dn:true};
    if(t>=25.5&&t<26.6){const on=t<25.9?-1:3; S.pops=[popup(170,a10[1]-WIN.y-150,['Copiar celdas','Rellenar serie','Rellenar días','Rellenar días de la semana','Rellenar meses'],on)]; S.clicks=[25.95]; S.cursor=[WIN.x+230,a10[1]-60];}
    if(t>=26.6){ for(let r=1;r<=9;r++){ if(t>=26.6+(r-1)*0.08){g.rows[r].c[0]=`<b style="color:#1E8E4F">${wd[r-1]}</b>`;} } S.stick='happy'; S.cursor=[WIN.x+230,a10[1]-60];}
    g.rows[1].st[0]=SELG;
  }
  S.sub=subAt(t,[
    [0,2.5,"5 trucos con el mouse.<br><span class='hl'>¿Cuál no sabías?</span>"],
    [2.5,8,"Doble clic en la esquinita<br>y la fórmula <span class='hl'>baja sola</span>."],
    [8,13,"Doble clic en el borde<br>y la columna <span class='hl'>se ajusta</span>."],
    [13,18.5,"<span class='hl'>Shift</span> y arrastras:<br>mueves sin borrar nada."],
    [18.5,23,"<span class='hl'>Ctrl + ruedita</span><br>para hacer zoom."],
    [23,28.5,"Clic derecho, arrastras...<br><span class='hl'>solo días hábiles</span>."]]);
  if(t>=28.5) S.card={p:(t-28.5)/0.5};
}};
