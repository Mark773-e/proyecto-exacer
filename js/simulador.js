(() => {
  'use strict';

  const DURACION_SEGUNDOS = 90 * 60;
  const CLAVE_GUARDADO = 'simulador-exacer-progreso-v1';
  const LETRAS = ['A', 'B', 'C', 'D', 'E', 'F'];
  const $ = (id) => document.getElementById(id);

  let examen = null;
  let temporizador = null;
  let finalizado = false;

  function mezclar(array) {
    const copia = [...array];
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  }

  function validarBanco() {
    if (!Array.isArray(preguntas) || preguntas.length === 0) {
      $('estadoBanco').textContent = 'Aún no se ha cargado el banco de preguntas. Agrega tus reactivos en js/preguntas.js para habilitar el examen.';
      $('btnIniciar').disabled = true;
      $('btnIniciar').title = 'Primero agrega el banco de preguntas.';
      return false;
    }
    const errores = preguntas.filter((p) => !p || typeof p.pregunta !== 'string' || !p.pregunta.trim() || !Array.isArray(p.opciones) || p.opciones.length < 2 || !Number.isInteger(p.correcta) || p.correcta < 0 || p.correcta >= p.opciones.length || p.opciones.some((o) => typeof o !== 'string' || !o.trim()));
    if (errores.length) {
      $('estadoBanco').textContent = `Hay ${errores.length} reactivo(s) con estructura incorrecta en js/preguntas.js. Revisa pregunta, opciones y correcta.`;
      $('btnIniciar').disabled = true;
      return false;
    }
    $('estadoBanco').textContent = `Banco cargado: ${preguntas.length} reactivo(s).`;
    $('btnIniciar').disabled = false;
    return true;
  }

  function crearExamen(nombre) {
    const preguntasMezcladas = mezclar(preguntas).map((p) => {
      const opciones = mezclar(p.opciones.map((texto, indice) => ({ texto, esCorrecta: indice === p.correcta })));
      return { pregunta: p.pregunta, opciones, respuesta: null };
    });
    return { nombre, preguntas: preguntasMezcladas, indice: 0, segundosRestantes: DURACION_SEGUNDOS, iniciadoEn: Date.now() };
  }

  function guardarProgreso() {
    if (!examen || finalizado) return;
    try { localStorage.setItem(CLAVE_GUARDADO, JSON.stringify(examen)); }
    catch (error) { console.warn('No fue posible guardar el progreso localmente.', error); }
  }

  function leerProgreso() {
    try {
      const guardado = localStorage.getItem(CLAVE_GUARDADO);
      if (!guardado) return null;
      const dato = JSON.parse(guardado);
      if (!dato || !Array.isArray(dato.preguntas) || !dato.preguntas.length || !Number.isFinite(dato.segundosRestantes)) return null;
      if (dato.preguntas.length !== preguntas.length) return null;
      return dato;
    } catch (_) { return null; }
  }

  function actualizarBotonesGuardado() {
    const hayProgreso = Boolean(leerProgreso());
    $('btnReanudar').hidden = !hayProgreso;
    $('btnBorrarProgreso').hidden = !hayProgreso;
  }

  async function activarPantallaCompleta() {
    if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
      try { await document.documentElement.requestFullscreen(); }
      catch (_) { /* El navegador puede rechazar pantalla completa; el examen continúa. */ }
    }
  }

  async function iniciarSimulador() {
    if (!validarBanco()) return;
    const nombre = $('nombreAlumno').value.trim();
    if (!nombre) { alert('Ingresa el nombre del alumno.'); $('nombreAlumno').focus(); return; }
    await activarPantallaCompleta();
    examen = crearExamen(nombre);
    iniciarInterfaz();
  }

  async function reanudarSimulador() {
    const guardado = leerProgreso();
    if (!guardado) { actualizarBotonesGuardado(); return; }
    await activarPantallaCompleta();
    examen = guardado;
    iniciarInterfaz();
  }

  function iniciarInterfaz() {
    finalizado = false;
    $('pantallaInicio').hidden = true;
    $('pantallaResultado').hidden = true;
    $('simulador').hidden = false;
    $('nombreVisible').textContent = examen.nombre;
    renderizarPregunta();
    iniciarTemporizador();
    guardarProgreso();
  }

  function renderizarPregunta() {
    if (!examen || finalizado) return;
    const total = examen.preguntas.length;
    const indice = examen.indice;
    const actual = examen.preguntas[indice];
    $('contador').textContent = `${indice + 1} de ${total}`;
    const respondidas = examen.preguntas.filter((p) => p.respuesta !== null).length;
    const porcentaje = Math.round((respondidas / total) * 100);
    $('textoProgreso').textContent = `${porcentaje}% respondido`;
    $('barraProgreso').style.width = `${porcentaje}%`;

    const articulo = document.createElement('div');
    const numero = document.createElement('p');
    numero.className = 'numero-pregunta';
    numero.textContent = `REACTIVO ${indice + 1}`;
    const enunciado = document.createElement('h2');
    enunciado.className = 'enunciado';
    enunciado.textContent = actual.pregunta;
    const opciones = document.createElement('div');
    opciones.className = 'opciones';
    opciones.setAttribute('role', 'group');
    opciones.setAttribute('aria-label', 'Opciones de respuesta');

    actual.opciones.forEach((opcion, i) => {
      const boton = document.createElement('button');
      boton.type = 'button';
      boton.className = `opcion${actual.respuesta === i ? ' seleccionada' : ''}`;
      boton.setAttribute('aria-pressed', String(actual.respuesta === i));
      const letra = document.createElement('span');
      letra.className = 'letra-opcion';
      letra.textContent = LETRAS[i] || String(i + 1);
      const texto = document.createElement('span');
      texto.textContent = opcion.texto;
      boton.append(letra, texto);
      boton.addEventListener('click', () => guardarRespuesta(i));
      opciones.appendChild(boton);
    });

    articulo.append(numero, enunciado, opciones);
    $('contenidoPregunta').replaceChildren(articulo);
    $('btnAnterior').disabled = indice === 0;
    $('btnSiguiente').disabled = indice === total - 1;
  }

  function guardarRespuesta(indiceOpcion) {
    examen.preguntas[examen.indice].respuesta = indiceOpcion;
    guardarProgreso();
    renderizarPregunta();
  }

  function anterior() {
    if (examen.indice > 0) { examen.indice--; guardarProgreso(); renderizarPregunta(); }
  }

  function siguiente() {
    if (examen.indice < examen.preguntas.length - 1) { examen.indice++; guardarProgreso(); renderizarPregunta(); }
  }

  function actualizarTiempo() {
    const minutos = Math.floor(examen.segundosRestantes / 60);
    const segundos = examen.segundosRestantes % 60;
    $('tiempo').textContent = `${String(minutos).padStart(2, '0')}:${String(segundos).padStart(2, '0')}`;
    $('tiempo').setAttribute('aria-label', `${minutos} minutos y ${segundos} segundos restantes`);
  }

  function iniciarTemporizador() {
    clearInterval(temporizador);
    actualizarTiempo();
    temporizador = setInterval(() => {
      if (!examen || finalizado) return;
      examen.segundosRestantes = Math.max(0, examen.segundosRestantes - 1);
      actualizarTiempo();
      if (examen.segundosRestantes % 5 === 0) guardarProgreso();
      if (examen.segundosRestantes <= 0) finalizar(true);
    }, 1000);
  }

  function finalizar(porTiempo = false) {
    if (!examen || finalizado) return;
    const sinResponder = examen.preguntas.filter((p) => p.respuesta === null).length;
    if (!porTiempo && !confirm(`¿Deseas finalizar el examen? Te faltan ${sinResponder} reactivo(s) por responder.`)) return;
    finalizado = true;
    clearInterval(temporizador);
    const correctas = examen.preguntas.filter((p) => p.respuesta !== null && p.opciones[p.respuesta].esCorrecta).length;
    const incorrectas = examen.preguntas.filter((p) => p.respuesta !== null && !p.opciones[p.respuesta].esCorrecta).length;
    const total = examen.preguntas.length;
    const calificacion = total ? (correctas / total) * 100 : 0;
    const respondidas = correctas + incorrectas;
    localStorage.removeItem(CLAVE_GUARDADO);
    $('simulador').hidden = true;
    $('pantallaResultado').hidden = false;
    $('resultado').replaceChildren();

    const titulo = document.createElement('h1');
    titulo.textContent = porTiempo ? 'Tiempo terminado' : 'Examen finalizado';
    const saludo = document.createElement('p');
    saludo.textContent = `Resultado de ${examen.nombre}`;
    const nota = document.createElement('p');
    nota.className = 'calificacion';
    nota.textContent = `${calificacion.toFixed(1)}%`;
    const resumen = document.createElement('div');
    resumen.className = 'resumen-resultado';
    [['Correctas', correctas], ['Incorrectas', incorrectas], ['Sin responder', total - respondidas]].forEach(([label, valor]) => {
      const celda = document.createElement('div');
      const fuerte = document.createElement('strong');
      fuerte.textContent = String(valor);
      const texto = document.createElement('span');
      texto.textContent = label;
      celda.append(fuerte, texto);
      resumen.appendChild(celda);
    });
    const detalle = document.createElement('p');
    detalle.className = 'detalle-final';
    detalle.textContent = `Respondiste ${respondidas} de ${total} reactivos. Esta calificación es un resultado de práctica calculado en este dispositivo.`;
    const acciones = document.createElement('div');
    acciones.className = 'acciones-resultado';
    const imprimir = document.createElement('button');
    imprimir.className = 'btn btn-principal';
    imprimir.type = 'button';
    imprimir.textContent = 'Imprimir resultado';
    imprimir.addEventListener('click', () => window.print());
    const volver = document.createElement('button');
    volver.className = 'btn btn-secundario';
    volver.type = 'button';
    volver.textContent = 'Volver al inicio';
    volver.addEventListener('click', volverInicio);
    acciones.append(imprimir, volver);
    $('resultado').append(titulo, saludo, nota, resumen, detalle, acciones);
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
  }

  function volverInicio() {
    examen = null;
    $('pantallaResultado').hidden = true;
    $('pantallaInicio').hidden = false;
    $('nombreAlumno').value = '';
    actualizarBotonesGuardado();
  }

  function borrarProgreso() {
    if (!confirm('¿Eliminar el avance guardado en este navegador?')) return;
    localStorage.removeItem(CLAVE_GUARDADO);
    actualizarBotonesGuardado();
  }

  $('btnIniciar').addEventListener('click', iniciarSimulador);
  $('btnReanudar').addEventListener('click', reanudarSimulador);
  $('btnBorrarProgreso').addEventListener('click', borrarProgreso);
  $('btnAnterior').addEventListener('click', anterior);
  $('btnSiguiente').addEventListener('click', siguiente);
  $('btnFinalizar').addEventListener('click', () => finalizar(false));

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && examen && !finalizado) guardarProgreso();
  });
  window.addEventListener('beforeunload', () => { if (examen && !finalizado) guardarProgreso(); });

  validarBanco();
  actualizarBotonesGuardado();
})();
