let ultimaCarga = Date.now();
async function refrescar() {
  const escribiendo = $('#ctext') && $('#ctext').value;
  if (document.hidden || $('#video') || escribiendo || route[0] === 'editar' || Date.now() - ultimaCarga < 60000) return;
  ultimaCarga = Date.now();
  await loadData();
  redraw();
}
document.addEventListener('visibilitychange', refrescar);
setInterval(refrescar, 300000);
