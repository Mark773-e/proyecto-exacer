/*
 * Banco de 100 reactivos del documento EXAMEN SIMULACRO EXACER 2026.
 * La clave de respuestas se tomó de las cuatro tablas "CLAVE DE RESPUESTAS"
 * incluidas en la plantilla proporcionada.
 */
const preguntas = [
  {
    "area": "Matemáticas",
    "pregunta": "Resuelva la ecuación: 5x − 12 = 3x + 8",
    "opciones": [
      "8",
      "10",
      "12",
      "14"
    ],
    "correcta": 1
  },
  {
    "area": "Matemáticas",
    "pregunta": "Factorice: x² − 16",
    "opciones": [
      "(x− 4)²",
      "(x+ 4)²",
      "(x− 4)( x+4)",
      "(x− 8)( x+2)"
    ],
    "correcta": 2
  },
  {
    "area": "Matemáticas",
    "pregunta": "El valor de: 2³ × 2⁵",
    "opciones": [
      "64",
      "128",
      "256",
      "512"
    ],
    "correcta": 2
  },
  {
    "area": "Matemáticas",
    "pregunta": "Un terreno rectangular mide 15 m por 8 m. Su área es:",
    "opciones": [
      "120 m²",
      "115 m²",
      "130 m²",
      "150 m²"
    ],
    "correcta": 0
  },
  {
    "area": "Matemáticas",
    "pregunta": "Determine la pendiente de la recta que pasa por los puntos (1,2) y (5,10).",
    "opciones": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correcta": 1
  },
  {
    "area": "Matemáticas",
    "pregunta": "Si un artículo de $1,500 recibe un descuento del 20%, ¿cuánto pagará el cliente?",
    "opciones": [
      "$1,000",
      "$1,100",
      "$1,200",
      "$1,300"
    ],
    "correcta": 2
  },
  {
    "area": "Matemáticas",
    "pregunta": "Determine el punto medio entre (−2,4) y (6,8).",
    "opciones": [
      "(2,6)",
      "(3,6)",
      "(2,5)",
      "(4,6)"
    ],
    "correcta": 0
  },
  {
    "area": "Matemáticas",
    "pregunta": "El valor de: sen(30°)",
    "opciones": [
      "0",
      "0.5",
      "0.75",
      "1"
    ],
    "correcta": 1
  },
  {
    "area": "Matemáticas",
    "pregunta": "Resuelva: x² − 9 = 0",
    "opciones": [
      "x=3",
      "x=-3",
      "x=±3",
      "x=9"
    ],
    "correcta": 2
  },
  {
    "area": "Matemáticas",
    "pregunta": "La mediana de 3, 5, 7, 9, 15 es:",
    "opciones": [
      "5",
      "7",
      "8",
      "9"
    ],
    "correcta": 1
  },
  {
    "area": "Matemáticas",
    "pregunta": "La probabilidad de obtener águila al lanzar una moneda es:",
    "opciones": [
      "1/4",
      "1/3",
      "1/2",
      "1"
    ],
    "correcta": 2
  },
  {
    "area": "Matemáticas",
    "pregunta": "El volumen de un cubo de 6 cm de lado e s:",
    "opciones": [
      "36 cm³",
      "72 cm³",
      "108 cm³",
      "216 cm³"
    ],
    "correcta": 3
  },
  {
    "area": "Matemáticas",
    "pregunta": "Simplifique: 3x + 2 − x",
    "opciones": [
      "2x+6",
      "3x+6",
      "x+6",
      "2x+2"
    ],
    "correcta": 0
  },
  {
    "area": "Matemáticas",
    "pregunta": "La gráfica de una función lineal es:",
    "opciones": [
      "Parábola",
      "Circunferencia",
      "Recta",
      "Elipse"
    ],
    "correcta": 2
  },
  {
    "area": "Matemáticas",
    "pregunta": "Un capital de $5,000 genera interés simple del 10% anual. ¿Cuánto interés producirá en 2 años?",
    "opciones": [
      "$500",
      "$1,000",
      "$1,500",
      "$2,000 HUMANIDADES"
    ],
    "correcta": 1
  },
  {
    "area": "Humanidades",
    "pregunta": "La ética estudia:",
    "opciones": [
      "El universo",
      "La conducta moral",
      "La política exterior",
      "El lenguaje"
    ],
    "correcta": 1
  },
  {
    "area": "Humanidades",
    "pregunta": "La teoría del conocimiento recibe el nombre de:",
    "opciones": [
      "Ontología",
      "Metafísica",
      "Epistemología",
      "Estética"
    ],
    "correcta": 2
  },
  {
    "area": "Humanidades",
    "pregunta": "El método utilizado por Sócrates para conducir al conocimiento es:",
    "opciones": [
      "Fenomenología",
      "Dialéctica materialista",
      "Mayéutica",
      "Positivismo"
    ],
    "correcta": 2
  },
  {
    "area": "Humanidades",
    "pregunta": "El utilitarismo considera correcta una acción cuando:",
    "opciones": [
      "Sigue la tradición",
      "Beneficia al mayor número de personas",
      "Obedece una autoridad",
      "Se fundamenta en la fe"
    ],
    "correcta": 1
  },
  {
    "area": "Humanidades",
    "pregunta": "El antropocentrismo sostiene que:",
    "opciones": [
      "Los animales son iguales al ser humano",
      "La naturaleza es el centro moral",
      "El ser humano ocupa la posición central",
      "Todos los seres poseen el mismo valor"
    ],
    "correcta": 2
  },
  {
    "area": "Humanidades",
    "pregunta": "La disciplina filosófica que estudia el ser es:",
    "opciones": [
      "Estética",
      "Lógica",
      "Ética",
      "Ontología"
    ],
    "correcta": 3
  },
  {
    "area": "Humanidades",
    "pregunta": "Una interpretación basada en el análisis de textos corresponde al método:",
    "opciones": [
      "Empírico",
      "Hermenéutico",
      "Experimental",
      "Científico"
    ],
    "correcta": 1
  },
  {
    "area": "Humanidades",
    "pregunta": "Kant sostiene que una acción moral debe realizarse:",
    "opciones": [
      "Por placer",
      "Por utilidad",
      "Por deber",
      "Por costumbre"
    ],
    "correcta": 2
  },
  {
    "area": "Humanidades",
    "pregunta": "La corriente filosófica que afirma que la realidad depende de las ideas es:",
    "opciones": [
      "Materialismo",
      "Positivismo",
      "Idealismo",
      "Existencialismo"
    ],
    "correcta": 2
  },
  {
    "area": "Humanidades",
    "pregunta": "Habermas relaciona la ética con:",
    "opciones": [
      "El poder político",
      "El consenso racional",
      "La religión",
      "La tradición CIENCIAS EXPERIMENTALES"
    ],
    "correcta": 1
  },
  {
    "area": "Ciencias Experimentales",
    "pregunta": "La unidad estructural y funcional de los seres vivos es:",
    "opciones": [
      "Tejido",
      "Órgano",
      "Célula",
      "Sistema"
    ],
    "correcta": 2
  },
  {
    "area": "Ciencias Experimentales",
    "pregunta": "El orgánulo encargado de la respiración celular es:",
    "opciones": [
      "Cloroplasto",
      "Núcleo",
      "Mitocondria",
      "Vacuola"
    ],
    "correcta": 2
  },
  {
    "area": "Ciencias Experimentales",
    "pregunta": "¿Cuál de las siguientes biomoléculas proporciona energía inmediata?",
    "opciones": [
      "Proteínas",
      "Carbohidratos",
      "Ácidos nucleicos",
      "Vitaminas"
    ],
    "correcta": 1
  },
  {
    "area": "Ciencias Experimentales",
    "pregunta": "La fotosíntesis ocurre principalmente en:",
    "opciones": [
      "Mitocondrias",
      "Núcleo",
      "Cloroplastos",
      "Ribosomas"
    ],
    "correcta": 2
  },
  {
    "area": "Ciencias Experimentales",
    "pregunta": "El ADN tiene como función principal:",
    "opciones": [
      "Producir energía",
      "Almacenar información genética",
      "Sintetizar lípidos",
      "Regular la temperatura"
    ],
    "correcta": 1
  },
  {
    "area": "Ciencias Experimentales",
    "pregunta": "Según la Primera Ley de Mendel, al cruzar dos líneas puras se obtiene una generación:",
    "opciones": [
      "Heterogénea",
      "Uniforme",
      "Aleatoria",
      "Variable"
    ],
    "correcta": 1
  },
  {
    "area": "Ciencias Experimentales",
    "pregunta": "¿Cuál de las siguientes partículas tiene carga negativa?",
    "opciones": [
      "Protón",
      "Neutrón",
      "Electrón",
      "Núcleo"
    ],
    "correcta": 2
  },
  {
    "area": "Ciencias Experimentales",
    "pregunta": "El número atómico de un elemento corresponde al número de:",
    "opciones": [
      "Neutrones",
      "Protones",
      "Electrones de valencia",
      "Isótopos"
    ],
    "correcta": 1
  },
  {
    "area": "Ciencias Experimentales",
    "pregunta": "Un pH menor a 7 indica que una sustancia es:",
    "opciones": [
      "Básica",
      "Neutra",
      "Ácida",
      "Salina"
    ],
    "correcta": 2
  },
  {
    "area": "Ciencias Experimentales",
    "pregunta": "En una reacción de neutralización se forman:",
    "opciones": [
      "Sal y agua",
      "Oxígeno y agua",
      "Ácido y base",
      "Sales únicamente"
    ],
    "correcta": 0
  },
  {
    "area": "Ciencias Experimentales",
    "pregunta": "Si una fuerza de 40 N actúa sobre una masa de 8 kg, su aceleración es:",
    "opciones": [
      "2 m/s²",
      "4 m/s²",
      "5 m/s²",
      "8 m/s²"
    ],
    "correcta": 2
  },
  {
    "area": "Ciencias Experimentales",
    "pregunta": "La energía no se crea ni se destruye, solamente se transforma. Esta afirmación corresponde a:",
    "opciones": [
      "Ley de Boyle",
      "Ley de Ohm",
      "Primera Ley de la Termodinámica",
      "Ley de Mendel"
    ],
    "correcta": 2
  },
  {
    "area": "Ciencias Experimentales",
    "pregunta": "Un gas ocupa 2 L a 300 K. Si la temperatura aumenta a 600 K y la presión permanece constante, el volumen será:",
    "opciones": [
      "1 L",
      "2 L",
      "3 L",
      "4 L"
    ],
    "correcta": 3
  },
  {
    "area": "Ciencias Experimentales",
    "pregunta": "Los organismos que producen su propio alimento se denominan:",
    "opciones": [
      "Consumidores",
      "Heterótrofos",
      "Productores",
      "Descomponedores"
    ],
    "correcta": 2
  },
  {
    "area": "Ciencias Experimentales",
    "pregunta": "La transferencia de calor por contacto directo se conoce como:",
    "opciones": [
      "Radiación",
      "Convección",
      "Conducción",
      "Evaporación COMUNICACIÓN Lea el siguiente texto para responder las preguntas 41 y 42. \"La lectura frecuente favorece el desarrollo del pensamiento crítico y mejora la capacidad de análisis de las personas.\""
    ],
    "correcta": 2
  },
  {
    "area": "Comunicación",
    "pregunta": "Texto de referencia: “La lectura frecuente favorece el desarrollo del pensamiento crítico y mejora la capacidad de análisis de las personas.” La idea principal del texto es:",
    "opciones": [
      "Las personas leen poco",
      "La lectura desarrolla habilidades intelectuales",
      "Analizar es más importante que leer",
      "El pensamiento crítico es innato"
    ],
    "correcta": 1
  },
  {
    "area": "Comunicación",
    "pregunta": "Texto de referencia: “La lectura frecuente favorece el desarrollo del pensamiento crítico y mejora la capacidad de análisis de las personas.” La intención comunicativa del texto es:",
    "opciones": [
      "Narrar",
      "Describir",
      "Informar",
      "Entretener"
    ],
    "correcta": 2
  },
  {
    "area": "Comunicación",
    "pregunta": "La palabra \"eficiente\" es sinónimo de:",
    "opciones": [
      "Inútil",
      "Capaz",
      "Lento",
      "Ineficaz"
    ],
    "correcta": 1
  },
  {
    "area": "Comunicación",
    "pregunta": "Identifique el lenguaje connotativo:",
    "opciones": [
      "El agua hierve a 100 °C.",
      "La Tierra gira alrededor del Sol.",
      "Tus ojos son dos luceros.",
      "México se localiza en América."
    ],
    "correcta": 2
  },
  {
    "area": "Comunicación",
    "pregunta": "¿Qué figura retórica aparece en la expresión \"corrió tan rápido como un rayo\"?",
    "opciones": [
      "Hipérbole",
      "Símil",
      "Metáfora",
      "Ironía"
    ],
    "correcta": 1
  },
  {
    "area": "Comunicación",
    "pregunta": "Un texto argumentativo se caracteriza por:",
    "opciones": [
      "Narrar hechos ficticios",
      "Explicar procedimientos",
      "Defender una postura mediante argumentos",
      "Describir personajes"
    ],
    "correcta": 2
  },
  {
    "area": "Comunicación",
    "pregunta": "La oración \"Marta estudia y trabaja\" es:",
    "opciones": [
      "Simple",
      "Compuesta",
      "Imperativa",
      "Exclamativa"
    ],
    "correcta": 1
  },
  {
    "area": "Comunicación",
    "pregunta": "¿Cuál de las siguientes palabras está correctamente escrita?",
    "opciones": [
      "Exepción",
      "Excepción",
      "Ecsepción",
      "Ecepción"
    ],
    "correcta": 1
  },
  {
    "area": "Comunicación",
    "pregunta": "En el razonamiento: \"Todos los mamíferos son vertebrados. El perro es mamífero. Por lo tanto, el perro es vertebrado.\" Se utiliza un razonamiento:",
    "opciones": [
      "Analógico",
      "Inductivo",
      "Deductivo",
      "Emotivo"
    ],
    "correcta": 2
  },
  {
    "area": "Comunicación",
    "pregunta": "La tesis de un texto argumentativo corresponde a:",
    "opciones": [
      "La bibliografía",
      "La conclusión secundaria",
      "La postura principal del autor",
      "La introducción CIENCIAS SOCIALES"
    ],
    "correcta": 2
  },
  {
    "area": "Ciencias Sociales",
    "pregunta": "El principal objeto de estudio de las Ciencias Sociales es:",
    "opciones": [
      "Los fenómenos naturales",
      "El comportamiento humano en sociedad",
      "Los seres vivos",
      "La materia"
    ],
    "correcta": 1
  },
  {
    "area": "Ciencias Sociales",
    "pregunta": "La disciplina que estudia la distribución y administración de los recursos escasos es:",
    "opciones": [
      "Historia",
      "Antropología",
      "Economía",
      "Geografía"
    ],
    "correcta": 2
  },
  {
    "area": "Ciencias Sociales",
    "pregunta": "En una democracia representativa los ciudadanos:",
    "opciones": [
      "Gobiernan directamente",
      "Eligen representantes para gobernar",
      "Son designados por el Estado",
      "No participan en política"
    ],
    "correcta": 1
  },
  {
    "area": "Ciencias Sociales",
    "pregunta": "La socialización primaria se desarrolla principalmente en:",
    "opciones": [
      "La escuela",
      "La empresa",
      "La familia",
      "El gobierno"
    ],
    "correcta": 2
  },
  {
    "area": "Ciencias Sociales",
    "pregunta": "El concepto de anomia se refiere a:",
    "opciones": [
      "Exceso de riqueza",
      "Debilitamiento de normas sociales",
      "Participación electoral",
      "Desarrollo económico"
    ],
    "correcta": 1
  },
  {
    "area": "Ciencias Sociales",
    "pregunta": "La Constitución Política de un país es:",
    "opciones": [
      "Una ley ordinaria",
      "Un decreto presidencial",
      "La norma jurídica suprema",
      "Un reglamento administrativo"
    ],
    "correcta": 2
  },
  {
    "area": "Ciencias Sociales",
    "pregunta": "La cultura considerada \"madre\" de Mesoamérica es:",
    "opciones": [
      "Maya",
      "Mexica",
      "Zapoteca",
      "Olmeca"
    ],
    "correcta": 3
  },
  {
    "area": "Ciencias Sociales",
    "pregunta": "Uno de los valores fundamentales de la ciudadanía es:",
    "opciones": [
      "Individualismo",
      "Autoritarismo",
      "Responsabilidad",
      "Monopolio"
    ],
    "correcta": 2
  },
  {
    "area": "Ciencias Sociales",
    "pregunta": "El derecho al voto es un derecho:",
    "opciones": [
      "Laboral",
      "Político",
      "Mercantil",
      "Ambiental"
    ],
    "correcta": 1
  },
  {
    "area": "Ciencias Sociales",
    "pregunta": "La globalización favorece:",
    "opciones": [
      "El aislamiento económico",
      "La integración internacional",
      "La desaparición de los mercados",
      "La reducción tecnológica CONTABILIDAD"
    ],
    "correcta": 1
  },
  {
    "area": "Contabilidad",
    "pregunta": "La ecuación contable básica es:",
    "opciones": [
      "Activo = Pasivo − Capital",
      "Activo = Pasivo + Capital",
      "Capital = Activo + Gastos",
      "Pasivo = Capital + Gastos"
    ],
    "correcta": 1
  },
  {
    "area": "Contabilidad",
    "pregunta": "La cuenta \"Caja\" pertenece al:",
    "opciones": [
      "Activo Circulante",
      "Activo Fijo",
      "Pasivo Circulante",
      "Capital Contable"
    ],
    "correcta": 0
  },
  {
    "area": "Contabilidad",
    "pregunta": "Una venta al contado incrementa:",
    "opciones": [
      "Caja o Bancos",
      "Proveedores",
      "Acreedores",
      "Documentos por pagar"
    ],
    "correcta": 0
  },
  {
    "area": "Contabilidad",
    "pregunta": "La cuenta \"Proveedores\" tiene naturaleza:",
    "opciones": [
      "Deudora",
      "Acreedora",
      "Mixta",
      "Complementaria"
    ],
    "correcta": 1
  },
  {
    "area": "Contabilidad",
    "pregunta": "El Balance General muestra:",
    "opciones": [
      "Ingresos y gastos",
      "Utilidades del periodo",
      "Situación financiera de la empresa",
      "Costos de producción"
    ],
    "correcta": 2
  },
  {
    "area": "Contabilidad",
    "pregunta": "Si el activo es de $800,000 y el pasivo de $350,000, el capital es:",
    "opciones": [
      "$350,000",
      "$450,000",
      "$500,000",
      "$1,150,000"
    ],
    "correcta": 1
  },
  {
    "area": "Contabilidad",
    "pregunta": "El libro donde se registran cronológicamente las operaciones es:",
    "opciones": [
      "Mayor",
      "Diario",
      "Inventarios",
      "Balanza"
    ],
    "correcta": 1
  },
  {
    "area": "Contabilidad",
    "pregunta": "La depreciación representa:",
    "opciones": [
      "Incremento del valor de un activo",
      "Recuperación de efectivo",
      "Disminución gradual del valor de un activo fijo",
      "Cancelación de pasivos"
    ],
    "correcta": 2
  },
  {
    "area": "Contabilidad",
    "pregunta": "Una compra de mercancías a crédito incrementa:",
    "opciones": [
      "Caja",
      "Capital",
      "Proveedores",
      "Ventas"
    ],
    "correcta": 2
  },
  {
    "area": "Contabilidad",
    "pregunta": "El Estado de Resultados presenta:",
    "opciones": [
      "Activos y pasivos",
      "Ingresos, costos y gastos",
      "Inventarios físicos",
      "Bancos y clientes"
    ],
    "correcta": 1
  },
  {
    "area": "Contabilidad",
    "pregunta": "La cuenta Clientes pertenece al:",
    "opciones": [
      "Pasivo",
      "Capital",
      "Activo",
      "Gasto"
    ],
    "correcta": 2
  },
  {
    "area": "Contabilidad",
    "pregunta": "Cuando una empresa paga una deuda con cheque:",
    "opciones": [
      "Aumentan Bancos",
      "Disminuyen Bancos",
      "Aumentan Clientes",
      "Aumentan Ventas"
    ],
    "correcta": 1
  },
  {
    "area": "Contabilidad",
    "pregunta": "Si los ingresos son $950,000 y los gastos $720,000, la utilidad es:",
    "opciones": [
      "$180,000",
      "$200,000",
      "$230,000",
      "$250,000"
    ],
    "correcta": 2
  },
  {
    "area": "Contabilidad",
    "pregunta": "¿Cuál de las siguientes cuentas pertenece al activo fijo?",
    "opciones": [
      "Mercancías",
      "Clientes",
      "Equipo de transporte",
      "Caja"
    ],
    "correcta": 2
  },
  {
    "area": "Contabilidad",
    "pregunta": "Una póliza contable es:",
    "opciones": [
      "Un informe financiero anual",
      "Un documento donde se registra una operación contable",
      "Un inventario físico",
      "Un contrato mercantil CONTABILIDAD AVANZADA"
    ],
    "correcta": 1
  },
  {
    "area": "Contabilidad Avanzada",
    "pregunta": "Una empresa adquiere equipo de cómputo por $50,000 pagados mediante transferencia bancaria. ¿Qué cuentas intervienen?",
    "opciones": [
      "Caja y Clientes",
      "Equipo de cómputo y Bancos",
      "Bancos y Ventas",
      "Proveedores y Capital"
    ],
    "correcta": 1
  },
  {
    "area": "Contabilidad Avanzada",
    "pregunta": "El principio contable que establece que la empresa tiene vida independiente de sus propietarios es:",
    "opciones": [
      "Dualidad económica",
      "Entidad económica",
      "Negocio en marcha",
      "Consistencia"
    ],
    "correcta": 1
  },
  {
    "area": "Contabilidad Avanzada",
    "pregunta": "La balanza de comprobación tiene como finalidad:",
    "opciones": [
      "Calcular impuestos",
      "Verificar la igualdad de cargos y abonos",
      "Registrar depreciaciones",
      "Elaborar facturas"
    ],
    "correcta": 1
  },
  {
    "area": "Contabilidad Avanzada",
    "pregunta": "Una cuenta de gasto normalmente aumenta con:",
    "opciones": [
      "Cargos",
      "Abonos",
      "Transferencias",
      "Ajustes acreedores"
    ],
    "correcta": 0
  },
  {
    "area": "Contabilidad Avanzada",
    "pregunta": "El ISR es un impuesto que grava:",
    "opciones": [
      "El patrimonio",
      "Los inventarios",
      "Los ingresos o utilidades",
      "Los activos fijos INFORMÁTICA"
    ],
    "correcta": 2
  },
  {
    "area": "Informática",
    "pregunta": "La función principal de un sistema operativo es:",
    "opciones": [
      "Crear documentos",
      "Administrar recursos de hardware y software",
      "Elaborar bases de datos",
      "Diseñar páginas web"
    ],
    "correcta": 1
  },
  {
    "area": "Informática",
    "pregunta": "¿Cuál de los siguientes es un sistema operativo?",
    "opciones": [
      "Excel",
      "Word",
      "Linux",
      "Access"
    ],
    "correcta": 2
  },
  {
    "area": "Informática",
    "pregunta": "La memoria RAM se caracteriza por:",
    "opciones": [
      "Ser permanente",
      "Ser de sólo lectura",
      "Almacenar datos temporalmente",
      "Ser un dispositivo de entrada"
    ],
    "correcta": 2
  },
  {
    "area": "Informática",
    "pregunta": "¿Qué componente realiza la mayoría de los cálculos en una computadora?",
    "opciones": [
      "Disco duro",
      "Monitor",
      "CPU",
      "Impresora"
    ],
    "correcta": 2
  },
  {
    "area": "Informática",
    "pregunta": "En Excel, la fórmula para sumar un rango de celdas de A1 a A10 es:",
    "opciones": [
      "=SUM(A1+A10)",
      "= SUMA( A1:A10)",
      "= PROMEDIO( A1:A10)",
      "= CONTAR( A1:A10)"
    ],
    "correcta": 1
  },
  {
    "area": "Informática",
    "pregunta": "La función PROMEDIO en Excel permite:",
    "opciones": [
      "Contar registros",
      "Calcular la media aritmética",
      "Identificar errores",
      "Buscar datos"
    ],
    "correcta": 1
  },
  {
    "area": "Informática",
    "pregunta": "¿Qué símbolo identifica una referencia absoluta en Excel?",
    "opciones": [
      "&",
      "#",
      "$",
      "%"
    ],
    "correcta": 2
  },
  {
    "area": "Informática",
    "pregunta": "En Excel, la función SI se utiliza para:",
    "opciones": [
      "Crear gráficos",
      "Realizar evaluaciones lógicas",
      "Ordenar columnas",
      "Filtrar datos"
    ],
    "correcta": 1
  },
  {
    "area": "Informática",
    "pregunta": "Una base de datos está integrada por:",
    "opciones": [
      "Registros y campos",
      "Programas y carpetas",
      "Procesadores y memorias",
      "Archivos ejecutables"
    ],
    "correcta": 0
  },
  {
    "area": "Informática",
    "pregunta": "En una base de datos relacional, la clave primaria sirve para:",
    "opciones": [
      "Agrupar tablas",
      "Identificar de forma única cada registro",
      "Crear reportes",
      "Generar consultas"
    ],
    "correcta": 1
  },
  {
    "area": "Informática",
    "pregunta": "Microsoft Access es:",
    "opciones": [
      "Un sistema operativo",
      "Un navegador web",
      "Un gestor de bases de datos",
      "Un compilador"
    ],
    "correcta": 2
  },
  {
    "area": "Informática",
    "pregunta": "¿Qué significa URL?",
    "opciones": [
      "Universal Resource Link",
      "Uniform Resource Locator",
      "Unified Resource Locator",
      "Universal Route Location"
    ],
    "correcta": 1
  },
  {
    "area": "Informática",
    "pregunta": "El protocolo HTTP se utiliza para:",
    "opciones": [
      "Transferencia de archivos por correo",
      "Navegación web",
      "Videoconferencias",
      "Administración de impresoras"
    ],
    "correcta": 1
  },
  {
    "area": "Informática",
    "pregunta": "La función principal de un router es:",
    "opciones": [
      "Procesar textos",
      "Dirigir el tráfico entre redes",
      "Imprimir documentos",
      "Ejecutar programas"
    ],
    "correcta": 1
  },
  {
    "area": "Informática",
    "pregunta": "El malware es:",
    "opciones": [
      "Hardware externo",
      "Software educativo",
      "Software malicioso",
      "Lenguaje de programación"
    ],
    "correcta": 2
  },
  {
    "area": "Informática",
    "pregunta": "Una buena práctica de seguridad informática es:",
    "opciones": [
      "Compartir contraseñas con compañeros",
      "Desactivar antivirus",
      "Utilizar autenticación de dos factores",
      "Guardar contraseñas en documentos públicos"
    ],
    "correcta": 2
  },
  {
    "area": "Informática",
    "pregunta": "El almacenamiento en la nube permite:",
    "opciones": [
      "Eliminar la necesidad de Internet",
      "Guardar información en servidores remotos",
      "Incrementar la velocidad del CPU",
      "Evitar respaldos"
    ],
    "correcta": 1
  },
  {
    "area": "Informática",
    "pregunta": "¿Cuál de los siguientes es un dispositivo de entrada?",
    "opciones": [
      "Monitor",
      "Bocinas",
      "Teclado",
      "Proyector"
    ],
    "correcta": 2
  },
  {
    "area": "Informática",
    "pregunta": "¿Cuál de los siguientes es un dispositivo de salida?",
    "opciones": [
      "Ratón",
      "Escáner",
      "Teclado",
      "Impresora"
    ],
    "correcta": 3
  },
  {
    "area": "Informática",
    "pregunta": "La extensión predeterminada de un archivo moderno de Excel es:",
    "opciones": [
      ".docx",
      ". pptx",
      ".xlsx",
      ". txt EXAMEN COMPLETO FINALIZADO"
    ],
    "correcta": 2
  }
];
