const tapiceriaForm = document.getElementById('tapiceriaForm');
const cRequisitos = document.getElementById('tRequisitos');
const downloadTapiceriaPdf = document.getElementById('downloadTapiceriaPdf');
const downloadTapiceriaXlsx = document.getElementById('downloadTapiceriaXlsx');

const carpinteriaForm = document.getElementById('carpinteriaForm');
const cRequisitosC = document.getElementById('cRequisitos');
const downloadCarpinteriaPdf = document.getElementById('downloadCarpinteriaPdf');
const downloadCarpinteriaXlsx = document.getElementById('downloadCarpinteriaXlsx');
const designSvg = document.getElementById('designSvg');

function generarRequisitosTapiceria(values) {
  const base = [];
  base.push(`Cliente: ${values.nombre}`);
  base.push(`Mueble: ${values.tipo}`);
  base.push(`Material: ${values.material}`);
  base.push(`Descripción: ${values.descripcion || 'No se proporcionó descripción.'}`);
  base.push('');
  base.push('Requisitos sugeridos:');
  base.push('- Revisión de estructura y relleno.');
  base.push('- Selección de tela o cuero según preferencia.');
  base.push('- Cambio de espuma y refuerzo donde sea necesario.');
  base.push('- Acabado y costura profesional.');
  if (values.tipo === 'Sofá') {
    base.push('- Desmontaje y prueba de cojines.');
  }
  if (values.tipo === 'Silla') {
    base.push('- Ajuste de soporte y reposabrazos.');
  }
  base.push('');
  base.push('Cotización estimada:');
  base.push(`- Mano de obra: $${Math.round(120000 + Math.random() * 80000)}`);
  base.push(`- Materiales: $${Math.round(80000 + Math.random() * 90000)}`);
  base.push(`- Total estimado: $${Math.round(220000 + Math.random() * 160000)}`);
  return base.join('\n');
}

function generarRequisitosCarpinteria(values) {
  const volumen = Math.max(0, values.alto * values.ancho * values.profundidad / 1000000);
  const costoMaterial = Math.round(150000 * volumen);
  const costoManoObra = Math.round(120000 + (values.alto + values.ancho + values.profundidad) * 1200);
  const total = costoMaterial + costoManoObra;
  const lines = [];
  lines.push(`Cliente: ${values.nombre}`);
  lines.push(`Modelo: ${values.modelo}`);
  lines.push(`Material: ${values.material}`);
  lines.push(`Dimensiones: ${values.alto} x ${values.ancho} x ${values.profundidad} cm`);
  lines.push('');
  lines.push('Modelo de mueble: diseño interactivo con líneas ajustables.');
  lines.push('Requisitos sugeridos:');
  lines.push('- Corte de madera y montaje técnico.');
  lines.push('- Ensamblaje con herrajes y refuerzos.');
  lines.push('- Lijado y acabado en pintura o barniz.');
  lines.push('- Inspección final y ajustes.');
  lines.push('');
  lines.push('Cotización estimada:');
  lines.push(`- Materiales: $${costoMaterial}`);
  lines.push(`- Mano de obra: $${costoManoObra}`);
  lines.push(`- Total estimado: $${total}`);
  return { text: lines.join('\n'), data: { cliente: values.nombre, modelo: values.modelo, ancho: values.ancho, alto: values.alto, profundidad: values.profundidad, material: values.material, materialCosto: costoMaterial, manoObraCosto: costoManoObra, total } };
}

function actualizarSvg() {
  const alto = Number(document.getElementById('cAltura').value);
  const ancho = Number(document.getElementById('cAncho').value);
  const profundidad = Number(document.getElementById('cProfundidad').value);
  const x = 40;
  const y = 40;
  const width = Math.min(240, Math.max(100, ancho / 2));
  const height = Math.min(160, Math.max(80, alto / 2));
  const rect = designSvg.querySelector('rect');
  rect.setAttribute('width', width);
  rect.setAttribute('height', height);
  rect.setAttribute('x', (320 - width) / 2);
  rect.setAttribute('y', (240 - height) / 2);
  const midX = 160;
  const midY = (240 - height) / 2 + height / 2;
  const lineH = designSvg.querySelectorAll('line')[0];
  const lineV = designSvg.querySelectorAll('line')[1];
  lineH.setAttribute('x1', (320 - width) / 2);
  lineH.setAttribute('x2', (320 + width) / 2);
  lineH.setAttribute('y1', midY);
  lineH.setAttribute('y2', midY);
  lineV.setAttribute('x1', midX);
  lineV.setAttribute('x2', midX);
  lineV.setAttribute('y1', (240 - height) / 2);
  lineV.setAttribute('y2', (240 + height) / 2);
  const label = designSvg.querySelector('text');
  label.textContent = `${alto}x${ancho}x${profundidad} cm`;
}

function downloadPdf(title, text) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const margin = 40;
  const splitText = doc.splitTextToSize(text, 520);
  doc.setFontSize(18);
  doc.setFont(undefined, 'bold');
  doc.text(title, margin, 60);
  doc.setFontSize(12);
  doc.setFont(undefined, 'normal');
  doc.text(splitText, margin, 90);
  doc.save(`${title.replace(/\s+/g, '_').toLowerCase()}.pdf`);
}

function downloadXlsx(filename, workbookData) {
  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.json_to_sheet(workbookData);
  XLSX.utils.book_append_sheet(wb, ws, 'Cotizacion');
  XLSX.writeFile(wb, `${filename}.xlsx`);
}

function formToData(formId) {
  const form = document.getElementById(formId);
  return new FormData(form);
}

function onTapiceriaSubmit(event) {
  event.preventDefault();
  const values = {
    nombre: document.getElementById('tNombre').value,
    correo: document.getElementById('tCorreo').value,
    telefono: document.getElementById('tTelefono').value,
    direccion: document.getElementById('tDireccion').value,
    tipo: document.getElementById('tTipo').value,
    material: document.getElementById('tMaterial').value,
    descripcion: document.getElementById('tDescripcion').value,
  };
  const resultado = generarRequisitosTapiceria(values);
  cRequisitos.textContent = resultado;
  downloadTapiceriaPdf.disabled = false;
  downloadTapiceriaXlsx.disabled = false;
  downloadTapiceriaPdf.onclick = () => downloadPdf('Cotizacion Tapiceria', resultado);
  downloadTapiceriaXlsx.onclick = () => {
    const data = [
      { Campo: 'Cliente', Valor: values.nombre },
      { Campo: 'Correo', Valor: values.correo },
      { Campo: 'Teléfono', Valor: values.telefono },
      { Campo: 'Dirección', Valor: values.direccion },
      { Campo: 'Tipo de mueble', Valor: values.tipo },
      { Campo: 'Material', Valor: values.material },
      { Campo: 'Descripción', Valor: values.descripcion },
      { Campo: 'Comentarios', Valor: 'Revisión estructural, cambio de espuma, tapizado y acabado.' },
    ];
    downloadXlsx('cotizacion_tapiceria', data);
  };
}

function onCarpinteriaSubmit(event) {
  event.preventDefault();
  const values = {
    nombre: document.getElementById('cNombre').value,
    correo: document.getElementById('cCorreo').value,
    telefono: document.getElementById('cTelefono').value,
    direccion: document.getElementById('cDireccion').value,
    modelo: document.getElementById('cModelo').value,
    material: document.getElementById('cMaterial').value,
    alto: Number(document.getElementById('cAltura').value),
    ancho: Number(document.getElementById('cAncho').value),
    profundidad: Number(document.getElementById('cProfundidad').value),
  };
  const resultado = generarRequisitosCarpinteria(values);
  cRequisitosC.textContent = resultado.text;
  downloadCarpinteriaPdf.disabled = false;
  downloadCarpinteriaXlsx.disabled = false;
  downloadCarpinteriaPdf.onclick = () => downloadPdf('Cotizacion Carpinteria', resultado.text);
  downloadCarpinteriaXlsx.onclick = () => {
    const data = [
      { Campo: 'Cliente', Valor: values.nombre },
      { Campo: 'Correo', Valor: values.correo },
      { Campo: 'Teléfono', Valor: values.telefono },
      { Campo: 'Dirección', Valor: values.direccion },
      { Campo: 'Modelo', Valor: values.modelo },
      { Campo: 'Material', Valor: values.material },
      { Campo: 'Alto (cm)', Valor: values.alto },
      { Campo: 'Ancho (cm)', Valor: values.ancho },
      { Campo: 'Profundidad (cm)', Valor: values.profundidad },
      { Campo: 'Costo Material', Valor: resultado.data.materialCosto },
      { Campo: 'Mano de obra', Valor: resultado.data.manoObraCosto },
      { Campo: 'Total', Valor: resultado.data.total },
    ];
    downloadXlsx('cotizacion_carpinteria', data);
  };
}

document.getElementById('cAltura').addEventListener('input', () => {
  actualizarSvg();
});
document.getElementById('cAncho').addEventListener('input', () => {
  actualizarSvg();
});
document.getElementById('cProfundidad').addEventListener('input', () => {
  actualizarSvg();
});

if (tapiceriaForm) {
  tapiceriaForm.addEventListener('submit', onTapiceriaSubmit);
}
if (carpinteriaForm) {
  carpinteriaForm.addEventListener('submit', onCarpinteriaSubmit);
}

actualizarSvg();
