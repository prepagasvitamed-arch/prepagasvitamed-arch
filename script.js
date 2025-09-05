document.getElementById('form-cotizar').addEventListener('submit', function(e) {
  e.preventDefault();
  const nombre = this.nombre.value;
  const telefono = this.telefono.value;
  const email = this.email.value;
  const edad = this.edad.value;
  const zona = this.zona.value;
  const tipo = this.tipo.value;
  const nota = this.nota.value;

  let mensaje = `Hola! Quiero una cotización:%0A`;
  mensaje += `👤 Nombre: ${nombre}%0A`;
  mensaje += `📞 Teléfono: ${telefono}%0A`;
  if(email) mensaje += `📧 Email: ${email}%0A`;
  if(edad) mensaje += `🎂 Edad: ${edad}%0A`;
  if(zona) mensaje += `📍 Zona: ${zona}%0A`;
  if(tipo) mensaje += `📋 Tipo de plan: ${tipo}%0A`;
  if(nota) mensaje += `📝 Nota: ${nota}`;

  const url = `https://wa.me/541138413591?text=${mensaje}`;
  window.open(url, '_blank');
});
