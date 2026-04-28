# CLAUDE.md — Vector GOL PRO Landing Page

## Proyecto
Landing page de venta para "Vector GOL PRO", curso de ilustración digital de futbolistas creado por Fer Taboada. Se vende en Hotmart por $47 USD. Pago único, acceso de por vida, 7 días de garantía.

## Stack técnico
- React (Vite)
- CSS puro (archivos .css separados por componente)
- Framer Motion para animaciones
- JavaScript (NO TypeScript)
- NO Tailwind, NO Bootstrap, NO styled-components, NO inline styles

## Fuentes (ya están en /fonts/)
- Gilroy: Heavy (900), ExtraBold (800), Bold (700), Medium (500), Regular (400), Light (300)
- Quercus: Italic (400)
- Cargar con @font-face desde src/assets/fonts/

## Reglas tipográficas
- Gilroy para TODO el sitio
- Quercus Italic SOLO para 1 palabra dentro de un titular Gilroy (ej: "TRANSFORMA FÚTBOL EN *arte*")
- Titulares: mayúsculas, letter-spacing -0.02em, line-height 0.92-0.95
- Labels: mayúsculas, letter-spacing 0.18em, 12px, color naranja
- Escala: display clamp(60px,10vw,140px) | h1 clamp(40px,6.5vw,88px) | h2 clamp(28px,4vw,56px) | h3 clamp(18px,2.2vw,26px)

## Paleta de colores
- Negro (fondo): #161616
- Blanco (texto): #FFFFFF
- Naranja (acento): #EB5D37
- Gris oscuro (cards): #1C1C1C
- Gris borde: #2A2A2A
- Gris texto secundario: #777777
- Gris párrafos: #BBBBBB

## Reglas del naranja — NO NEGOCIABLES
- Botones CTA (fondo naranja, texto negro)
- Máximo 1 palabra por titular
- Labels superiores
- Cifras de impacto (+800, 14, $47)
- NUNCA fondo de sección completa
- NUNCA más de 2 elementos naranja por viewport

## Dirección de diseño
Inspirado en creativeapes.design y refractweb.com:
- Fondo negro puro, tipografía como protagonista
- Layouts asimétrcos: título grande izquierda / texto pequeño derecha (NO siempre 2 columnas, variar según contenido)
- Contenedores glassmorphism: rgba(255,255,255,0.04), border 1px rgba(255,255,255,0.08), backdrop-filter blur(12px)
- Animaciones de entrada al scroll: fade-in + slide-up con Framer Motion
- Imágenes arrancan en blanco y negro (grayscale 100%) y toman color al entrar en viewport
- Sin border-radius (todo 0px), sin sombras difusas, sin gradientes decorativos
- Alineación a la IZQUIERDA siempre. Nunca centrada (excepto CTAs)
- Mobile first. 80% del tráfico viene de Instagram
- Máximo 1 CTA por sección
- Texto decorativo de fondo: Gilroy 900, font-size enorme, opacity 0.03

## Botones
- CTA principal: fondo naranja #EB5D37, texto negro #161616, Gilroy Bold, uppercase, letter-spacing 0.08em, padding 18px 36px, sin border-radius
- Hover: translateY(-2px) + box-shadow 0 4px 0 blanco
- CTA secundario: fondo transparente, borde 1px #2A2A2A, texto blanco. Hover: borde naranja

## Estructura de componentes (orden en la página)
1. Navbar (sticky, transparente → negro con blur al scroll)
2. Hero
3. Problema (pain points)
4. AnguloIA (rompe objeciones sobre IA)
5. Curso (presentación del método T.O.P. y 6 módulos)
6. Transformacion (antes/después de alumnos)
7. Testimonios (video + capturas WhatsApp)
8. Historia (bio de Fer Taboada)
9. ParaQuien (es para ti si... / no es para ti si...)
10. Bonos (5 bonos con valor)
11. Precio (oferta y cierre)
12. FAQ (preguntas frecuentes)
13. Cierre (P.S. emocional)
14. Footer

---

## COPY DE VENTA POR SECCIÓN

### NAVBAR
- Logo: "VECTOR GOL PRO" (Gilroy Bold, 14px, uppercase, letter-spacing 0.1em)
- Botón: "QUIERO ENTRAR" (btn-cta pequeño)

### HERO
- Label: "MÁS DE 800 PERSONAS YA APRENDIERON CON ESTE MÉTODO"
- Título: "DIBUJA AL CRACK QUE QUIERAS. DESDE CERO. CON UN SISTEMA QUE FUNCIONA."
- Subtítulo: "Millones usan IA para generar imágenes en segundos. Muy pocos pueden crearlas trazo a trazo. Este curso te enseña a ser uno de esos pocos."
- Texto de apoyo: "Vector GOL PRO es el curso donde aprendes la técnica, el orden y la práctica para crear ilustraciones digitales de futbolistas. El mismo método que uso para trabajar con Real Madrid, Boca Juniors, New Balance y la Federación Peruana de Fútbol."
- CTA: "QUIERO APRENDER A DIBUJAR COMO UN PRO → $47 USD"
- Subtexto: "Pago único. Acceso de por vida. 7 días de garantía."
- Métricas: +800 alumnos | 14 años de experiencia | 6 módulos

### PROBLEMA
- Label: "TE IDENTIFICAS, ¿VERDAD?"
- Título: "EL FÚTBOL NO PERDONA LA PASIVIDAD"
- Pain points (en glass-cards):
  1. "Abres Illustrator con una idea clara. Pero cuando te enfrentas al lienzo en blanco, no sabes por dónde empezar."
  2. "Intentas hacer sombras y brillos pero todo se ve plano."
  3. "Los tonos de piel te quedan raros. Demasiado anaranjados. Demasiado grises. Nunca naturales."
  4. "Dibujas lento. Dudas en cada trazo. Y al final terminas abandonando."
- Cierre: "Lo que te falta no es talento. Lo que te falta es un método."

### ANGULO IA
- Label: "LA PREGUNTA QUE TODOS SE HACEN"
- Título: "PERO SI UNA IA PUEDE DIBUJAR EN UN CLIC, ¿PARA QUÉ APRENDER?"
- Copy: "¿Cuánto vale una comida de microondas vs. un plato hecho por un chef con sus manos? Ambos alimentan. Solo uno tiene valor real."
- Copy: "Con la IA pasa lo mismo. Cualquiera puede escribir un prompt y generar una imagen genérica en segundos. Pero crear una ilustración desde cero, con tu estilo, tu trazo, tu visión. Eso no lo reemplaza ninguna máquina."
- Copy: "En un mundo donde todos pueden generar, muy pocos pueden crear. Y tú vas a ser uno de esos pocos."

### CURSO
- Label: "EL MÉTODO T.O.P."
- Título: "TÉCNICA. ORDEN. PRÁCTICA."
- Subtítulo: "El sistema que desarrollé después de 14 años dibujando para clubes y marcas."
- Módulos (grid 3x2 en desktop, 1 columna mobile):
  - 01: "TÉCNICA Y ORDEN" — "Cómo pensar un dibujo antes de hacerlo. Trabajar por capas, agrupar, flujo limpio."
  - 02: "TRAZOS DEL CRACK" — "Manos al Illustrator. Creas el trazo completo con pluma y pincel."
  - 03: "SOMBRAS Y BRILLOS" — "Profundidad, volumen y realismo. Adiós a los dibujos planos."
  - 04: "COLOR Y DETALLES" — "Paleta de colores, tonos de piel naturales, efectos y detalles finales."
  - 05: "ILLUSTRATOR → PHOTOSHOP" — "Retoque final en Ps. ChatGPT para crear fondos creativos tipo grafiti."
  - 06: "BONOS ARTÍSTICOS" — "Recursos extra para seguir mejorando."
- CTA: "QUIERO EMPEZAR HOY → $47 USD"

### TRANSFORMACIÓN
- Label: "RESULTADOS REALES"
- Título: "ESTO PASA CUANDO DEJAS DE IMPROVISAR"
- Galería antes/después de alumnos (imágenes en B&N que toman color al scroll):
  - Omar Rodríguez 🇵🇪
  - Juan Manuel García 🇲🇽
  - Pedro Herrera 🇲🇽
  - Aarón Medina 🇪🇸
- Cierre: "De dibujos planos, sin sombras ni proceso. A composiciones con volumen, brillos y paleta definida."

### TESTIMONIOS
- Label: "NO ME CREAS A MÍ"
- Título: "ESCUCHA A QUIENES YA LO VIVIERON"
- Placeholder para testimonios en video + capturas de WhatsApp
- Citas de alumnos antes de entrar:
  - "Sería mi primera vez. He vectorizado cositas simples, pero quisiera hacer ilustraciones profesionales."
  - "Me falta técnica para terminar más rápido."
  - "Los colores de la piel nunca me quedan naturales."
- Cierre: "Todos entraron con esas dudas. Todos salieron dibujando."
- CTA: "QUIERO SER EL PRÓXIMO → $47 USD"

### HISTORIA
- Label: "¿QUIÉN TE ENSEÑA?"
- Título: "FER TABOADA"
- Palabra en Quercus: usar en "TRANSFORMA FÚTBOL EN *arte*" como tagline
- Copy:
  "Juego al fútbol desde los 8 años. Estuve a punto de ser profesional. Pasé por las reservas de Universitario de Deportes y la selección sub-17 de Perú."
  "Pero no llegó. Y lo dejé."
  "Me fui a España a estudiar Comunicaciones. Y ahí, en una clase, conocí un programa de diseño que me cambió la vida. Trabajé como director de arte en agencias de publicidad durante años."
  "En 2011 volví a Perú. Abrí mi propio estudio de diseño. Y lo cerré a los 8 meses. Porque ya no me gustaba lo que hacía."
  "Un día me pregunté: ¿qué es lo que más me gusta en la vida?"
  "La respuesta fue clara: fútbol y dibujar."
  "Hasta que un día Boca Juniors me contrató para hacer un dibujo de Juan Román Riquelme."
  "Poco después, Ronaldinho posteó en su Instagram un dibujo que hice de él. Y me etiquetó."
  "Hoy llevo 14 años creando arte para: Real Madrid. Boca Juniors. New Balance. Liverpool. Celta de Vigo. Espanyol. Powerade. Coca-Cola. Federación Peruana de Fútbol. Batistuta. Ronaldinho. Iniesta."

### PARA QUIÉN
- Label: "¿ESTE CURSO ES PARA TI?"
- Columna SÍ:
  - Eres diseñador gráfico y quieres especializarte en ilustración deportiva
  - Trabajas en creatividad y quieres sumar una habilidad de alto valor
  - No eres diseñador pero amas dibujar y quieres aprender en digital
  - Usas Ai o Ps pero no sabes cómo aplicarlos a una ilustración real
  - Quieres un proceso claro para no empezar de cero cada vez
  - Sueñas con trabajar para clubes, marcas o vender tu arte
- Columna NO:
  - Buscas soluciones mágicas sin práctica
  - No te interesa el fútbol ni el arte deportivo
  - Quieres que una IA haga el trabajo por ti
  - No estás dispuesto a invertir tiempo

### BONOS
- Label: "ADEMÁS DEL CURSO"
- Título: "RECIBE MÁS VALOR"
- Bono 1: Feedback personalizado en tu proyecto — Valor $80 USD
- Bono 2: Pack de pinceles profesionales para Illustrator — Valor $20 USD
- Bono 3: Comunidad privada de WhatsApp (40+ artistas activos)
- Bono 4: Pack de logos de marcas deportivas — Valor $15 USD
- Bono 5: Acceso a LoGOL (logol.fertaboada.com) — Logos, manuales de marca, fondos de pantalla
- CTA: "QUIERO TODO ESTO POR $47 USD →"

### PRECIO
- Label: "LA INVERSIÓN"
- Título: "EL PRECIO DE LLEGAR A LA ÉLITE"
- Valor total tachado: +$160 USD
- Precio real: $47 USD (grande, en naranja)
- Incluye: 6 módulos + 5 bonos + acceso de por vida + actualizaciones + 7 días de garantía
- Nota: "En algunos países Hotmart ofrece cuotas automáticamente."
- CTA: "QUIERO EMPEZAR AHORA → $47 USD"

### FAQ
- Label: "TIENES DUDAS"
- Título: "PREGUNTAS FRECUENTES"
- Preguntas:
  1. ¿Necesito saber dibujar? → No necesitas ser experto. Si te gusta dibujar, tienes lo básico.
  2. ¿Necesito ser diseñador gráfico? → No. Tengo alumnos ingenieros, abogados, contadores.
  3. ¿Qué programas necesito? → Adobe Illustrator y Adobe Photoshop.
  4. ¿Cuánto dura el curso? → Aprox. 5 horas de video. Acceso de por vida.
  5. ¿Puedo pagar en cuotas? → Depende del país. Hotmart lo ofrece automáticamente.
  6. ¿Para qué aprender si la IA dibuja por mí? → Una IA genera imágenes genéricas. Crear desde cero, con tu estilo, eso no lo replica una máquina.
  7. ¿Qué pasa si no me gusta? → 7 días de garantía. Si no es para ti, te devolvemos el dinero.
  8. ¿Solo aprendo a dibujar futbolistas? → El método T.O.P. aplica a cualquier ilustración.

### CIERRE
- Título: "HACE AÑOS YO ESTABA DONDE TÚ ESTÁS AHORA"
- Copy: "Amaba el fútbol. Amaba dibujar. Pero no sabía cómo unir las dos cosas."
- Copy: "Hoy dibujo para los clubes y marcas más grandes del mundo."
- Copy: "No te digo que vas a llegar al mismo lugar. Eso depende de ti."
- Copy: "Lo que sí te digo es que el camino existe. Y este curso es el primer paso."
- Copy: "La pregunta no es si puedes aprender. La pregunta es cuánto tiempo más vas a esperar."
- CTA: "EMPIEZO HOY → $47 USD"
- Firma: "Let's GOL ❤️⚽ — Fer Taboada"

---

## Notas técnicas
- Todos los CTAs linkan a: https://pay.hotmart.com/D99475807E
- Mostrar iconos de métodos de pago cerca de cada CTA
- Sticky CTA en mobile (botón flotante siempre visible)
- Barra de logos de marcas (Real Madrid, Boca, New Balance, etc.) como social proof
- Colores: negro #161616, naranja #EB5D37, blanco #FFFFFF
- Página debe cargar rápido. Comprimir imágenes. Sin scripts innecesarios.
- Link a LoGOL: logol.fertaboada.com
