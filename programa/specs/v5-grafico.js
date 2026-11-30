// Día 5 — Humor: principiante vs experto haciendo un gráfico (Alt + F1)
const DATA=[['Mes','Ventas'],['Enero','420'],['Febrero','510'],['Marzo','300'],['Abril','640'],['Mayo','580'],['Junio','720']];
function chart(x,y,w,h,vals,opts={}){
  const max=900; const bw=(w-40)/vals.length;
  const bars=vals.map((v,i)=>{const bh=(h-50)*v/max; return `<div style="position:absolute;left:${24+i*bw+bw*0.18}px;bottom:26px;width:${bw*0.64}px;height:${bh}px;background:${opts.colors?opts.colors[i%opts.colors.length]:'#1E8E4F'};border-radius:3px 3px 0 0"></div><div style="position:absolute;left:${24+i*bw}px;width:${bw}px;bottom:8px;text-align:center;font:600 9px Inter;color:#666">${DATA[i+1][0].slice(0,3)}</div>`}).join('');
  return `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:#fff;border:1.5px solid #bbb;border-radius:6px;box-shadow:0 8px 18px rgba(0,0,0,.15);transform:${opts.tf||'none'};z-index:3"><div style="font:700 12px Inter;text-align:center;padding-top:6px">${opts.title||'Ventas'}</div>${bars}</div>`;
}
function pie(x,y,s,tf){return `<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;border-radius:50%;background:conic-gradient(#e94 0 20%,#49e 0 45%,#c4c 0 60%,#4c9 0 80%,#ee4 0);transform:${tf};border:2px solid #fff;box-shadow:0 8px 18px rgba(0,0,0,.2);z-index:3"></div>`}
var V={title:'PRINCIPIANTE vs EXPERTO<br><span>HACIENDO UN GRÁFICO</span>',dur:29,music:'rock',
draw(t,S){
  const expert=t>=9;
  S.tag= expert? {text:'😎 EXPERTO',color:'#1E8E4F',s:pop((t-9)/0.3)} : {text:'😰 PRINCIPIANTE',color:'#D64545',s:pop((t-0.2)/0.3)};
  S.fname='Ventas.xlsx';
  const vals=DATA.slice(1).map(r=>+r[1]);
  const g={cols:colsOf([90,80]),rows:tbl(DATA.map(r=>[r[0],r[1]]))}; S.grid=g;
  if(!expert){
    S.stick= t<2?'neutral':'sweat';
    S.ribbon={items:['Inicio','Insertar','Diseño','Fórmulas','Datos'],on:t>=2.3?1:-1};
    if(t>=2.5&&t<4.2){const on=Math.floor((t-2.5)*5)%6; S.pops=[popup(80,56,['Columnas','Líneas','Circular','Barras','Área','Dispersión'],on,'Gráficos')];}
    const wob=Math.sin(t*7);
    if(t>=4.2&&t<5.6) S.pops=[pie(240,120,140,`rotate(${wob*20}deg)`)];
    if(t>=5.6&&t<7.4) S.pops=[chart(lerp(60,230,(t-5.6)/1.8),lerp(250,90,(t-5.6)/1.8),lerp(120,300,(t-5.6)/1.2),lerp(110,240,(t-5.6)/1.2),vals,{tf:`rotate(${-7+wob*4}deg)`,colors:['#e94','#49e','#c4c','#ee4']})];
    if(t>=7.4){ S.pops=[chart(200,110,250,220,vals,{tf:'rotate(-5deg)',colors:t%0.5<0.25?['#f0f','#0ff','#ff0']:['#e94','#49e'],title:'Gráfico 1 ¿?'})]; S.stick='shock';}
    S.cursor=[ (t<2.3? lerp(300,WIN.x+40+80,t/2.3): WIN.x+150+120*Math.sin(t*3.1)+40*Math.sin(t*11)), (t<2.3? lerp(600,WIN.y+43,t/2.3): WIN.y+200+90*Math.sin(t*2.3)+30*Math.cos(t*9))];
    S.clicks=[2.3,3.1,3.7,4.3,5.0,6.2,6.9,7.5,8.1,8.6];
  } else {
    S.stick='cool';
    const a1=cellXY(g,0,0), b7=cellXY(g,6,1);
    S.cursor=path(t,[[9,300,600],[10.6,a1[0]-30,a1[1]],[11.8,b7[0]+20,b7[1]+5]]);
    if(t>=10.6){ const upto=t<11.8?Math.floor(lerp(0,6,(t-10.6)/1.2)):6; for(let r=0;r<=upto;r++){g.rows[r].st[0]='background:#e3f3e8';g.rows[r].st[1]='background:#e3f3e8';}
      S.extra=`<div style="position:absolute;left:${WIN.x+40}px;top:${a1[1]-15}px;width:170px;height:${(upto+1)*30}px;border:2.5px solid #1E8E4F;z-index:7"></div>`;}
    if(t>=13.2&&t<15.5) S.keys={k:['Alt','F1'],dn:t>=14.4&&t<14.8};
    let tabs=null;
    if(t>=14.6&&t<17.5){ const p=pop((t-14.6)/0.4); S.pops=[chart(205,60,270,230,vals,{tf:`scale(${p})`})]; S.stick='happy';}
    if(t>=17.5&&t<20.4){ tabs={items:['Ventas','Gráfico1'],on:t>=18.6?1:0}; if(t>=17.8&&t<19) S.keys={k:['F11'],dn:t>=18.3&&t<18.7};
      S.pops=[t>=18.6?chart(8,6,476,330,vals,{tf:`scale(${pop((t-18.6)/0.4)})`}):chart(205,60,270,230,vals)];}
    if(t>=20.4){ tabs={items:['Ventas','Gráfico1'],on:0};
      const v4 = t>=22.4?900:640; const vv=vals.slice(); vv[3]= t<22.4?640:lerp(640,900,(t-22.4)/0.5);
      g.rows[4].c[1]= t>=21.6? (t>=22.4?'<b style="color:#1E8E4F">900</b>':typeText('900',t,21.6,22.2)) : '640';
      g.rows[4].st[1]=SELG; S.nm='B5'; S.fx=t>=21.6?typeText('900',t,21.6,22.2):'640';
      const c=cellXY(g,4,1); S.cursor=path(t,[[20.4,b7[0]+20,b7[1]+5],[21.2,c[0]+10,c[1]+4]]); S.clicks=[21.3];
      S.pops=[chart(205,60,270,230,vv,{colors:vv.map((x,i)=>i===3&&t>=22.4?'#0f6b38':'#1E8E4F')})];
      if(t>=22.6) S.stick='happy';}
    S.tabs=tabs;
  }
  S.sub=subAt(t,[
    [0,2,"El <span class='bad'>principiante</span><br>haciendo un gráfico..."],
    [2,5.6,"Insertar... este no...<br>este <span class='bad'>tampoco</span>..."],
    [5.6,9,"Moverlo, agrandarlo...<br>¿y los <span class='bad'>colores</span>?"],
    [9,11,"Ahora... <span class='hl'>el experto</span>."],
    [11,14.6,"Selecciona la tabla<br>y presiona <span class='hl'>Alt + F1</span>."],
    [14.6,17.5,"<span class='hl'>Gráfico listo.</span>"],
    [17.5,20.4,"Con <span class='hl'>F11</span> lo manda<br>a una hoja nueva."],
    [20.4,24.5,"Cambias un número y<br>el gráfico <span class='hl'>se actualiza solo</span>."]]);
  if(t>=24.5) S.card={p:(t-24.5)/0.5};
}};
