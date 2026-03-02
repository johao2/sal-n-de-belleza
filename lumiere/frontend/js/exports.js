/* ═══════════════════════════════════════════════
   exports.js  —  Excel y PDF
════════════════════════════════════════════════ */

async function exportExcel() {
  var data = await getFiltered();
  if (!data.length) { showToast('No hay datos para exportar.', 'error'); return; }

  var rows = [['Fecha','Hora','Cliente','Teléfono','Servicio','Precio (USD)','Estado']];
  data.forEach(function(r){
    rows.push([
      new Date(r.date+'T12:00').toLocaleDateString('es-EC'),
      r.time, r.name, r.phone||'—', r.service, r.price, r.status||'Confirmada'
    ]);
  });

  var ws = XLSX.utils.aoa_to_sheet(rows);
  ws['!cols'] = [14,8,20,16,22,12,12].map(function(w){ return {wch:w}; });
  var wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Reservas');
  var m = document.getElementById('filterMonth').value || 'todas';
  XLSX.writeFile(wb, 'Lumiere_Reservas_'+m+'.xlsx');
  showToast('¡Excel generado!', 'success');
}

async function exportPDF() {
  var jsPDF = window.jspdf.jsPDF;
  var data  = await getFiltered();
  if (!data.length) { showToast('No hay datos para exportar.', 'error'); return; }

  var doc   = new jsPDF({orientation:'portrait', unit:'mm', format:'a4'});
  var W     = doc.internal.pageSize.getWidth();
  var month = document.getElementById('filterMonth').value || 'Historial';

  doc.setFillColor(42,37,32); doc.rect(0,0,W,42,'F');
  doc.setTextColor(201,169,110); doc.setFontSize(20); doc.setFont('helvetica','bold');
  doc.text('LUMIERE', 18, 17);
  doc.setFontSize(8); doc.setFont('helvetica','normal'); doc.setTextColor(200,195,190);
  doc.text('Salon de Belleza Premium', 18, 24);
  doc.text('Santo Domingo, Ecuador  ·  +593 978 999 604', 18, 30);
  doc.setTextColor(255,255,255); doc.setFontSize(12); doc.setFont('helvetica','bold');
  doc.text('ESTADO DE CUENTA', W-18, 17, {align:'right'});
  doc.setFontSize(8); doc.setFont('helvetica','normal'); doc.setTextColor(200,195,190);
  doc.text('Periodo: '+month, W-18, 24, {align:'right'});
  doc.text('Generado: '+new Date().toLocaleDateString('es-EC'), W-18, 30, {align:'right'});

  var rev = data.reduce(function(s,r){ return s+Number(r.price); }, 0);
  [['Total Reservas',''+data.length],['Ingresos','$'+rev.toLocaleString()],['Promedio','$'+Math.round(rev/data.length)]].forEach(function(item,i){
    doc.setFillColor(250,247,242); doc.rect(18+i*58,50,54,20,'F');
    doc.setFontSize(7); doc.setTextColor(154,142,126); doc.setFont('helvetica','normal');
    doc.text(item[0].toUpperCase(), 24+i*58, 57);
    doc.setFontSize(12); doc.setTextColor(42,37,32); doc.setFont('helvetica','bold');
    doc.text(item[1], 24+i*58, 65);
  });

  var y=82, cols=[18,48,64,102,146,168], hdrs=['FECHA','HORA','CLIENTE','SERVICIO','PRECIO','ESTADO'];
  doc.setFillColor(42,37,32); doc.rect(14,y,W-28,8,'F');
  doc.setTextColor(201,169,110); doc.setFontSize(7); doc.setFont('helvetica','bold');
  hdrs.forEach(function(h,i){ doc.text(h,cols[i],y+5.5); }); y+=10;
  doc.setFont('helvetica','normal');
  data.slice().sort(function(a,b){ return a.date.localeCompare(b.date); }).forEach(function(r,i){
    if (y>268){ doc.addPage(); y=20; }
    if (i%2===0){ doc.setFillColor(250,247,242); doc.rect(14,y-2,W-28,8,'F'); }
    doc.setTextColor(42,37,32); doc.setFontSize(8);
    var df = new Date(r.date+'T12:00').toLocaleDateString('es-EC',{day:'2-digit',month:'short',year:'numeric'});
    [df,r.time,r.name.slice(0,22),r.service.slice(0,22),'$'+r.price,(r.status||'Confirmada')].forEach(function(v,ci){
      doc.setTextColor(ci===4?90:42, ci===4?75:37, ci===4?40:32);
      doc.text(''+v, cols[ci], y+4);
    }); y+=9;
  });
  doc.setDrawColor(220,213,204); doc.line(14,y+5,W-14,y+5);
  doc.setFontSize(8); doc.setTextColor(154,142,126);
  doc.text('Lumiere Salon  '+new Date().toLocaleDateString('es-EC'), 14, y+11);
  doc.text(data.length+' registros', W-14, y+11, {align:'right'});
  doc.save('Lumiere_EstadoCuenta_'+month+'.pdf');
  showToast('¡PDF generado!', 'success');
}
