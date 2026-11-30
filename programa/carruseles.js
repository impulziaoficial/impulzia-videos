// 8 carruseles (30 nov – 7 dic 2026), cada uno acompaña el reel del mismo día. Excel en español (separador ;).
var C=[
{id:'c00-10-formulas-del-trabajo', fecha:'2026-11-30', slides:[
 {type:'cover',tag:'💼 TE LAS VAN A PEDIR',title:'Las <span>10 fórmulas</span> que más se usan en el trabajo',lead:'Si dominas estas, ya sabes más Excel que la mitad de la oficina.'},
 {type:'items',h:'Para <span>sumar y contar</span>',items:[
  {n:1,t:'SUMA',code:'=SUMA(B2:B20)',d:'Suma un rango completo de una vez.'},
  {n:2,t:'PROMEDIO',code:'=PROMEDIO(B2:B20)',d:'Saca el promedio de ventas, notas o lo que sea.'},
  {n:3,t:'CONTAR.SI',code:'=CONTAR.SI(C:C;"Pendiente")',d:'Cuenta cuántas celdas cumplen una condición.'}]},
 {type:'items',h:'Para <span>sumar con condición</span> y decidir',items:[
  {n:4,t:'SUMAR.SI',code:'=SUMAR.SI(A:A;"Cali";B:B)',d:'Suma solo lo que cumple algo: las ventas de una ciudad.'},
  {n:5,t:'SI',code:'=SI(B2>=1000;"Cumplió";"No")',d:'Excel decide por ti: ¿cumplió la meta o no?'},
  {n:6,t:'SI.ERROR',code:'=SI.ERROR(fórmula;"No encontrado")',d:'Cambia los feos #N/A o #DIV/0! por un mensaje limpio.'}]},
 {type:'items',h:'Para <span>buscar y unir</span>',items:[
  {n:7,t:'BUSCARX',code:'=BUSCARX(E2;A:A;C:C)',d:'Trae un dato de otra columna en un segundo. (Excel 365 y 2021)'},
  {n:8,t:'CONCAT',code:'=CONCAT(A2;" ";B2)',d:'Junta nombre y apellido en una sola celda.'}]},
 {type:'items',h:'Para <span>fechas y números</span>',items:[
  {n:9,t:'HOY',code:'=HOY()',d:'Pone la fecha de hoy y se actualiza sola cada día.'},
  {n:10,t:'REDONDEAR',code:'=REDONDEAR(B2;0)',d:'Quita decimales de verdad, no solo de vista.'}]},
 {type:'cta'}],
 caption:'Las 10 fórmulas de Excel que más se usan en el trabajo 💼\n¿Cuántas ya sabes? Cuéntame el número 👇\n📌 Guárdalo, lo vas a necesitar.\n👇 Comenta EXCEL y te envío el curso al instante (o escríbeme por privado / link en mi perfil).\n#excel #formulasexcel #trucosexcel #aprendeexcel #cursodeexcel'},

{id:'c01-buscarx-paso-a-paso', fecha:'2026-12-01', slides:[
 {type:'cover',tag:'🔎 GUÍA RÁPIDA',tagColor:'g',title:'<span>BUSCARX</span> paso a paso',lead:'La fórmula para encontrar cualquier dato entre miles de filas, explicada fácil.'},
 {type:'items',h:'¿Qué hace?',items:[
  {n:'?',t:'Busca un valor y te trae otro',d:'Le dices qué buscar (un nombre, un código) y en qué columna está la respuesta. Excel la trae al instante.',eg:'Buscas "Laura Gómez" → te trae su sueldo.'}]},
 {type:'items',h:'Cómo se <span>escribe</span>',items:[
  {n:1,t:'Qué buscas',code:'=BUSCARX(E2; ...',d:'La celda con el dato que quieres encontrar.'},
  {n:2,t:'Dónde lo buscas',code:'...; A:A; ...',d:'La columna donde está ese dato (los nombres).'},
  {n:3,t:'Qué te devuelve',code:'...; C:C)',d:'La columna con la respuesta (los sueldos).'}]},
 {type:'items',h:'Ejemplo <span>real</span>',items:[
  {n:'✓',t:'Sueldo de un empleado',code:'=BUSCARX(E2;A:A;C:C)',d:'E2 = nombre que buscas · A = nombres · C = sueldos.',eg:'Cambias el nombre en E2 y el sueldo cambia solo.'}]},
 {type:'items',h:'Truco <span>pro</span>',items:[
  {n:'+',t:'Si no lo encuentra',code:'=BUSCARX(E2;A:A;C:C;"No existe")',d:'El cuarto dato es el mensaje que sale si no encuentra nada. Adiós al #N/A.'}]},
 {type:'items',h:'¿Por qué es mejor que <span>BUSCARV</span>?',items:[
  {n:1,t:'Busca hacia la izquierda',d:'BUSCARV solo busca hacia la derecha.'},
  {n:2,t:'No cuentas columnas',d:'Eliges la columna directo, sin poner "3" o "4".'},
  {n:3,t:'Exacta por defecto',d:'No tienes que poner FALSO al final. Disponible en Excel 365 y 2021.'}]},
 {type:'cta'}],
 caption:'BUSCARX paso a paso: encuentra cualquier dato en segundos 🔎\nCon ejemplo real y el truco para que no salga #N/A.\n📌 Guárdalo, lo vas a necesitar.\n👇 Comenta EXCEL y te envío el curso al instante (o escríbeme por privado / link en mi perfil).\n#excel #buscarx #formulasexcel #aprendeexcel #cursodeexcel'},

{id:'c02-15-atajos-de-todos-los-dias', fecha:'2026-12-02', slides:[
 {type:'cover',tag:'⌨️ CHULETA',title:'<span>15 atajos</span> de Excel que usarás todos los días',lead:'Excel en español. Pégalos al lado de tu teclado.'},
 {type:'keys',h:'Lo <span>básico</span>',rows:[[['Ctrl','C'],'Copiar'],[['Ctrl','V'],'Pegar'],[['Ctrl','X'],'Cortar'],[['Ctrl','Z'],'Deshacer'],[['Ctrl','Y'],'Rehacer']]},
 {type:'keys',h:'Para <span>trabajar rápido</span>',rows:[[['Ctrl','G'],'Guardar'],[['Ctrl','B'],'Buscar'],[['Ctrl','L'],'Buscar y reemplazar'],[['Ctrl','N'],'Negrita'],[['Ctrl','1'],'Formato de celdas']]},
 {type:'keys',h:'Los que te hacen ver <span>experto</span>',rows:[[['Ctrl','J'],'Rellenar hacia abajo'],[['Ctrl',',',''].slice(0,1).concat([';']),'Poner la fecha de hoy'],[['Alt','Enter'],'Salto de línea dentro de la celda'],[['F2'],'Editar la celda sin doble clic'],[['F4'],'Fijar la referencia con $']]},
 {type:'cta'}],
 caption:'15 atajos de Excel que vas a usar todos los días ⌨️\nChuleta para Excel en español: guárdala y tenla a mano.\n📌 Guárdalo, lo vas a necesitar.\n👇 Comenta EXCEL y te envío el curso al instante (o escríbeme por privado / link en mi perfil).\n#excel #atajosexcel #trucosexcel #aprendeexcel #cursodeexcel'},

{id:'c03-pasar-datos-sin-escribir', fecha:'2026-12-03', slides:[
 {type:'cover',tag:'😒 ¿TODO A MANO?',title:'<span>5 formas</span> de pasar datos a Excel sin escribirlos',lead:'Deja de copiar fila por fila. Excel puede traer los datos solo.'},
 {type:'items',h:'Desde una <span>foto</span> o un <span>PDF</span>',items:[
  {n:1,t:'Desde una foto',d:'Datos › Desde imagen. Le tomas foto a la hoja impresa y Excel la convierte en tabla.',eg:'Excel 365'},
  {n:2,t:'Desde un PDF',d:'Datos › Obtener datos › Desde un archivo › Desde PDF. Eliges la tabla y la cargas.',eg:'Excel 365'}]},
 {type:'items',h:'Desde la <span>web</span> o tu <span>sistema</span>',items:[
  {n:3,t:'Desde una página web',d:'Datos › Desde la web. Pegas el link y eliges la tabla de la página.'},
  {n:4,t:'Desde un CSV o TXT',d:'Datos › Desde texto/CSV. Para los reportes que bota el sistema de la empresa.'}]},
 {type:'items',h:'Y si ya están, pero <span>mal</span>…',items:[
  {n:5,t:'Relleno rápido',d:'Escribe 1 o 2 ejemplos de cómo lo quieres y ve a Datos › Relleno rápido. Excel completa el resto.',eg:'pedro.gomez@correo.com → Pedro Gómez'}]},
 {type:'cta'}],
 caption:'5 formas de pasar datos a Excel sin escribirlos 😮‍💨\nFoto, PDF, web, CSV y Relleno rápido.\n📌 Guárdalo, te va a salvar un día.\n👇 Comenta EXCEL y te envío el curso al instante (o escríbeme por privado / link en mi perfil).\n#excel #trucosexcel #oficina #aprendeexcel #cursodeexcel'},

{id:'c04-atajos-para-moverte', fecha:'2026-12-04', slides:[
 {type:'cover',tag:'🚀 CHULETA',tagColor:'g',title:'Muévete en tablas <span>gigantes</span> sin usar el mouse',lead:'10 atajos para ir y seleccionar en segundos.'},
 {type:'keys',h:'Para <span>moverte</span>',rows:[[['Ctrl','↓'],'Saltar al final de los datos (sirve con las 4 flechas)'],[['Ctrl','Inicio'],'Volver a la celda A1'],[['Ctrl','Fin'],'Ir a la última celda con datos'],[['Ctrl','Av Pág'],'Pasar a la hoja siguiente (Re Pág: la anterior)'],[['Ctrl','I'],'Ir a una celda exacta (también F5)']]},
 {type:'keys',h:'Para <span>seleccionar</span>',rows:[[['Ctrl','Shift','↓'],'Seleccionar hasta el final de la columna'],[['Ctrl','Espacio'],'Seleccionar toda la columna'],[['Shift','Espacio'],'Seleccionar toda la fila'],[['Ctrl','E'],'Seleccionar todo'],[['Ctrl','Retroceso'],'Volver a ver la celda activa']]},
 {type:'cta'}],
 caption:'10 atajos para moverte en tablas gigantes de Excel 🚀\nNada de bajar con la ruedita fila por fila.\n📌 Guárdalo, lo vas a necesitar.\n👇 Comenta EXCEL y te envío el curso al instante (o escríbeme por privado / link en mi perfil).\n#excel #atajosexcel #trucosexcel #aprendeexcel #cursodeexcel'},

{id:'c05-que-grafico-usar', fecha:'2026-12-05', slides:[
 {type:'cover',tag:'📊 NO MÁS GRÁFICOS FEOS',title:'¿Qué gráfico usar <span>según tus datos</span>?',lead:'Escoger bien el gráfico es la mitad del trabajo.'},
 {type:'items',h:'Los <span>más usados</span>',items:[
  {n:'▮',t:'Columnas: para comparar',d:'Ventas por mes, por vendedor o por ciudad.'},
  {n:'╱',t:'Líneas: para ver el tiempo',d:'Cómo subió o bajó algo mes a mes.'},
  {n:'◔',t:'Circular: partes de un todo',d:'Solo con pocas categorías (máximo 5). Si son más, usa columnas.'}]},
 {type:'items',h:'Los que <span>casi nadie usa bien</span>',items:[
  {n:'▬',t:'Barras: nombres largos',d:'Como columnas, pero acostado. Ideal para rankings.'},
  {n:'⁘',t:'Dispersión: relaciones',d:'¿Más publicidad = más ventas? Aquí lo ves.'},
  {n:'⧉',t:'Combinado: dos medidas',d:'Ventas en columnas y la meta en línea, en el mismo gráfico.'}]},
 {type:'items',h:'El atajo para <span>hacerlo en 1 segundo</span>',items:[
  {n:'⚡',t:'Alt + F1',keys:['Alt','F1'],d:'Seleccionas la tabla y aparece el gráfico. Con F11 lo mandas a una hoja nueva.',eg:'Si cambias un número, el gráfico se actualiza solo.'}]},
 {type:'cta'}],
 caption:'¿Qué gráfico usar según tus datos? 📊\nColumnas, líneas, circular, barras, dispersión y combinado.\n📌 Guárdalo, lo vas a necesitar.\n👇 Comenta EXCEL y te envío el curso al instante (o escríbeme por privado / link en mi perfil).\n#excel #graficosexcel #trucosexcel #aprendeexcel #cursodeexcel'},

{id:'c06-formato-condicional', fecha:'2026-12-06', slides:[
 {type:'cover',tag:'🎨 EXCEL PINTA SOLO',title:'<span>6 usos</span> del formato condicional que te ahorran horas',lead:'Todos están en Inicio › Formato condicional.'},
 {type:'items',h:'Para <span>alertas</span>',items:[
  {n:1,t:'Fechas vencidas en rojo',d:'Resaltar reglas de celdas › Es menor que… y escribes =HOY()'},
  {n:2,t:'Duplicados',d:'Resaltar reglas de celdas › Valores duplicados. Los ves al instante.'},
  {n:3,t:'Los 10 mejores',d:'Reglas superiores e inferiores › 10 superiores. Tus mejores vendedores, resaltados.'}]},
 {type:'items',h:'Para que se vea <span>pro</span>',items:[
  {n:4,t:'Barras de datos',d:'Una barrita dentro de cada celda según su valor. Un gráfico sin gráfico.'},
  {n:5,t:'Semáforo',d:'Conjuntos de íconos › Semáforo. Verde, amarillo y rojo según la meta.'}]},
 {type:'items',h:'El de <span>nivel experto</span>',items:[
  {n:6,t:'Pintar la fila completa',d:'Selecciona la tabla › Nueva regla › Utilice una fórmula:',code:'=$D2="Pendiente"',eg:'Toda la fila se pinta cuando el estado es Pendiente.'}]},
 {type:'cta'}],
 caption:'6 usos del formato condicional que te ahorran horas 🎨\nVencidas, duplicados, top 10, barras, semáforo y filas completas.\n📌 Guárdalo, lo vas a necesitar.\n👇 Comenta EXCEL y te envío el curso al instante (o escríbeme por privado / link en mi perfil).\n#excel #formatocondicional #trucosexcel #aprendeexcel #cursodeexcel'},

{id:'c07-tabla-profesional', fecha:'2026-12-07', slides:[
 {type:'cover',tag:'✅ CHECKLIST',tagColor:'g',title:'Tu tabla <span>profesional</span> en 7 pasos',lead:'Haz esto antes de mandarle cualquier archivo a tu jefe.'},
 {type:'items',h:'Ordena la <span>base</span>',items:[
  {n:1,t:'Encabezados claros',d:'Una sola fila de títulos, sin celdas combinadas.'},
  {n:2,t:'Quita duplicados y vacíos',d:'Datos › Quitar duplicados. Y borra las filas en blanco.'},
  {n:3,t:'Formato de números',d:'Moneda, fechas y porcentajes con Ctrl + 1. Nada de "$" escrito a mano.'}]},
 {type:'items',h:'Dale el <span>toque pro</span>',items:[
  {n:4,t:'Dar formato como tabla',d:'Inicio › Dar formato como tabla. Colores, filtros y orden en un clic.'},
  {n:5,t:'Inmoviliza los títulos',d:'Vista › Inmovilizar › Fila superior. Los títulos siempre visibles.'}]},
 {type:'items',h:'Los <span>últimos detalles</span>',items:[
  {n:6,t:'Ajusta las columnas',d:'Doble clic en el borde de la columna y se ajusta sola al texto.'},
  {n:7,t:'Nombra la hoja',d:'Doble clic en la pestaña: "Ventas 2026" en vez de "Hoja1".'}]},
 {type:'cta'}],
 caption:'Checklist: tu tabla de Excel profesional en 7 pasos ✅\nHaz esto antes de mandarle cualquier archivo a tu jefe.\n📌 Guárdalo, lo vas a necesitar.\n👇 Comenta EXCEL y te envío el curso al instante (o escríbeme por privado / link en mi perfil).\n#excel #trucosexcel #oficina #aprendeexcel #cursodeexcel'}
];
// arreglo del atajo de fecha (Ctrl + ;)
C[2].slides[3].rows[1][0]=['Ctrl',';'];
