// Día 6 — Duelo: facturas vencidas en rojo automático (formato condicional)
const F=[['Factura','Cliente','Vence','Valor'],['F-1021','Ferretería Sol','12/11/2026','$1.250.000'],['F-1022','Café Andino','05/12/2026','$480.000'],['F-1023','Textiles Ruiz','28/11/2026','$2.300.000'],['F-1024','Dist. Norte','30/11/2026','$760.000'],['F-1025','Panadería Luz','15/11/2026','$320.000'],['F-1026','Taller Mora','20/12/2026','$1.900.000'],['F-1027','Agro Pasto','29/11/2026','$640.000'],['F-1028','Óptica Vega','10/12/2026','$410.000'],['F-1029','Mercados Gil','02/11/2026','$3.100.000'],['F-1030','Librería Paz','18/12/2026','$275.000']];
const day=s=>{const [d,m]=s.split('/').map(Number);return m*100+d};
var V={title:'FACTURAS VENCIDAS<br><span>EN ROJO, SOLAS</span>',dur:31,music:'suspense',
draw(t,S){
  S.fname='Cartera.xlsx';
  const red=t<2?0:t<8?lerp(0,300,(t-2)/6):300, green=t<10.2?0:t<22.2?lerp(0,4,(t-10.2)/12):4;
  S.timers={r:red,g:green,rRun:t>2&&t<8,gRun:t>10.2&&t<22.2,rDim:t>=8,gWin:t>=22.2&&t<23.2,rl:'ÉL · PINTA A MANO',gl:'TÚ · CON UNA REGLA'};
  const g={cols:colsOf([68,120,92,110]),rows:tbl(F)}; S.grid=g;
  const today = t>=24.4? 1201 : 1130;
  const overdue=r=>day(F[r][2])<today;
  S.extra=`<div style="position:absolute;right:36px;top:${WIN.y+5}px;z-index:9;font:800 12px Inter;background:${t>=24.4?'#fff':'#14683a'};color:${t>=24.4?'#14683a':'#fff'};border-radius:6px;padding:1px 8px;transform:scale(${t>=24.4&&t<24.9?1.2:1})">📅 Hoy: ${t>=24.4?'01/12/2026':'30/11/2026'}</div>`;
  if(t<8){
    S.ribbon={items:['Inicio','Insertar','Datos','Revisar'],on:0};
    const targets=[1,3,5,9]; const slot=Math.floor((t-2)/1.4);
    for(let k=0;k<targets.length;k++){ if(t>=2+k*1.4+1.0) g.rows[targets[k]].c.forEach((_,j)=>g.rows[targets[k]].st[j]='background:#f4a6a6'); }
    if(t>=2){const k=Math.min(3,slot), r=targets[k]; const c=cellXY(g,r,2); const bucket=[WIN.x+150,WIN.y+43];
      const lt=(t-2)-k*1.4; S.cursor= lt<0.4? path(lt,[[0,c[0],c[1]],[0.4,bucket[0],bucket[1]]]) : lt<0.8? bucket : path(lt,[[0.8,bucket[0],bucket[1]],[1.0,c[0],c[1]]]);
      if(lt>=0.4&&lt<0.9) S.pops=[`<div class="pop" style="left:110px;top:28px;padding:6px;display:flex;gap:4px">🪣 ${['#f4a6a6','#ffe08a','#a6d8f4','#b6e3b6'].map((c,i)=>`<span style="width:18px;height:18px;background:${c};display:inline-block;outline:${i===0?'2px solid #111':'none'}"></span>`).join('')}</div>`];
      S.clicks=[2+k*1.4+0.4,2+k*1.4+0.7,2+k*1.4+1.0];}
    else S.cursor=[320,600];
    S.stick=t>=2?'sweat':'neutral';
  } else if(t<10.2){ S.stick='neutral'; S.cursor=[320,600]; }
  else {
    S.ribbon={items:['Inicio','Insertar','Datos','Revisar'],on:t>=11.6?0:-1};
    const c1=cellXY(g,1,2), c10=cellXY(g,10,2);
    const selN = t<10.4?0:Math.min(10,Math.floor(lerp(0,10,(t-10.4)/1.0)));
    for(let r=1;r<=selN;r++) g.rows[r].st[2]='background:#e3f3e8';
    if(selN&&t<16.4) S.extra+=`<div style="position:absolute;left:${c1[0]-46}px;top:${c1[1]-15}px;width:92px;height:${selN*30}px;border:2.5px solid #1E8E4F"></div>`;
    const fcX=WIN.x+300, fcY=WIN.y+43;
    S.cursor=path(t,[[10.2,c1[0],c1[1]],[10.4,c1[0],c1[1]],[11.4,c10[0],c10[1]],[12.2,WIN.x+60,WIN.y+43],[12.8,fcX,fcY],[13.8,fcX,fcY+60],[15.2,fcX-60,fcY+60],[16,fcX-60,fcY+60]]);
    S.clicks=[12.2,12.8,13.8,15.6];
    if(t>=12.8&&t<17.8){ S.pops=[popup(250,28,['Formato condicional ▾'],0)];
      if(t>=13)S.pops.push(popup(220,62,['Reglas para resaltar celdas ▸','Reglas superiores','Barras de datos','Escalas de color'],t>=13.6?0:-1));
      if(t>=14.2)S.pops.push(popup(40,90,['Es mayor que...','Es menor que...','Entre...','Es igual a...'],t>=15.2?1:-1));}
    if(t>=16.4&&t<22.2){ const f=typeText('=HOY()',t,18,19.6);
      S.pops=[dialog(70,90,350,'Es menor que',field('Aplicar formato a las celdas que son MENORES QUE:',f,t<19.8)+'<div style="margin-top:6px">con <span style="background:#f4a6a6;padding:2px 8px;border-radius:4px;font-weight:700">Relleno rojo claro ▾</span></div><div style="text-align:right">'+btn('Aceptar',t>=21.6)+'</div>')];
      S.cursor=path(t,[[16.4,WIN.x+200,WIN.y+200],[20.2,WIN.x+200,WIN.y+200],[21.4,WIN.x+390,WIN.y+258]]); S.clicks=[21.6];
      S.stick='think';}
    if(t>=22.2){ let k=0; for(let r=1;r<=10;r++){ if(overdue(r)){ if(t>=22.2+k*0.18) g.rows[r].st[2]='background:#f4a6a6;color:#8a1010;font-weight:700'; k++; } }
      S.stick='happy'; S.cursor=[WIN.x+390,WIN.y+330];
      S.flash=t<22.5?(1-(t-22.2)/0.3)*0.5:0;}
    S.nm='C2'; S.fx=F[1][2];
  }
  S.sub=subAt(t,[
    [0,2,"Él pinta las vencidas<br><span class='bad'>una por una</span>..."],
    [2,8,"Balde, rojo, la siguiente...<br>y <span class='bad'>mañana otra vez</span>."],
    [8,10.2,"Tú haces <span class='hl'>esto</span>."],
    [10.2,16.4,"Seleccionas las fechas,<br><span class='hl'>Formato condicional</span>..."],
    [16.4,22.2,"Es menor que <span class='hl'>=HOY()</span><br>y eliges rojo."],
    [22.2,24.4,"Todo lo vencido<br><span class='hl'>se pinta solo</span>."],
    [24.4,26.5,"Y mañana se actualiza<br><span class='hl'>sin tocar nada</span>."]]);
  if(t>=26.5) S.card={p:(t-26.5)/0.5};
}};
