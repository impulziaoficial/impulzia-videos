// Día 3 — Historia: mi jefe me pidió pasar esta hoja impresa a Excel (Datos > Desde imagen)
const P=[['Cédula','Nombre','Ciudad','Valor'],['1.020.334','Pedro Gómez','Cali','$350.000'],['52.441.902','Marta Rojas','Bogotá','$1.200.000'],['80.115.276','Jorge Díaz','Pasto','$780.000'],['1.032.887','Lucía Peña','Medellín','$95.000'],['79.556.120','Hernán Gil','Cali','$2.150.000'],['43.987.001','Rosa Mejía','Bogotá','$640.000'],['1.144.098','Andrés Cruz','Neiva','$1.010.000'],['66.721.330','Diana Soto','Cali','$470.000'],['1.098.765','Felipe Leal','Tunja','$860.000'],['39.551.204','Elena Vargas','Bogotá','$300.000']];
function paper(x,y,rot,sc){
  return `<div style="position:absolute;left:${x}px;top:${y}px;width:330px;height:400px;background:#fffdf7;box-shadow:0 14px 30px rgba(0,0,0,.25);transform:rotate(${rot}deg) scale(${sc});transform-origin:50% 50%;padding:18px 16px;font:500 12px 'Courier New',monospace;color:#333;line-height:2">
  <div style="font:700 14px Inter;margin-bottom:6px">REPORTE DE PAGOS — NOV.</div>
  ${P.map(r=>`<div style="display:flex;border-bottom:1px solid #ddd"><span style="width:86px">${r[0]}</span><span style="width:96px">${r[1]}</span><span style="width:64px">${r[2]}</span><span>${r[3]}</span></div>`).join('')}
  <div style="color:#999">... 190 filas más</div></div>`;
}
var V={title:'MI JEFE ME PIDIÓ PASAR<br><span>ESTA HOJA A EXCEL</span>',dur:30,music:'lofi',
draw(t,S){
  S.fname='Pagos.xlsx';
  S.tag={text:t<9?'😒 ¿200 FILAS A MANO?':'🤯 EXCEL LEE FOTOS',color:t<9?'#D64545':'#1E8E4F',s:pop((t-(t<9?0.3:9))/0.3)};
  const g={cols:colsOf([90,100,80,110]),rows:tbl([P[0],...Array.from({length:12},()=>['','','',''])])}; S.grid=g;
  if(t<2.5){ // hoja cae
    const p=ease(t/0.8); S.extra=paper(105,lerp(-420,300,p),lerp(-25,-6,p),1); S.stick='shock';
  } else if(t<6.5){ // copiando a mano, lento
    const chars=Math.floor((t-2.5)*9); let left=chars;
    for(let r=1;r<=3&&left>0;r++) for(let c=0;c<4&&left>0;c++){const s=P[r][c]; g.rows[r].c[c]=s.slice(0,left); left-=s.length;}
    S.stick='sweat'; S.caret=true; S.nm='A'+(Math.min(3,Math.floor(chars/30))+2);
    S.extra=paper(300,560,-8,0.45)+`<div style="position:absolute;left:30px;top:720px;font:800 26px Inter;background:#fff;border:2px solid #222;border-radius:12px;padding:4px 12px;box-shadow:0 5px 0 #222">⏰ ${Math.floor(lerp(2,6,(t-2.5)/4))}:${String(Math.floor((t*13)%60)).padStart(2,'0')} p. m. · fila ${Math.min(3,1+Math.floor(chars/30))}/200</div>`;
    S.cursor=null;
  } else if(t<9){
    S.stick='think'; const p=ease((t-6.5)/0.8);
    S.extra=`<div style="position:absolute;left:${lerp(300,380,p)}px;top:${lerp(560,700,p)}px;transform:scale(${lerp(0.45,0.2,p)});transform-origin:0 0">${paper(0,0,-8,1)}</div><div style="position:absolute;left:330px;top:690px;font-size:${lerp(0,70,p)}px">📸</div>`;
    S.cursor=[300,560];
  } else if(t<16){ // Datos > Desde imagen > archivo
    S.ribbon={items:['Archivo','Inicio','Insertar','Datos','Revisar','Vista'],on:t>=10.4?3:-1};
    const dX=WIN.x+40+3*58, dY=WIN.y+30+13;
    S.cursor=path(t,[[9,300,560],[10.3,dX,dY],[11.4,dX,dY],[12.4,dX+30,dY+70],[13.4,dX+30,dY+70],[14.2,WIN.x+260,WIN.y+220]]);
    S.clicks=[10.3,12.4,14.6];
    if(t>=10.5&&t<13.4) S.pops=[popup(150,56,['Desde texto/CSV','Desde imagen 📷','Desde la web','Desde tabla'],t>=11.6?1:-1)];
    if(t>=12.5&&t<13.4) S.pops.push(popup(310,90,['Imagen desde archivo','Imagen desde portapapeles'],t>=12.6?0:-1));
    if(t>=13.4) S.pops=[`<div class="pop" style="left:120px;top:110px;width:260px"><div class="ttl">Seleccionar imagen</div><div style="display:flex;gap:10px;padding:12px;align-items:center"><span style="font-size:40px">🖼️</span><div><b>hoja_jefe.jpg</b><br><span style="color:#777">Fotos · 2,1 MB</span></div></div><div style="text-align:right;padding:0 12px 10px">${btn('Abrir',t>=14.6)}</div></div>`];
  } else if(t<21.5){ // panel y tabla aparece
    S.ribbon={items:['Archivo','Inicio','Insertar','Datos','Revisar','Vista'],on:3};
    const pv=`<div class="pop" style="left:250px;top:62px;width:228px;height:300px"><div class="ttl">Datos desde imagen</div><div style="padding:8px;font-size:10px;line-height:1.6">${P.slice(0,7).map(r=>`<div style="display:flex;gap:4px;border-bottom:1px solid #eee"><span style="width:58px">${r[0]}</span><span style="width:70px">${r[1]}</span><span>${r[3]}</span></div>`).join('')}<div style="color:#1E8E4F;font-weight:700;margin-top:4px">✓ 200 filas detectadas</div><div style="text-align:center">${btn('Insertar datos',t>=18.6&&t<18.9)}</div></div></div>`;
    if(t<19) S.pops=[pv];
    S.cursor=path(t,[[16,WIN.x+260,WIN.y+220],[18.2,WIN.x+364,WIN.y+330]]); S.clicks=[18.6];
    if(t>=19){ for(let r=1;r<P.length;r++) if(t>=19+r*0.12) g.rows[r].c=P[r].slice(); S.cursor=[WIN.x+364,WIN.y+330]; S.stick='happy';}
    else S.stick='think';
  } else {
    for(let r=1;r<P.length;r++) g.rows[r].c=P[r].slice();
    S.stick='coffee'; S.cursor=null;
    S.extra=`<div style="position:absolute;left:30px;top:722px;font:800 24px Inter;background:#1E8E4F;color:#fff;border-radius:12px;padding:6px 14px;box-shadow:0 5px 0 rgba(0,0,0,.2)">✓ 200 filas en 2 minutos</div>`;
  }
  if(t>=9&&t<25) S.extra=(S.extra||'')+`<div style="position:absolute;left:24px;top:708px;font:600 12px Inter;color:#7a6f5c">* Función de Excel 365</div>`;
  S.sub=subAt(t,[
    [0,2.5,"Mi jefe me dejó esto...<br>y lo quiere <span class='bad'>hoy</span>."],
    [2.5,6.5,"Son <span class='bad'>200 filas</span>. A mano,<br>toda la tarde."],
    [6.5,9,"Pero Excel...<br><span class='hl'>lee fotos</span>."],
    [9,16,"Foto a la hoja, <span class='hl'>Datos</span>,<br><span class='hl'>Desde imagen</span>, eliges la foto."],
    [16,21.5,"La convierte en tabla.<br>Revisas y le das <span class='hl'>Insertar</span>."],
    [21.5,25,"<span class='hl'>2 minutos.</span> Y el jefe cree<br>que me quedé toda la tarde."]]);
  if(t>=25) S.card={p:(t-25)/0.5};
}};
