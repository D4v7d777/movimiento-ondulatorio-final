function createSpread({ tag, sheet, title, subtitle, left, right }) {
  return String.raw`
    <div class="spread-content">
      <div class="spread-intro">
        <div>
          <div class="spread-topline">
            <span class="paper-badge">${tag}</span>
            <span class="spread-stamp">${sheet}</span>
          </div>
          <h3>${title}</h3>
          <p>${subtitle}</p>
        </div>
      </div>

      <div class="spread-layout">
        <section class="spread-page">
          <div class="page-inner">
            ${left}
          </div>
        </section>
        <div class="spread-gutter" aria-hidden="true"></div>
        <section class="spread-page">
          <div class="page-inner">
            ${right}
          </div>
        </section>
      </div>
    </div>
  `;
}

const modules = [
  {
    title: "Fundamentos de propagacion",
    sheet: "Hojas 2 y 3",
    pageIndex: 1,
    summary:
      "Explica que es una perturbacion, por que una onda transporta energia sin mover materia en bloque y como se clasifican las ondas.",
    bullets: [
      "Foco, medio, energia y amortiguamiento.",
      "Ondas transversales y longitudinales.",
      "Ondas mecanicas y electromagneticas."
    ]
  },
  {
    title: "Funcion de onda y pulsos",
    sheet: "Hojas 4 y 5",
    pageIndex: 3,
    summary:
      "Convierte la idea visual del PDF en ecuaciones: perfil inicial, pulsos hacia derecha o izquierda y forma armonica simple.",
    bullets: [
      "$\\psi(x,t)$ como magnitud dependiente de posicion y tiempo.",
      "$f(x-vt)$ y $f(x+vt)$.",
      "Amplitud, numero de propagacion y rapidez."
    ]
  },
  {
    title: "Longitud, periodo y fase",
    sheet: "Hojas 6 y 7",
    pageIndex: 5,
    summary:
      "Relaciona periodicidad espacial y temporal para llegar a $v = \\lambda f$, $\\omega = 2\\pi/T$ y $\\omega = kv$.",
    bullets: [
      "Longitud de onda y periodo.",
      "Frecuencia y frecuencia angular.",
      "Lectura fisica de cada parametro."
    ]
  },
  {
    title: "Interferencia y aplicaciones",
    sheet: "Hojas 8, 9 y 10",
    pageIndex: 7,
    summary:
      "Une el principio de superposicion con ondas estacionarias y con usos reales en sonido, luz, medicina y telecomunicaciones.",
    bullets: [
      "Interferencia constructiva y destructiva.",
      "Superposicion de armonicas.",
      "Aplicaciones y actividades finales."
    ]
  }
];

const labData = [
  {
    title: "Ondas transversales y longitudinales",
    short: "Clasificacion inicial",
    pageIndex: 2,
    description:
      "Compara la direccion de vibracion con la direccion de propagacion para distinguir los dos grandes tipos mecanicos.",
    path: "ondas-temas.html",
    tag: "Base de la carpeta"
  },
  {
    title: "Ondas armonicas",
    short: "Forma senoidal",
    pageIndex: 4,
    description:
      "Relaciona amplitud, numero de onda, frecuencia angular y fase con la grafica completa de una onda armonica viajera.",
    path: "ondas-armonicas.html",
    tag: "Base de la carpeta"
  },
  {
    title: "Ondas mecanicas vs electromagneticas",
    short: "Naturaleza del medio",
    pageIndex: 2,
    description:
      "Muestra por que algunas ondas requieren materia y otras pueden viajar en el vacio sin perder la idea de propagacion.",
    path: "ondas-em-mecanicas.html",
    tag: "Base de la carpeta"
  },
  {
    title: "Superposicion de ondas",
    short: "Interferencia visible",
    pageIndex: 7,
    description:
      "Suma dos ondas armonicas independientes para observar refuerzo, anulacion parcial y resultantes mas complejas.",
    path: "ondas-superposicion.html",
    tag: "Base de la carpeta"
  },
  {
    title: "Pulso viajero",
    short: "f(x - vt) y f(x + vt)",
    pageIndex: 3,
    description:
      "Permite disparar pulsos hacia ambos lados y verificar que el perfil puede conservarse mientras cambia su posicion.",
    path: "pulso-viajero.html",
    tag: "Nuevo laboratorio"
  },
  {
    title: "Ondas estacionarias",
    short: "Nodos y vientres",
    pageIndex: 7,
    description:
      "Superpone dos ondas de igual amplitud y frecuencia que viajan en sentidos opuestos para crear una onda estacionaria.",
    path: "ondas-estacionarias.html",
    tag: "Nuevo laboratorio"
  },
  {
    title: "Relacion v = lambda f",
    short: "Magnitudes conectadas",
    pageIndex: 5,
    description:
      "Explora como cambian longitud de onda, frecuencia y rapidez cuando se controla una magnitud y se observan las demas.",
    path: "relacion-vlf.html",
    tag: "Nuevo laboratorio"
  }
];

const sourcePages = [
  {
    image: "pdf_pages/page_01.jpg",
    title: "Portada del material",
    note: "Da la atmosfera de cuaderno y marca el tono visual que aqui se rehizo para web."
  },
  {
    image: "pdf_pages/page_02.jpg",
    title: "Definicion de perturbacion",
    note: "Introduce foco, propagacion y el papel del medio material."
  },
  {
    image: "pdf_pages/page_03.jpg",
    title: "Clasificacion de ondas",
    note: "Diferencia direccion de vibracion y naturaleza del medio."
  },
  {
    image: "pdf_pages/page_05.jpg",
    title: "Pulsos y direccion",
    note: "Presenta la fotografia del perfil y las formas $f(x-vt)$ y $f(x+vt)$."
  },
  {
    image: "pdf_pages/page_06.jpg",
    title: "Onda armonica",
    note: "Introduce la forma senoidal y el numero de propagacion."
  },
  {
    image: "pdf_pages/page_10.jpg",
    title: "Superposicion",
    note: "Cierra con interferencia y suma algebraica de elongaciones."
  }
];

const notebookPages = [
  {
    tab: "Mapa",
    label: "Hoja 1",
    title: "Panorama general",
    html: createSpread({
      tag: "Apertura del cuaderno",
      sheet: "Hoja 1",
      title: "Como leer el movimiento ondulatorio sin perder la intuicion",
      subtitle:
        "El PDF de esta carpeta organiza el tema como libreta. Aqui esa estructura se amplifica con explicaciones mas largas, laboratorios y un sistema de navegacion mas limpio.",
      left: String.raw`
        <article class="note-card">
          <h4>Que hace este cuaderno</h4>
          <p class="page-copy">
            Une la presentacion original del PDF con una ruta mas completa: primero aparece la idea de perturbacion,
            luego la clasificacion de ondas, despues la descripcion matematica, la onda armonica y finalmente la superposicion
            con varias aplicaciones reales.
          </p>
        </article>

        <div class="info-grid">
          <article class="info-tile">
            <strong>Base del PDF</strong>
            <p>Perturbacion, foco, clasificacion, funcion de onda, armonicas y superposicion.</p>
          </article>
          <article class="info-tile">
            <strong>Extension agregada</strong>
            <p>Lectura fisica de formulas, ejemplos, interferencia, estacionarias y aplicaciones.</p>
          </article>
        </div>

        <section class="page-section">
          <h4>Ruta sugerida</h4>
          <ol class="step-list">
            <li>Ubica que significa una onda en un medio real.</li>
            <li>Relaciona dibujos con la variable $\psi(x,t)$.</li>
            <li>Interpreta $A$, $k$, $\lambda$, $T$, $f$ y $\omega$.</li>
            <li>Observa como la suma de ondas crea patrones nuevos.</li>
          </ol>
        </section>

        <article class="quote-card">
          <h4>Idea guia</h4>
          <p class="page-quote">
            Una onda no es un objeto aislado: es un patron que se desplaza y reorganiza energia en el espacio y en el tiempo.
          </p>
        </article>
      `,
      right: String.raw`
        <figure class="figure-card">
          <h4>Portada visual del proyecto</h4>
          <img src="assets/images/portada-ondas.svg" alt="Portada visual del movimiento ondulatorio">
          <p class="caption">
            Esta ilustracion resume lo que vas a ver: cuaderno, ecuaciones, ondas de distintos tipos y una entrada mas inmersiva.
          </p>
        </figure>

        <article class="note-card">
          <h4>Conceptos eje</h4>
          <ul class="bullet-list">
            <li>Perturbacion inicial y foco.</li>
            <li>Propagacion con o sin medio material.</li>
            <li>Periodicidad espacial y temporal.</li>
            <li>Interferencia entre ondas compatibles.</li>
          </ul>
        </article>

        <article class="formula-card">
          <h4>Mapa minimo de formulas</h4>
          <div class="math-display">$$\psi(x,t)$$</div>
          <div class="math-display">$$v = \lambda f$$</div>
          <div class="math-display">$$\omega = kv$$</div>
          <div class="math-display">$$\psi_{\text{total}} = \sum_i \psi_i$$</div>
        </article>
      `
    })
  },
  {
    tab: "Propagacion",
    label: "Hoja 2",
    title: "Perturbacion y foco",
    html: createSpread({
      tag: "Fundamento fisico",
      sheet: "Hoja 2",
      title: "Toda onda empieza como una perturbacion del equilibrio",
      subtitle:
        "El material original explica que si una particula de un medio se aparta de su posicion de equilibrio, esa alteracion puede transmitirse a las vecinas. Esa transmision es la propagacion.",
      left: String.raw`
        <section class="page-section">
          <h4>Definicion operativa</h4>
          <p>
            Si en un medio material una particula se desplaza de su posicion de equilibrio, puede iniciar una cadena de respuestas
            locales. El lugar inicial recibe el nombre de <span class="inline-highlight">foco</span> y el proceso completo
            se reconoce como propagacion de una perturbacion.
          </p>
        </section>

        <article class="note-card">
          <h4>Lo importante no es la particula aislada</h4>
          <p class="page-note">
            En la mayoria de las ondas no viaja la materia en bloque. Lo que se organiza y avanza es el estado de vibracion,
            presion, elongacion o campo asociado a esa perturbacion.
          </p>
        </article>

        <div class="info-grid">
          <article class="info-tile">
            <strong>Foco</strong>
            <p>Punto o region donde nace la perturbacion inicial.</p>
          </article>
          <article class="info-tile">
            <strong>Medio</strong>
            <p>Sistema que permite la transmision entre particulas o elementos vecinos.</p>
          </article>
        </div>

        <article class="quote-card">
          <h4>Conclusiones cortas</h4>
          <ul class="bullet-list">
            <li>Una onda describe cambio propagado.</li>
            <li>La intensidad puede disminuir con distancia o amortiguamiento.</li>
            <li>El foco vibra primero, luego el entorno responde.</li>
          </ul>
        </article>
      `,
      right: String.raw`
        <figure class="figure-card">
          <h4>Representacion de un pulso inicial</h4>
          <img src="assets/images/pulso-viajero.svg" alt="Pulso viajero en una cuerda">
          <p class="caption">
            Sirve para imaginar un caso simple: una deformacion localizada que se mueve sin perder por completo su forma.
          </p>
        </figure>

        <article class="table-card">
          <h4>Ejemplos de perturbacion segun el sistema</h4>
          <table class="paper-table">
            <thead>
              <tr>
                <th>Sistema</th>
                <th>Perturbacion</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Cuerda</td>
                <td>Elongacion transversal respecto a la posicion inicial.</td>
              </tr>
              <tr>
                <td>Aire</td>
                <td>Compresiones y rarefacciones de presion.</td>
              </tr>
              <tr>
                <td>Agua</td>
                <td>Desplazamiento local de la superficie.</td>
              </tr>
            </tbody>
          </table>
        </article>

        <article class="formula-card">
          <h4>Lectura fisica minima</h4>
          <p class="page-copy">
            Onda = perturbacion + medio + mecanismo de transferencia de energia.
          </p>
        </article>
      `
    })
  },
  {
    tab: "Clasificacion",
    label: "Hoja 3",
    title: "Tipos de ondas",
    html: createSpread({
      tag: "Clasificacion",
      sheet: "Hoja 3",
      title: "Las ondas se ordenan por como vibran y por donde pueden viajar",
      subtitle:
        "El PDF divide la clasificacion en dos criterios. Esa organizacion es muy util porque evita mezclar direccion de vibracion con la naturaleza del medio.",
      left: String.raw`
        <section class="page-section">
          <h4>Ondas transversales</h4>
          <p>
            En ellas la perturbacion del medio ocurre <span class="inline-highlight">perpendicular</span> a la direccion
            de propagacion. Una cuerda tensada es el ejemplo mas directo para iniciar el tema.
          </p>
        </section>

        <section class="page-section">
          <h4>Ondas longitudinales</h4>
          <p>
            Las particulas vibran en direccion <span class="inline-highlight">paralela</span> al avance. El sonido en el aire
            se entiende asi, mediante compresiones y rarefacciones que se propagan.
          </p>
        </section>

        <div class="info-grid">
          <article class="info-tile">
            <strong>Pregunta clave</strong>
            <p>¿La vibracion apunta igual que el avance o apunta atravesandolo?</p>
          </article>
          <article class="info-tile">
            <strong>Observacion util</strong>
            <p>Una misma idea matematica puede describir ondas de ambos tipos.</p>
          </article>
        </div>
      `,
      right: String.raw`
        <figure class="figure-card">
          <h4>Resumen visual de la clasificacion</h4>
          <img src="assets/images/clasificacion-ondas.svg" alt="Clasificacion visual de ondas">
          <p class="caption">
            La comparacion entre direccion de vibracion y naturaleza del medio permite ordenar casi todo el tema.
          </p>
        </figure>

        <article class="note-card">
          <h4>Ondas mecanicas y electromagneticas</h4>
          <ul class="bullet-list">
            <li>Mecanicas: necesitan un medio material para propagarse.</li>
            <li>Electromagneticas: pueden viajar en el vacio.</li>
            <li>El sonido es mecanico; la luz visible es electromagnetica.</li>
            <li>La diferencia no impide describirlas con ideas periodicas parecidas.</li>
          </ul>
        </article>

        <article class="quote-card">
          <h4>Lectura rapida</h4>
          <p class="page-quote">
            Una clasificacion buena ahorra errores: no es lo mismo preguntar "como vibra" que preguntar "que necesita para propagarse".
          </p>
        </article>
      `
    })
  },
  {
    tab: "Funcion",
    label: "Hoja 4",
    title: "Funcion de onda",
    html: createSpread({
      tag: "Modelo matematico",
      sheet: "Hoja 4",
      title: "La perturbacion se vuelve una funcion de posicion y tiempo",
      subtitle:
        "Cuando la forma de la onda se expresa con una variable como $\\psi(x,t)$, el movimiento ondulatorio deja de ser solo un dibujo y se transforma en un objeto calculable.",
      left: String.raw`
        <figure class="figure-card">
          <h4>Pulso con perfil conservado</h4>
          <img src="assets/images/pulso-viajero.svg" alt="Pulso con direccion de propagacion">
          <p class="caption">
            El PDF usa esta idea para explicar que una "fotografia" de la onda en un instante permite fijar su perfil inicial.
          </p>
        </figure>

        <article class="formula-card">
          <h4>Primera idea</h4>
          <div class="math-display">$$\psi = f(x,t)$$</div>
          <p class="page-copy">
            La magnitud perturbada depende de donde miro y de en que instante lo hago.
          </p>
        </article>

        <article class="note-card">
          <h4>Fotografia en $t = 0$</h4>
          <div class="math-display">$$\psi(x,0) = f(x)$$</div>
          <p class="page-note">
            Esa foto inicial sirve como plantilla para reconstruir el movimiento posterior cuando la perturbacion avanza.
          </p>
        </article>
      `,
      right: String.raw`
        <article class="formula-card">
          <h4>Si el pulso viaja a la derecha</h4>
          <div class="math-display">$$\psi(x,t) = f(x - vt)$$</div>
          <p class="page-copy">
            El signo menos indica que para encontrar el mismo punto del perfil debo compensar con una traslacion hacia la derecha.
          </p>
        </article>

        <article class="formula-card">
          <h4>Si el pulso viaja a la izquierda</h4>
          <div class="math-display">$$\psi(x,t) = f(x + vt)$$</div>
          <p class="page-copy">
            El signo cambia porque ahora la forma avanza hacia valores menores de $x$.
          </p>
        </article>

        <article class="note-card">
          <h4>Idea fisica de los signos</h4>
          <ul class="bullet-list">
            <li>La forma puede mantenerse y solo cambiar de posicion.</li>
            <li>La rapidez $v$ controla cuan rapido se traslada el perfil.</li>
            <li>Las expresiones no dicen todo sobre el medio, pero si sobre el desplazamiento del patron.</li>
          </ul>
        </article>
      `
    })
  },
  {
    tab: "Armonica",
    label: "Hoja 5",
    title: "Onda armonica",
    html: createSpread({
      tag: "Perfil senoidal",
      sheet: "Hoja 5",
      title: "La onda armonica simple es el modelo base para casi todo el resto",
      subtitle:
        "El material original pasa del pulso general a una forma especial: la senoidal. Esa decision es poderosa porque permite medir periodicidad con total claridad.",
      left: String.raw`
        <article class="formula-card">
          <h4>Perfil inicial senoidal</h4>
          <div class="math-display">$$\psi(x) = A \sin(kx)$$</div>
          <p class="page-copy">
            Aqui $A$ marca la amplitud maxima y $k$ es el numero de propagacion, ligado a cuan rapido cambia la fase con la posicion.
          </p>
        </article>

        <article class="formula-card">
          <h4>Version viajera</h4>
          <div class="math-display">$$\psi(x,t) = A \sin[k(x - vt)]$$</div>
          <p class="page-copy">
            Solo hay que reemplazar $x$ por $x - vt$ para mover el perfil senoidal hacia la derecha con rapidez constante.
          </p>
        </article>

        <div class="info-grid">
          <article class="info-tile">
            <strong>Amplitud $A$</strong>
            <p>Valor maximo de la perturbacion respecto al equilibrio.</p>
          </article>
          <article class="info-tile">
            <strong>Numero de onda $k$</strong>
            <p>Cuantifica el cambio espacial de fase y se conecta con $\lambda$.</p>
          </article>
        </div>
      `,
      right: String.raw`
        <figure class="figure-card">
          <h4>Lectura visual de una armonica</h4>
          <img src="assets/images/onda-armonica.svg" alt="Onda armonica con amplitud y longitud de onda">
          <p class="caption">
            El lenguaje del grafico vuelve visibles dos ideas centrales: amplitud vertical y repeticion espacial.
          </p>
        </figure>

        <article class="note-card">
          <h4>Por que es tan importante</h4>
          <ul class="bullet-list">
            <li>Es la forma elemental de muchas vibraciones periodicas.</li>
            <li>Permite construir ondas mas complejas por superposicion.</li>
            <li>Conecta de manera natural el analisis grafico con el algebraico.</li>
          </ul>
        </article>

        <article class="quote-card">
          <h4>Lectura corta</h4>
          <p class="page-quote">
            Entender una armonica simple es como aprender el alfabeto del movimiento ondulatorio.
          </p>
        </article>
      `
    })
  },
  {
    tab: "Lambda y T",
    label: "Hoja 6",
    title: "Longitud, periodo y rapidez",
    html: createSpread({
      tag: "Periodicidad",
      sheet: "Hoja 6",
      title: "La onda repite su forma en el espacio y en el tiempo",
      subtitle:
        "En una armonica aparecen dos repeticiones distintas: una espacial, asociada a $\\lambda$, y otra temporal, asociada a $T$. Del cruce entre ambas sale la rapidez.",
      left: String.raw`
        <article class="formula-card">
          <h4>Longitud de onda</h4>
          <div class="math-display">$$\psi(x,t) = \psi(x + \lambda, t)$$</div>
          <div class="math-display">$$\lambda = \frac{2\pi}{k}$$</div>
          <p class="page-copy">
            $\lambda$ es el periodo espacial. Mide la distancia minima para encontrar de nuevo el mismo estado de fase.
          </p>
        </article>

        <article class="note-card">
          <h4>Como leerla</h4>
          <ul class="bullet-list">
            <li>Se puede medir entre crestas consecutivas.</li>
            <li>Tambien entre valles consecutivos o entre dos puntos equivalentes de fase.</li>
            <li>Si $k$ crece, la onda se "aprieta" y $\lambda$ disminuye.</li>
          </ul>
        </article>
      `,
      right: String.raw`
        <article class="formula-card">
          <h4>Periodo temporal y frecuencia</h4>
          <div class="math-display">$$\psi(x,t) = \psi(x, t + T)$$</div>
          <div class="math-display">$$f = \frac{1}{T}$$</div>
          <div class="math-display">$$v = \frac{\lambda}{T} = \lambda f$$</div>
          <p class="page-copy">
            $T$ es el tiempo que tarda un ciclo completo en pasar por un punto fijo; $f$ dice cuantos ciclos ocurren por segundo.
          </p>
        </article>

        <article class="table-card">
          <h4>Ejemplo rapido</h4>
          <table class="paper-table">
            <thead>
              <tr>
                <th>Dato</th>
                <th>Valor</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>$\lambda$</td>
                <td>2.0 m</td>
              </tr>
              <tr>
                <td>$f$</td>
                <td>5 Hz</td>
              </tr>
              <tr>
                <td>$v$</td>
                <td>$10\ \text{m/s}$</td>
              </tr>
            </tbody>
          </table>
        </article>
      `
    })
  },
  {
    tab: "Fase",
    label: "Hoja 7",
    title: "Frecuencia angular y fase",
    html: createSpread({
      tag: "Forma general",
      sheet: "Hoja 7",
      title: "La fase organiza la repeticion y la frecuencia angular acelera la lectura",
      subtitle:
        "Cuando el PDF define $\\omega$, se gana una escritura mas compacta para las ondas armonicas. Ademas aparece la idea de fase, indispensable para comparar dos ondas.",
      left: String.raw`
        <article class="formula-card">
          <h4>Frecuencia angular</h4>
          <div class="math-display">$$\omega = \frac{2\pi}{T}$$</div>
          <div class="math-display">$$\omega = kv$$</div>
          <p class="page-copy">
            $\omega$ mide la rapidez con la que cambia la fase en el tiempo. Sus unidades son radianes por segundo.
          </p>
        </article>

        <article class="formula-card">
          <h4>Escritura compacta</h4>
          <div class="math-display">$$\psi(x,t) = A \sin(kx - \omega t)$$</div>
          <div class="math-display">$$\psi(x,t) = A \sin(kx + \omega t)$$</div>
          <p class="page-copy">
            El signo menos corresponde al avance hacia la derecha; el signo mas, al avance hacia la izquierda.
          </p>
        </article>
      `,
      right: String.raw`
        <article class="note-card">
          <h4>¿Que hace la fase?</h4>
          <p class="page-note">
            La fase indica en que punto del ciclo se encuentra la onda. Dos ondas con igual amplitud y frecuencia pueden no coincidir
            si una esta adelantada o retrasada respecto a la otra.
          </p>
        </article>

        <article class="formula-card">
          <h4>Con fase inicial</h4>
          <div class="math-display">$$\psi(x,t) = A \sin(kx - \omega t + \phi)$$</div>
          <p class="page-copy">
            $\phi$ desplaza horizontalmente la forma sin cambiar ni su amplitud ni su periodicidad.
          </p>
        </article>

        <article class="table-card">
          <h4>Lectura de parametros</h4>
          <table class="paper-table">
            <thead>
              <tr>
                <th>Simbolo</th>
                <th>Idea fisica</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>$A$</td>
                <td>Tamano maximo de la perturbacion.</td>
              </tr>
              <tr>
                <td>$k$</td>
                <td>Ritmo espacial de cambio de fase.</td>
              </tr>
              <tr>
                <td>$\omega$</td>
                <td>Ritmo temporal de cambio de fase.</td>
              </tr>
              <tr>
                <td>$\phi$</td>
                <td>Desfase inicial entre formas equivalentes.</td>
              </tr>
            </tbody>
          </table>
        </article>
      `
    })
  },
  {
    tab: "Interferencia",
    label: "Hoja 8",
    title: "Superposicion e interferencia",
    html: createSpread({
      tag: "Combinacion de ondas",
      sheet: "Hoja 8",
      title: "Las ondas pueden sumarse sin perder su identidad matematica",
      subtitle:
        "El principio de superposicion del material base permite ir mas alla de la armonica sola. La suma de dos ondas genera refuerzo, cancelacion parcial y patrones estacionarios.",
      left: String.raw`
        <figure class="figure-card">
          <h4>Dos ondas y una resultante</h4>
          <img src="assets/images/superposicion-ondas.svg" alt="Superposicion visual de dos ondas">
          <p class="caption">
            En cada punto la elongacion total es la suma algebraica de las elongaciones individuales.
          </p>
        </figure>

        <article class="formula-card">
          <h4>Principio de superposicion</h4>
          <div class="math-display">$$\psi_{\text{total}}(x,t) = \sum_i \psi_i(x,t)$$</div>
          <p class="page-copy">
            Mientras el sistema se mantenga en el regimen donde la suma lineal sea valida, cada onda actua como si las otras no existieran y la resultante aparece al final.
          </p>
        </article>
      `,
      right: String.raw`
        <article class="note-card">
          <h4>Interferencia constructiva y destructiva</h4>
          <ul class="bullet-list">
            <li>Constructiva: las fases coinciden y la amplitud resultante crece.</li>
            <li>Destructiva: las fases se oponen y la amplitud resultante disminuye.</li>
            <li>Parcial: casi todo lo real ocurre entre esos dos extremos.</li>
          </ul>
        </article>

        <article class="formula-card">
          <h4>Extension: onda estacionaria</h4>
          <div class="math-display">$$\psi(x,t) = 2A\sin(kx)\cos(\omega t)$$</div>
          <p class="page-copy">
            Aparece al sumar dos ondas armonicas iguales que viajan en sentidos opuestos. Surgen nodos y vientres fijos en el espacio.
          </p>
        </article>

        <article class="quote-card">
          <h4>Clave didactica</h4>
          <p class="page-quote">
            La superposicion explica por que la naturaleza produce ondas mucho mas ricas que una sola senoide aislada.
          </p>
        </article>
      `
    })
  },
  {
    tab: "Aplicaciones",
    label: "Hoja 9",
    title: "Usos y fenomenos reales",
    html: createSpread({
      tag: "Del cuaderno al mundo",
      sheet: "Hoja 9",
      title: "El movimiento ondulatorio aparece en sonido, luz, musica, medicina y telecomunicaciones",
      subtitle:
        "La teoria vale porque permite explicar sistemas muy distintos con una misma columna matematica: repeticion, propagacion, fase, energia e interferencia.",
      left: String.raw`
        <figure class="figure-card">
          <h4>Aplicaciones mas visibles</h4>
          <img src="assets/images/aplicaciones-ondas.svg" alt="Aplicaciones del movimiento ondulatorio">
          <p class="caption">
            Sonido, luz, agua, vibraciones mecanicas y ondas electromagneticas pueden analizarse con relaciones parecidas.
          </p>
        </figure>

        <article class="note-card">
          <h4>Casos clasicos</h4>
          <ul class="bullet-list">
            <li>Acustica: tono, timbre, resonancia y propagacion del sonido.</li>
            <li>Optica: interferencia, difraccion y comportamiento de la luz.</li>
            <li>Instrumentos: modos normales y ondas estacionarias en cuerdas o tubos.</li>
          </ul>
        </article>
      `,
      right: String.raw`
        <div class="callout-grid">
          <article class="info-tile">
            <strong>Medicina</strong>
            <p>Ecografias y tecnicas de imagen usan propagacion e interaccion de ondas.</p>
          </article>
          <article class="info-tile">
            <strong>Telecomunicaciones</strong>
            <p>Radio, wifi y otras senales dependen del manejo de ondas electromagneticas.</p>
          </article>
          <article class="info-tile">
            <strong>Geofisica</strong>
            <p>Las ondas sismicas permiten inferir propiedades internas del planeta.</p>
          </article>
          <article class="info-tile">
            <strong>Ingenieria</strong>
            <p>Controlar vibraciones evita fatiga, ruido y fallos estructurales.</p>
          </article>
        </div>

        <article class="quote-card">
          <h4>Idea final de esta hoja</h4>
          <p class="page-quote">
            Cambia el medio, cambia la magnitud fisica, pero la logica ondulatoria sigue reconociendose.
          </p>
        </article>
      `
    })
  },
  {
    tab: "Cierre",
    label: "Hoja 10",
    title: "Actividades y sintesis",
    html: createSpread({
      tag: "Hoja de trabajo",
      sheet: "Hoja 10",
      title: "Sintetiza la teoria y luego compruebala con los laboratorios",
      subtitle:
        "Esta ultima hoja deja preguntas y recorridos para que el tema no se quede en lectura pasiva. La idea es pasar del cuaderno a la observacion interactiva.",
      left: String.raw`
        <div class="activity-grid">
          <article class="activity-card">
            <h4>Pregunta conceptual</h4>
            <p class="page-copy">
              Explica con tus palabras por que una onda transporta energia sin que la materia se desplace con ella en bloque.
            </p>
          </article>
          <article class="activity-card">
            <h4>Calculo corto</h4>
            <p class="page-copy">
              Si $\lambda = 0.8\ \text{m}$ y $f = 12\ \text{Hz}$, calcula la rapidez y describe el significado del resultado.
            </p>
          </article>
          <article class="activity-card">
            <h4>Comparacion</h4>
            <p class="page-copy">
              Distingue un ejemplo real de onda longitudinal y otro de onda transversal. Explica por que pertenecen a cada clase.
            </p>
          </article>
          <article class="activity-card">
            <h4>Interferencia</h4>
            <p class="page-copy">
              Observa el laboratorio de superposicion y describe cuando aparece refuerzo y cuando aparece anulacion parcial.
            </p>
          </article>
        </div>
      `,
      right: String.raw`
        <article class="note-card">
          <h4>Checklist de dominio</h4>
          <ul class="bullet-list">
            <li>Puedes definir perturbacion, foco y propagacion.</li>
            <li>Puedes leer $\psi(x,t)$ como variable fisica en espacio y tiempo.</li>
            <li>Sabes usar $\lambda$, $T$, $f$ y $v$ sin confundirlas.</li>
            <li>Reconoces el papel de $\omega$ y de la fase.</li>
            <li>Entiendes por que la superposicion produce interferencia.</li>
          </ul>
        </article>

        <article class="formula-card">
          <h4>Ruta recomendada con laboratorios</h4>
          <ol class="step-list">
            <li>Abre <strong>Pulso viajero</strong> para consolidar $f(x-vt)$ y $f(x+vt)$.</li>
            <li>Abre <strong>Ondas armonicas</strong> para variar $A$, $k$ y $\omega$.</li>
            <li>Abre <strong>Relacion $v = \lambda f$</strong> para ver la dependencia directa.</li>
            <li>Abre <strong>Superposicion</strong> y <strong>Ondas estacionarias</strong> para cerrar el tema.</li>
          </ol>
        </article>

        <article class="quote-card">
          <h4>Cierre del cuaderno</h4>
          <p class="page-quote">
            El movimiento ondulatorio parece variado en sus ejemplos, pero se vuelve coherente cuando se mira como un mismo lenguaje de repeticion y propagacion.
          </p>
        </article>
      `
    })
  }
];

const chatArt = {
  assistant: "chat bot imagenes/ai_assistant.png"
};

const scientists = {
  newton: {
    name: "Isaac Newton",
    image: "chat bot imagenes/isaac newton.png",
    color: "#5fdcf7",
    summary: "Mecanica del medio, vibracion y orden matematico.",
    quote: "\"Entender una onda exige mirar como se transmite la fuerza a traves del medio.\"",
    welcome:
      "Soy Isaac Newton. Puedo leer este cuaderno desde la perturbacion, el medio material, la vibracion y la parte mecanica del movimiento ondulatorio.",
    prompt:
      "Eres Isaac Newton. Responde en espanol, en primera persona, con tono riguroso y claro. Explica el movimiento ondulatorio desde la mecanica, la vibracion, el medio y las relaciones matematicas."
  },
  hertz: {
    name: "Heinrich Hertz",
    image: "chat bot imagenes/Heinrich Hertz.png",
    color: "#74f4a3",
    summary: "Frecuencia, oscilacion y lectura experimental.",
    quote: "\"Una relacion ondulatoria se domina cuando puede medirse y repetirse.\"",
    welcome:
      "Soy Heinrich Hertz. Si la pregunta toca frecuencia, periodo, rapidez, oscilacion o laboratorio, puedo responderla con enfoque experimental.",
    prompt:
      "Eres Heinrich Hertz. Responde en espanol, en primera persona, con enfoque experimental, directo y tecnico. Prioriza medicion, frecuencia, oscilacion, rapidez de propagacion y verificaciones."
  },
  einstein: {
    name: "Albert Einstein",
    image: "chat bot imagenes/Albert Einstein.png",
    color: "#c998ff",
    summary: "Intuicion fisica, fase y conexiones conceptuales.",
    quote: "\"La mejor explicacion es la que aclara la idea sin matar su profundidad.\"",
    welcome:
      "Soy Albert Einstein. Puedo explicar este tema con analogias claras para que la relacion entre propagacion, fase y energia se vuelva intuitiva.",
    prompt:
      "Eres Albert Einstein. Responde en espanol, en primera persona, con tono claro, brillante y fisicamente intuitivo. Usa analogias utiles sin perder rigor."
  },
  curie: {
    name: "Marie Curie",
    image: "chat bot imagenes/Marie Curie.png",
    color: "#ff8bb0",
    summary: "Disciplina experimental, interferencia y aplicaciones reales.",
    quote: "\"Comprender mejor un fenomeno permite observarlo y usarlo con mas precision.\"",
    welcome:
      "Soy Marie Curie. Si quieres una explicacion firme, ordenada y conectada con laboratorio y aplicaciones, puedo ayudarte.",
    prompt:
      "Eres Marie Curie. Responde en espanol, en primera persona, con firmeza, precision experimental y claridad. Relaciona teoria, observacion y aplicaciones del movimiento ondulatorio."
  }
};

const knowledgeBase = [
  {
    title: "perturbacion y foco",
    pageIndex: 1,
    keywords: ["perturbacion", "foco", "medio", "propagacion", "equilibrio"],
    answer:
      "Una onda nace cuando un sistema se aparta de su equilibrio. El foco es la region donde empieza esa alteracion y la propagacion describe como el patron de perturbacion se transmite al resto del medio."
  },
  {
    title: "energia sin mover materia",
    pageIndex: 1,
    keywords: ["energia", "materia", "transporta", "transporta energia", "particulas"],
    answer:
      "En muchas ondas lo que avanza es el estado de vibracion o presion, no la materia en bloque. Por eso una onda puede transportar energia mientras las particulas solo oscilan alrededor de posiciones medias."
  },
  {
    title: "ondas transversales y longitudinales",
    pageIndex: 2,
    keywords: ["transversal", "longitudinal", "direccion de vibracion", "direccion de propagacion"],
    answer:
      "Una onda transversal vibra perpendicularmente al avance; una longitudinal vibra paralelamente. Esa es la primera gran clasificacion del tema."
  },
  {
    title: "ondas mecanicas y electromagneticas",
    pageIndex: 2,
    keywords: ["mecanicas", "electromagneticas", "vacio", "medio material", "luz", "sonido"],
    answer:
      "Las mecanicas necesitan materia para propagarse, como el sonido o una cuerda; las electromagneticas pueden viajar en el vacio, como la luz o las ondas de radio."
  },
  {
    title: "funcion de onda",
    pageIndex: 3,
    keywords: ["psi", "funcion de onda", "f x t", "posicion y tiempo", "psi x t"],
    answer:
      "La funcion de onda psi(x,t) describe la magnitud perturbada como dependencia simultanea de posicion y tiempo. Eso permite pasar del dibujo a la prediccion matematica."
  },
  {
    title: "pulso a derecha o izquierda",
    pageIndex: 3,
    keywords: ["x-vt", "x+vt", "derecha", "izquierda", "pulso viajero"],
    answer:
      "Un perfil que viaja a la derecha suele escribirse como f(x-vt); si viaja a la izquierda, como f(x+vt). El cambio de signo refleja el sentido del desplazamiento."
  },
  {
    title: "onda armonica",
    pageIndex: 4,
    keywords: ["armonicas", "seno", "amplitud", "numero de propagacion", "k", "A"],
    answer:
      "La onda armonica usa un perfil senoidal. La amplitud A fija la perturbacion maxima y el numero de onda k controla la periodicidad espacial."
  },
  {
    title: "longitud de onda y periodo",
    pageIndex: 5,
    keywords: ["lambda", "longitud de onda", "periodo", "frecuencia", "v=lambda f", "v = lambda f"],
    answer:
      "La longitud de onda lambda es el periodo espacial; el periodo T es el tiempo de un ciclo. De ambos sale v = lambda f con f = 1/T."
  },
  {
    title: "frecuencia angular y fase",
    pageIndex: 6,
    keywords: ["omega", "frecuencia angular", "fase", "phi", "omega=kv"],
    answer:
      "La frecuencia angular omega = 2pi/T compacta la descripcion temporal. La fase indica en que punto del ciclo esta la onda y permite comparar adelantos o retrasos."
  },
  {
    title: "superposicion",
    pageIndex: 7,
    keywords: ["superposicion", "interferencia", "resultante", "constructiva", "destructiva"],
    answer:
      "La superposicion afirma que la elongacion total es la suma de las elongaciones individuales. De ahi nacen la interferencia constructiva, destructiva y parcial."
  },
  {
    title: "onda estacionaria",
    pageIndex: 7,
    keywords: ["estacionaria", "nodos", "vientres", "dos ondas opuestas"],
    answer:
      "Una onda estacionaria aparece al superponer dos ondas iguales que viajan en sentidos opuestos. El resultado muestra nodos y vientres fijos en el espacio."
  },
  {
    title: "aplicaciones",
    pageIndex: 8,
    keywords: ["aplicaciones", "sonido", "luz", "medicina", "telecomunicaciones", "sismos"],
    answer:
      "El movimiento ondulatorio explica sonido, luz, imagen medica, vibraciones de instrumentos, telecomunicaciones y propagacion sismica. Cambia el medio, pero la logica matematica sigue viva."
  }
];

const availableThemes = ["dark", "light", "forest", "sunset", "ocean", "neon", "aurora"];
const storedScientist = localStorage.getItem("mov_ondas_scientist");
const fallbackApiKey = localStorage.getItem("mov_ondas_chat_api_key") || localStorage.getItem("physics_api_key") || "";
const fallbackModel = localStorage.getItem("mov_ondas_chat_model") || localStorage.getItem("physics_api_model") || "gpt-4o-mini";
const videoGuideUrl = "https://youtu.be/3b4Vv8zIwt4";
const videoGuideEmbedUrl = "https://www.youtube.com/embed/3b4Vv8zIwt4?autoplay=1&rel=0";
const notebookPresentationMaxScale = 1.26;

const appState = {
  currentView: "home",
  currentPage: 0,
  chatOpen: false,
  currentScientist: scientists[storedScientist] ? storedScientist : "newton",
  apiKey: fallbackApiKey,
  chatModel: fallbackModel,
  theme: localStorage.getItem("mov_ondas_theme") || localStorage.getItem("physics_theme") || document.documentElement.dataset.theme || "dark",
  notebookExpanded: false,
  notebookFitTimer: null,
  attachedImageBase64: null,
  isListening: false,
  recognition: null
};

document.addEventListener("DOMContentLoaded", () => {
  setupThemeSystem();
  setupIntroScreen();
  renderModuleCards();
  renderLabCards();
  renderSourceGallery();
  renderChapterTabs();
  renderNotebookPage(appState.currentPage);
  setupViewRouting();
  setupNotebookControls();
  setupChat();
  updateScientistUI();
  seedChat();
  setView(appState.currentView);
  renderStaticMath(document.body);
  updateClock();
  window.setInterval(updateClock, 1000);
});

function renderStaticMath(element) {
  if (typeof window.renderMathInElement !== "function") {
    return;
  }

  window.renderMathInElement(element, {
    delimiters: [
      { left: "$$", right: "$$", display: true },
      { left: "$", right: "$", display: false }
    ],
    throwOnError: false
  });
}

function setupThemeSystem() {
  document.querySelectorAll(".theme-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      setTheme(dot.dataset.theme);
    });
  });

  setTheme(appState.theme);
}

function setTheme(theme) {
  const nextTheme = availableThemes.includes(theme) ? theme : "dark";
  appState.theme = nextTheme;
  document.documentElement.setAttribute("data-theme", nextTheme);
  localStorage.setItem("mov_ondas_theme", nextTheme);
  localStorage.setItem("physics_theme", nextTheme);
  localStorage.setItem("app-theme", nextTheme);

  document.querySelectorAll(".theme-dot").forEach((dot) => {
    dot.classList.toggle("active", dot.dataset.theme === nextTheme);
  });

  syncLabThemes();
}

function syncLabThemes() {
  document.querySelectorAll("iframe").forEach((frame) => {
    if (!frame.contentWindow) {
      return;
    }

    try {
      frame.contentWindow.postMessage({ type: "setTheme", theme: appState.theme }, "*");
    } catch (error) {
      console.warn("No se pudo enviar el tema al iframe:", error);
    }
  });
}

function setupIntroScreen() {
  const introScreen = document.getElementById("introScreen");
  const enterSiteBtn = document.getElementById("enterSiteBtn");

  if (!introScreen || !enterSiteBtn) {
    return;
  }

  document.body.classList.add("intro-active");

  enterSiteBtn.addEventListener("click", () => {
    introScreen.classList.add("is-hidden");
    document.body.classList.remove("intro-active");
  });
}

function renderModuleCards() {
  const moduleGrid = document.getElementById("moduleGrid");
  moduleGrid.innerHTML = modules
    .map(
      (module) => `
        <article class="module-card">
          <div class="module-topline">
            <span class="module-pill">${module.sheet}</span>
            <span class="page-number-stamp">${String(module.pageIndex + 1).padStart(2, "0")}</span>
          </div>
          <h4>${module.title}</h4>
          <p>${module.summary}</p>
          <ul class="bullet-list">
            ${module.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}
          </ul>
          <button class="paper-btn secondary" data-view-target="notebook" data-page-target="${module.pageIndex}" type="button">
            Abrir modulo
          </button>
        </article>
      `
    )
    .join("");
}

function renderLabCards() {
  const homeLabGrid = document.getElementById("homeLabGrid");
  const labGrid = document.getElementById("labGrid");

  const cardMarkup = (lab) => `
    <article class="lab-card" data-lab-path="${lab.path}">
      <div class="lab-meta">
        <span>${lab.tag}</span>
        <small>${lab.short}</small>
      </div>
      <h4>${lab.title}</h4>
      <iframe src="${lab.path}" loading="lazy" title="${lab.title}" data-lab-iframe="${lab.path}"></iframe>
      <p>${lab.description}</p>
      <div class="hero-actions">
        <a class="glass-link" href="${lab.path}" target="_blank" rel="noreferrer">Abrir aparte</a>
        <button class="paper-btn secondary" data-view-target="notebook" data-page-target="${lab.pageIndex}" type="button">
          Ver teoria relacionada
        </button>
      </div>
    </article>
  `;

  homeLabGrid.innerHTML = labData.slice(0, 4).map(cardMarkup).join("");
  labGrid.innerHTML = labData.map(cardMarkup).join("");

  document.querySelectorAll("[data-lab-iframe]").forEach((frame) => {
    frame.addEventListener("load", syncLabThemes, { once: true });
  });
}

function renderSourceGallery() {
  const sourceGallery = document.getElementById("sourceGallery");
  sourceGallery.innerHTML = sourcePages
    .map(
      (entry, index) => `
        <figure class="source-thumb">
          <img src="${entry.image}" alt="${entry.title}">
          <strong>Pagina ${index + 1}</strong>
          <span>${entry.note}</span>
        </figure>
      `
    )
    .join("");
}

function renderChapterTabs() {
  const chapterTabs = document.getElementById("chapterTabs");
  chapterTabs.innerHTML = notebookPages
    .map(
      (page, index) => `
        <button class="chapter-tab ${index === appState.currentPage ? "is-active" : ""}" data-page-index="${index}" type="button">
          <strong>${page.tab}</strong>
          <span>${page.label}</span>
        </button>
      `
    )
    .join("");

  chapterTabs.querySelectorAll(".chapter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      renderNotebookPage(Number(tab.dataset.pageIndex));
    });
  });
}

function renderNotebookPage(pageIndex) {
  appState.currentPage = Math.max(0, Math.min(pageIndex, notebookPages.length - 1));
  const page = notebookPages[appState.currentPage];
  const paperSheet = document.getElementById("paperSheet");
  paperSheet.classList.remove("is-visible");

  window.setTimeout(() => {
    paperSheet.innerHTML = page.html;
    paperSheet.classList.add("is-visible");
    renderStaticMath(paperSheet);
    bindNotebookMediaResize(paperSheet);
    scheduleNotebookFit();
    window.setTimeout(scheduleNotebookFit, 140);
  }, 90);

  document.getElementById("pageIndicator").textContent = `${page.label} / ${notebookPages.length} - ${page.title}`;

  const prevBtn = document.getElementById("prevPageBtn");
  const nextBtn = document.getElementById("nextPageBtn");
  prevBtn.disabled = appState.currentPage === 0;
  nextBtn.disabled = appState.currentPage === notebookPages.length - 1;
  prevBtn.style.opacity = prevBtn.disabled ? "0.45" : "1";
  nextBtn.style.opacity = nextBtn.disabled ? "0.45" : "1";

  document.querySelectorAll(".chapter-tab").forEach((tab, index) => {
    tab.classList.toggle("is-active", index === appState.currentPage);
  });
}

function setupViewRouting() {
  document.querySelectorAll("[data-view-target]").forEach((element) => {
    element.addEventListener("click", () => {
      const view = element.dataset.viewTarget;
      const pageTarget = element.dataset.pageTarget;
      setView(view);
      if (pageTarget) {
        openNotebookPage(Number(pageTarget));
      }
    });
  });
}

function setView(view) {
  if (view !== "notebook" && appState.notebookExpanded) {
    setNotebookExpanded(false);
  }

  appState.currentView = view;
  document.querySelectorAll(".view").forEach((panel) => {
    panel.classList.toggle("is-active", panel.id === `view-${view}`);
  });
  document.querySelectorAll(".nav-pill").forEach((pill) => {
    pill.classList.toggle("is-active", pill.dataset.viewTarget === view);
  });
}

function openNotebookPage(pageIndex) {
  setView("notebook");
  renderNotebookPage(pageIndex);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openLabs(pathToHighlight) {
  setView("labs");
  window.scrollTo({ top: 0, behavior: "smooth" });

  document.querySelectorAll("#labGrid .lab-card").forEach((card) => {
    card.classList.remove("is-highlighted");
  });

  if (!pathToHighlight) {
    return;
  }

  const target = [...document.querySelectorAll("#labGrid .lab-card")].find((card) => card.dataset.labPath === pathToHighlight);
  if (target) {
    target.classList.add("is-highlighted");
    target.scrollIntoView({ block: "center", behavior: "smooth" });
  }
}

function openVideoGuide(options = {}) {
  const settings = typeof options === "boolean" ? { direct: options } : options;
  const { direct = false, highlight = true } = settings;

  goHome();
  const videoSection = document.getElementById("videoGuideSection");
  if (!videoSection) {
    return;
  }

  if (highlight) {
    videoSection.classList.add("is-highlighted");
    videoSection.scrollIntoView({ block: "center", behavior: "smooth" });
    window.setTimeout(() => videoSection.classList.remove("is-highlighted"), 2400);
  }

  if (direct) {
    openExternalUrl(videoGuideUrl);
  }
}

function goHome() {
  setView("home");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setupNotebookControls() {
  document.getElementById("prevPageBtn").addEventListener("click", () => {
    renderNotebookPage(appState.currentPage - 1);
  });

  document.getElementById("nextPageBtn").addEventListener("click", () => {
    renderNotebookPage(appState.currentPage + 1);
  });

  document.getElementById("toggleNotebookSizeBtn").addEventListener("click", () => {
    toggleNotebookPresentation();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && document.getElementById("mediaViewerOverlay").classList.contains("open")) {
      closeMediaViewer();
      return;
    }

    if (event.key === "Escape" && appState.notebookExpanded) {
      setNotebookExpanded(false);
    }
  });

  window.addEventListener("resize", scheduleNotebookFit);
  document.addEventListener("fullscreenchange", syncNotebookExpandedState);
  document.addEventListener("webkitfullscreenchange", syncNotebookExpandedState);
}

async function toggleNotebookPresentation() {
  const notebookShell = document.getElementById("notebookShell");
  if (!notebookShell) {
    return;
  }

  if (document.fullscreenElement === notebookShell) {
    try {
      await document.exitFullscreen();
      return;
    } catch (error) {
      console.warn("No se pudo salir de pantalla completa:", error);
    }
  }

  if (notebookShell.requestFullscreen) {
    try {
      await notebookShell.requestFullscreen();
      toggleChat(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    } catch (error) {
      console.warn("No se pudo entrar en pantalla completa nativa:", error);
    }
  }

  setNotebookExpanded(!appState.notebookExpanded, { fallbackOnly: true });
}

function syncNotebookExpandedState() {
  const notebookShell = document.getElementById("notebookShell");
  if (!notebookShell) {
    return;
  }

  const fullscreenActive = document.fullscreenElement === notebookShell;
  setNotebookExpanded(fullscreenActive || notebookShell.classList.contains("is-expanded"), {
    skipFullscreenExit: true
  });
}

function setNotebookExpanded(shouldExpand, options = {}) {
  const { fallbackOnly = false, skipFullscreenExit = false } = options;
  const notebookShell = document.getElementById("notebookShell");
  const toggleBtn = document.getElementById("toggleNotebookSizeBtn");
  const paperSheet = document.getElementById("paperSheet");
  const nextState = Boolean(shouldExpand);

  if (!skipFullscreenExit && !nextState && document.fullscreenElement === notebookShell) {
    document.exitFullscreen().catch(() => {});
  }

  appState.notebookExpanded = nextState;
  document.body.classList.toggle("notebook-expanded", nextState);
  notebookShell.classList.toggle("is-expanded", nextState && fallbackOnly);
  toggleBtn.textContent = nextState ? "Salir de pantalla grande" : "Pantalla grande";
  toggleBtn.setAttribute("aria-pressed", String(nextState));

  if (nextState) {
    toggleChat(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    clearNotebookFitStyles();
  }

  scheduleNotebookFit();
}

function scheduleNotebookFit() {
  window.clearTimeout(appState.notebookFitTimer);
  appState.notebookFitTimer = window.setTimeout(updateNotebookFit, 70);
}

function updateNotebookFit() {
  const paperSheet = document.getElementById("paperSheet");
  const paperSheetShell = document.getElementById("paperSheetShell");
  const spreadStage = document.getElementById("spreadStage");
  const notebookShell = document.getElementById("notebookShell");
  const fullscreenActive = document.fullscreenElement === notebookShell;

  if (!paperSheet || !paperSheetShell || !spreadStage) {
    return;
  }

  if (!appState.notebookExpanded && !fullscreenActive) {
    clearNotebookFitStyles();
    return;
  }

  clearNotebookFitStyles();

  const availableWidth = Math.max(0, spreadStage.clientWidth - 24);
  const availableHeight = Math.max(0, spreadStage.clientHeight - 24);
  const preferredWidth = Math.min(Math.max(availableWidth * 1.34, 1900), 2400);

  paperSheetShell.style.width = `${preferredWidth}px`;
  paperSheet.style.width = `${preferredWidth}px`;

  const naturalRect = paperSheet.getBoundingClientRect();
  const naturalWidth = naturalRect.width;
  const naturalHeight = naturalRect.height;

  if (!availableWidth || !availableHeight || !naturalWidth || !naturalHeight) {
    return;
  }

  const scale = Math.min(notebookPresentationMaxScale, availableWidth / naturalWidth, availableHeight / naturalHeight);
  paperSheetShell.style.width = `${naturalWidth * scale}px`;
  paperSheetShell.style.height = `${naturalHeight * scale}px`;
  paperSheet.style.width = `${naturalWidth}px`;
  paperSheet.style.height = `${naturalHeight}px`;
  paperSheet.style.zoom = `${scale}`;
}

function clearNotebookFitStyles() {
  const paperSheet = document.getElementById("paperSheet");
  const paperSheetShell = document.getElementById("paperSheetShell");

  if (!paperSheet || !paperSheetShell) {
    return;
  }

  paperSheetShell.style.width = "";
  paperSheetShell.style.height = "";
  paperSheet.style.width = "";
  paperSheet.style.height = "";
  paperSheet.style.maxWidth = "";
  paperSheet.style.zoom = "";
  paperSheet.style.transform = "";
  paperSheet.style.transformOrigin = "";
}

function openMediaViewer({ title, src, externalUrl }) {
  const overlay = document.getElementById("mediaViewerOverlay");
  const frame = document.getElementById("mediaViewerFrame");
  const titleNode = document.getElementById("mediaViewerTitle");
  const externalLink = document.getElementById("mediaViewerExternalLink");

  titleNode.textContent = title;
  frame.src = src;
  externalLink.href = externalUrl || src;
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
  toggleChat(false);
}

function openExternalUrl(url) {
  const newWindow = window.open(url, "_blank", "noopener,noreferrer");
  if (newWindow) {
    newWindow.focus?.();
    return true;
  }

  const fallbackLink = document.createElement("a");
  fallbackLink.href = url;
  fallbackLink.target = "_blank";
  fallbackLink.rel = "noopener noreferrer";
  fallbackLink.style.display = "none";
  document.body.appendChild(fallbackLink);
  fallbackLink.click();
  fallbackLink.remove();
  return false;
}

function closeMediaViewer() {
  const overlay = document.getElementById("mediaViewerOverlay");
  const frame = document.getElementById("mediaViewerFrame");
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
  frame.src = "about:blank";
}

function openLabExperience(path) {
  const targetLab = labData.find((lab) => lab.path === path);
  if (!targetLab) {
    openLabs(path);
    return;
  }

  openMediaViewer({
    title: targetLab.title,
    src: path,
    externalUrl: path
  });
}

function bindNotebookMediaResize(scope) {
  scope.querySelectorAll("img").forEach((image) => {
    if (image.complete) {
      return;
    }

    image.addEventListener("load", scheduleNotebookFit, { once: true });
  });
}

function updateClock() {
  const now = new Date();
  document.getElementById("dateLabel").textContent = new Intl.DateTimeFormat("es-CO", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(now);

  document.getElementById("clockLabel").textContent = new Intl.DateTimeFormat("es-CO", {
    hour: "2-digit",
    minute: "2-digit"
  }).format(now);
}

function setupChat() {
  const chatFab = document.getElementById("chatFab");
  const chatWindow = document.getElementById("chatWindow");
  const chatCloseBtn = document.getElementById("chatCloseBtn");
  const chatScientistBtn = document.getElementById("chatScientistBtn");
  const chatConfigBtn = document.getElementById("chatConfigBtn");
  const chatCameraBtn = document.getElementById("chatCameraBtn");
  const micBtn = document.getElementById("micBtn");
  const sendChatBtn = document.getElementById("sendChatBtn");
  const chatInput = document.getElementById("chatInput");

  toggleChat(appState.chatOpen);
  setupScientistSelector();

  chatFab.addEventListener("click", () => toggleChat(true));
  chatCloseBtn.addEventListener("click", () => toggleChat(false));
  chatScientistBtn.addEventListener("click", () => {
    document.getElementById("scientistOverlay").classList.add("open");
  });
  chatConfigBtn.addEventListener("click", () => {
    document.getElementById("chatConfigPanel").classList.toggle("hidden");
  });
  chatCameraBtn.addEventListener("click", openCameraModal);
  micBtn.addEventListener("click", toggleMic);
  sendChatBtn.addEventListener("click", handleChatSend);

  document.getElementById("chatActionNotebook").addEventListener("click", () => {
    appendMessage("Te llevo al cuaderno principal.", "bot");
    openNotebookPage(appState.currentPage);
  });

  document.getElementById("chatActionVideo").addEventListener("click", () => {
    appendMessage("Abro el video guia para que lo veas de inmediato.", "bot");
    openVideoGuide({ direct: true, highlight: true });
  });

  document.getElementById("chatActionLabs").addEventListener("click", () => {
    appendMessage("Abro el laboratorio completo para comparar simulaciones.", "bot");
    openLabs();
  });

  document.getElementById("chatActionPulse").addEventListener("click", () => {
    appendMessage("Abro directamente la animacion del pulso viajero.", "bot");
    openLabExperience("pulso-viajero.html");
  });

  document.getElementById("chatActionHarmonic").addEventListener("click", () => {
    appendMessage("Abro directamente la animacion armonica para que trabajes con A, k y omega.", "bot");
    openLabExperience("ondas-armonicas.html");
  });

  document.getElementById("chatActionHome").addEventListener("click", () => {
    appendMessage("Regreso al mapa general del proyecto.", "bot");
    goHome();
  });

  chatInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleChatSend();
    }
  });

  document.getElementById("saveApiBtn").addEventListener("click", saveChatConfig);
  document.getElementById("removeAttachedImageBtn").addEventListener("click", removeAttachedImage);
  document.getElementById("btnStartCam").addEventListener("click", startCamera);
  document.getElementById("btnCapture").addEventListener("click", capturePhoto);
  document.getElementById("btnUseImage").addEventListener("click", useCameraImage);
  document.getElementById("closeCameraModalBtn").addEventListener("click", closeCameraModal);
  document.getElementById("cameraUploadInput").addEventListener("change", handleImageUpload);
  document.getElementById("chatApiKeyInput").value = appState.apiKey;
  document.getElementById("chatModelInput").value = appState.chatModel;
  setupDraggableChat(chatWindow, document.getElementById("chatDragHandle"));

  document.getElementById("scientistOverlay").addEventListener("click", (event) => {
    if (event.target.id === "scientistOverlay") {
      event.currentTarget.classList.remove("open");
    }
  });

  document.getElementById("cameraModal").addEventListener("click", (event) => {
    if (event.target.id === "cameraModal") {
      closeCameraModal();
    }
  });

  document.getElementById("mediaViewerCloseBtn").addEventListener("click", closeMediaViewer);
  document.getElementById("mediaViewerOverlay").addEventListener("click", (event) => {
    if (event.target.id === "mediaViewerOverlay") {
      closeMediaViewer();
    }
  });
}

function toggleChat(forceState) {
  const nextState = typeof forceState === "boolean" ? forceState : !appState.chatOpen;
  appState.chatOpen = nextState;
  document.getElementById("chatWindow").classList.toggle("open", nextState);

  if (!nextState && appState.recognition) {
    appState.recognition.stop();
  }
}

function saveChatConfig() {
  appState.apiKey = document.getElementById("chatApiKeyInput").value.trim();
  appState.chatModel = document.getElementById("chatModelInput").value.trim() || "gpt-4o-mini";
  localStorage.setItem("mov_ondas_chat_api_key", appState.apiKey);
  localStorage.setItem("mov_ondas_chat_model", appState.chatModel);
  localStorage.setItem("physics_api_key", appState.apiKey);
  localStorage.setItem("physics_api_model", appState.chatModel);
  document.getElementById("chatConfigPanel").classList.add("hidden");
  appendMessage("Configuracion guardada. Si la API responde, usare ese modelo; si no, seguire con la base local.", "bot");
}

function openCameraModal() {
  document.getElementById("cameraModal").classList.remove("hidden");
}

function closeCameraModal() {
  document.getElementById("cameraModal").classList.add("hidden");
  stopCameraStream();
  document.getElementById("cameraStream").classList.add("hidden");
  document.getElementById("cameraPreview").classList.add("hidden");
  document.getElementById("btnStartCam").classList.remove("hidden");
  document.getElementById("btnCapture").classList.add("hidden");
  document.getElementById("btnUseImage").classList.add("hidden");
  document.getElementById("cameraUploadInput").value = "";
}

function stopCameraStream() {
  const stream = document.getElementById("cameraStream").srcObject;
  if (stream) {
    stream.getTracks().forEach((track) => track.stop());
    document.getElementById("cameraStream").srcObject = null;
  }
}

async function startCamera() {
  if (!navigator.mediaDevices?.getUserMedia) {
    appendMessage("Este navegador no permite abrir la camara desde la pagina.", "bot");
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    const video = document.getElementById("cameraStream");
    video.srcObject = stream;
    video.classList.remove("hidden");
    document.getElementById("cameraPreview").classList.add("hidden");
    document.getElementById("btnStartCam").classList.add("hidden");
    document.getElementById("btnCapture").classList.remove("hidden");
    document.getElementById("btnUseImage").classList.add("hidden");
  } catch (error) {
    appendMessage("No se pudo acceder a la camara. Revisa los permisos del navegador.", "bot");
  }
}

function capturePhoto() {
  const video = document.getElementById("cameraStream");
  if (!video.videoWidth || !video.videoHeight) {
    return;
  }

  const canvas = document.getElementById("cameraCanvas");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  canvas.getContext("2d").drawImage(video, 0, 0);
  const dataUrl = canvas.toDataURL("image/jpeg");
  stopCameraStream();
  video.classList.add("hidden");
  const preview = document.getElementById("cameraPreview");
  preview.src = dataUrl;
  preview.classList.remove("hidden");
  document.getElementById("btnCapture").classList.add("hidden");
  document.getElementById("btnUseImage").classList.remove("hidden");
}

function handleImageUpload(event) {
  const file = event.target.files?.[0];
  if (!file) {
    return;
  }

  const reader = new FileReader();
  reader.onload = (loadEvent) => {
    stopCameraStream();
    document.getElementById("cameraStream").classList.add("hidden");
    const preview = document.getElementById("cameraPreview");
    preview.src = String(loadEvent.target?.result || "");
    preview.classList.remove("hidden");
    document.getElementById("btnStartCam").classList.add("hidden");
    document.getElementById("btnCapture").classList.add("hidden");
    document.getElementById("btnUseImage").classList.remove("hidden");
  };
  reader.readAsDataURL(file);
}

function useCameraImage() {
  const preview = document.getElementById("cameraPreview");
  if (!preview.src) {
    return;
  }

  appState.attachedImageBase64 = preview.src;
  document.getElementById("attachedImagePreview").src = preview.src;
  document.getElementById("imagePreviewArea").classList.remove("hidden");
  closeCameraModal();
}

function removeAttachedImage() {
  appState.attachedImageBase64 = null;
  document.getElementById("attachedImagePreview").src = "";
  document.getElementById("imagePreviewArea").classList.add("hidden");
}

function toggleMic() {
  const micBtn = document.getElementById("micBtn");
  const chatInput = document.getElementById("chatInput");
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    appendMessage("El reconocimiento de voz no esta disponible en este navegador.", "bot");
    return;
  }

  if (appState.isListening && appState.recognition) {
    appState.recognition.stop();
    return;
  }

  if (appState.recognition) {
    try {
      appState.recognition.abort();
    } catch (error) {
      console.warn("No se pudo reiniciar el reconocimiento:", error);
    }
    appState.recognition = null;
  }

  const recognition = new SpeechRecognition();
  const baseText = chatInput.value.trim();
  let finalTranscript = "";

  recognition.lang = "es-ES";
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    appState.isListening = true;
    micBtn.classList.add("recording");
    micBtn.title = "Haz clic para detener";
  };

  recognition.onresult = (event) => {
    let interimTranscript = "";
    for (let index = 0; index < event.results.length; index += 1) {
      const result = event.results[index];
      if (result.isFinal) {
        finalTranscript += result[0].transcript;
      } else {
        interimTranscript += result[0].transcript;
      }
    }

    const separator = baseText.length > 0 ? " " : "";
    const combined = `${finalTranscript}${interimTranscript}`.trim();
    chatInput.value = baseText + (combined ? separator + combined : "");
  };

  recognition.onerror = (event) => {
    if (event.error === "no-speech" || event.error === "aborted") {
      return;
    }

    console.warn("Error de microfono:", event.error);
    appState.isListening = false;
    micBtn.classList.remove("recording");
    micBtn.title = "Microfono";
  };

  recognition.onend = () => {
    appState.isListening = false;
    micBtn.classList.remove("recording");
    micBtn.title = "Microfono";
    appState.recognition = null;
  };

  appState.recognition = recognition;

  try {
    recognition.start();
  } catch (error) {
    console.warn("No se pudo iniciar el microfono:", error);
    appState.isListening = false;
    micBtn.classList.remove("recording");
    appState.recognition = null;
  }
}

function setupScientistSelector() {
  const selector = document.getElementById("scientistSelector");
  selector.innerHTML = Object.entries(scientists)
    .map(([id, scientist]) => `
      <button
        class="scientist-card ${id === appState.currentScientist ? "is-active" : ""}"
        data-scientist-id="${id}"
        type="button"
        style="--sci-color: ${scientist.color};"
      >
        <span class="sci-portrait-container">
          <span class="sci-ring"></span>
          <img class="sci-img" src="${scientist.image}" alt="${scientist.name}">
        </span>
        <span>
          <h3>${scientist.name}</h3>
          <p>${scientist.summary}</p>
        </span>
      </button>
    `)
    .join("");

  selector.querySelectorAll("[data-scientist-id]").forEach((button) => {
    button.addEventListener("click", () => {
      appState.currentScientist = button.dataset.scientistId;
      localStorage.setItem("mov_ondas_scientist", appState.currentScientist);
      updateScientistUI();
      seedChat();
      selector.querySelectorAll(".scientist-card").forEach((card) => {
        card.classList.toggle("is-active", card.dataset.scientistId === appState.currentScientist);
      });
      document.getElementById("scientistOverlay").classList.remove("open");
      playScientistTransition(getCurrentScientist());
    });
  });
}

function updateScientistUI() {
  const scientist = getCurrentScientist();
  const chatFabImg = document.getElementById("chatFabImg");
  const chatFab = document.getElementById("chatFab");
  const chatAvatar = document.getElementById("chatAvatar");
  const chatName = document.getElementById("chatName");
  const chatHeader = document.getElementById("chatDragHandle");

  chatFabImg.src = chatArt.assistant;
  chatFabImg.alt = "Chatbot del cuaderno";
  chatAvatar.innerHTML = `<img src="${scientist.image}" alt="${scientist.name}">`;
  chatName.textContent = scientist.name;
  chatHeader.style.background = `linear-gradient(135deg, ${scientist.color}2b, rgba(255,255,255,0.05))`;
  chatFab.style.borderColor = scientist.color;
  chatFab.style.boxShadow = `0 18px 48px ${scientist.color}22`;
  chatFab.style.background = `linear-gradient(135deg, ${scientist.color}18, var(--surface-card-strong))`;
}

function playScientistTransition(scientist) {
  const overlay = document.getElementById("cinematicOverlay");
  document.getElementById("cinematicIcon").innerHTML = `<img src="${scientist.image}" alt="${scientist.name}">`;
  document.getElementById("cinematicName").textContent = scientist.name;
  document.getElementById("cinematicQuote").textContent = scientist.quote;
  overlay.classList.add("active");
  window.setTimeout(() => overlay.classList.remove("active"), 1900);
}

function seedChat() {
  const scientist = getCurrentScientist();
  document.getElementById("chatMessages").innerHTML = "";
  appendMessage(
    `${scientist.welcome} Tambien puedo abrir el cuaderno, el video guia, el laboratorio completo o una simulacion concreta como pulsos, armonicas, superposicion u ondas estacionarias.`,
    "bot"
  );
}

async function handleChatSend() {
  const chatInput = document.getElementById("chatInput");
  const message = chatInput.value.trim();
  const hasImageAttachment = Boolean(appState.attachedImageBase64);

  if (!message && !hasImageAttachment) {
    return;
  }

  appendMessage(message || "Imagen adjunta para analizar.", "user");
  chatInput.value = "";
  const loadingId = appendMessage("Pensando sobre el cuaderno...", "bot");
  const context = findRelevantKnowledge(message);

  if (!appState.apiKey) {
    const localReply = buildLocalReply(message, context);
    applyReplyAndCommands(
      loadingId,
      hasImageAttachment
        ? `${localReply}\n\nNota: la imagen quedo adjunta, pero para analizarla necesito una API configurada con vision.`
        : localReply
    );
    removeAttachedImage();
    return;
  }

  try {
    const scientist = getCurrentScientist();
    const userContent = hasImageAttachment
      ? [
          { type: "text", text: message || "Analiza la imagen adjunta en el contexto del movimiento ondulatorio." },
          { type: "image_url", image_url: { url: appState.attachedImageBase64 } }
        ]
      : message;
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${appState.apiKey}`
      },
      body: JSON.stringify({
        model: appState.chatModel,
        temperature: 0.45,
        max_tokens: 420,
        messages: [
          {
            role: "system",
            content: [
              scientist.prompt,
              "Apoyate primero en el contexto local del cuaderno y de los laboratorios.",
              "Puedes navegar la interfaz solo con estos comandos exactos al final de tu respuesta:",
              "[CMD:view:home]",
              "[CMD:view:notebook]",
              "[CMD:view:notebook:3]",
              "[CMD:view:video]",
              "[CMD:view:labs]",
              "[CMD:lab:pulso-viajero.html]",
              "[CMD:lab:ondas-armonicas.html]",
              "[CMD:lab:ondas-superposicion.html]",
              "[CMD:lab:ondas-estacionarias.html]",
              "[CMD:lab:relacion-vlf.html]",
              "[CMD:lab:ondas-em-mecanicas.html]",
              "[CMD:lab:ondas-temas.html]",
              "Incluye un solo comando solo si el usuario pide abrir, ir, mostrar o navegar.",
              "Contexto del cuaderno:",
              context.length > 0
                ? context.map((entry) => `- ${entry.title}: ${entry.answer}`).join("\n")
                : "- Usa la estructura general del cuaderno sobre perturbacion, armonicas, lambda, periodo, omega, superposicion y aplicaciones."
            ].join("\n")
          },
          {
            role: "user",
            content: userContent
          }
        ]
      })
    });

    if (!response.ok) {
      throw new Error(`API ${response.status}`);
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content?.trim();
    removeAttachedImage();
    applyReplyAndCommands(loadingId, reply || buildLocalReply(message, context));
  } catch (error) {
    removeAttachedImage();
    applyReplyAndCommands(
      loadingId,
      `${buildLocalReply(message, context)}\n\nNota: la llamada externa fallo, asi que respondi con la base local del cuaderno.`
    );
  }
}

function buildLocalReply(message, context) {
  const scientist = getCurrentScientist();
  const normalized = normalizeText(message);
  const pageRefs = [...new Set(context.map((entry) => notebookPages[entry.pageIndex]?.label).filter(Boolean))];
  const navigationCommand = detectNavigationCommand(normalized, context);

  if (normalized.includes("hola") || normalized.includes("buenas") || normalized.includes("saludos")) {
    return scientist.welcome;
  }

  if (normalized.includes("quien eres") || normalized.includes("quien sos")) {
    return `${scientist.name}: ${scientist.summary} Puedo responder usando el contenido del cuaderno, las formulas base y las simulaciones de esta pagina.`;
  }

  if (navigationCommand) {
    return `${navigationLead(navigationCommand, scientist, context)} [CMD:${navigationCommand}]`;
  }

  if (normalized.includes("resumen") && context.length === 0) {
    return [
      openingByScientist(scientist),
      "El cuaderno explica que una onda es una perturbacion propagada, luego organiza los tipos de ondas, pasa a la funcion psi(x,t), construye la armonica simple y termina con superposicion y aplicaciones.",
      "Si quieres, puedo llevarte a una hoja concreta o a una animacion especifica."
    ].join(" ");
  }

  if (context.length > 0) {
    const body = context
      .slice(0, 2)
      .map((entry) => entry.answer)
      .join(" ");
    const hint = pageRefs.length
      ? ` Si quieres profundizar, abre ${pageRefs.join(" y ")} del cuaderno.`
      : "";
    return `${openingByScientist(scientist)} ${body}${hint}`;
  }

  return [
    openingByScientist(scientist),
    "No encontre una coincidencia clara en la base local, pero puedo ayudarte si reformulas con palabras como perturbacion, lambda, periodo, frecuencia, omega, fase, superposicion, onda estacionaria o aplicacion."
  ].join(" ");
}

function openingByScientist(scientist) {
  if (scientist.name.includes("Newton")) {
    return "Lo ordeno desde la mecanica del medio:";
  }
  if (scientist.name.includes("Hertz")) {
    return "Tomemos la version medible y experimental del fenomeno:";
  }
  if (scientist.name.includes("Einstein")) {
    return "Vayamos a la intuicion fisica que hay detras de la ecuacion:";
  }
  return "Lo explico de forma ordenada y conectada con observacion real:";
}

function detectNavigationCommand(normalized, context) {
  const asksToNavigate =
    normalized.includes("abre") ||
    normalized.includes("abrir") ||
    normalized.includes("ir") ||
    normalized.includes("lleva") ||
    normalized.includes("muestr") ||
    normalized.includes("ver") ||
    normalized.includes("mostrar");

  if (!asksToNavigate) {
    return null;
  }

  if (normalized.includes("inicio") || normalized.includes("home") || normalized.includes("portada")) {
    return "view:home";
  }

  if (normalized.includes("video") || normalized.includes("youtube") || normalized.includes("guia")) {
    return "view:video";
  }

  if (normalized.includes("laboratorio") || normalized.includes("laboratorios") || normalized.includes("animacion") || normalized.includes("simulacion")) {
    return detectSpecificLabCommand(normalized) || "view:labs";
  }

  if (normalized.includes("cuaderno") || normalized.includes("hoja") || normalized.includes("teoria") || normalized.includes("tema")) {
    const firstHit = context[0];
    if (firstHit && Number.isInteger(firstHit.pageIndex)) {
      return `view:notebook:${firstHit.pageIndex}`;
    }
    return "view:notebook";
  }

  return detectSpecificLabCommand(normalized);
}

function detectSpecificLabCommand(normalized) {
  if (normalized.includes("pulso")) {
    return "lab:pulso-viajero.html";
  }
  if (normalized.includes("armonica") || normalized.includes("seno") || normalized.includes("senoidal")) {
    return "lab:ondas-armonicas.html";
  }
  if (normalized.includes("superposicion") || normalized.includes("interferencia")) {
    return "lab:ondas-superposicion.html";
  }
  if (normalized.includes("estacionaria") || normalized.includes("nodos") || normalized.includes("vientres")) {
    return "lab:ondas-estacionarias.html";
  }
  if (normalized.includes("lambda") || normalized.includes("frecuencia") || normalized.includes("periodo")) {
    return "lab:relacion-vlf.html";
  }
  if (normalized.includes("mecanicas") || normalized.includes("electromagneticas")) {
    return "lab:ondas-em-mecanicas.html";
  }
  if (normalized.includes("transversal") || normalized.includes("longitudinal")) {
    return "lab:ondas-temas.html";
  }
  return null;
}

function navigationLead(command, scientist, context) {
  const contextHint = context[0]?.answer ? ` ${context[0].answer}` : "";

  if (command.startsWith("view:notebook")) {
    return `${openingByScientist(scientist)} Te llevo al cuaderno para que revises la teoria directamente.${contextHint}`;
  }
  if (command === "view:video") {
    return `${openingByScientist(scientist)} Abro el apartado del video guia para que pases de la teoria a una referencia audiovisual del tema.`;
  }
  if (command === "view:labs") {
    return `${openingByScientist(scientist)} Abro el laboratorio completo para que compares todas las animaciones del tema.`;
  }
  if (command === "view:home") {
    return `${openingByScientist(scientist)} Regreso al inicio para que tengas el mapa general del proyecto.`;
  }
  if (command.startsWith("lab:pulso-viajero")) {
    return `${openingByScientist(scientist)} Abro el laboratorio de pulsos para observar el desplazamiento del perfil sin perder la forma.`;
  }
  if (command.startsWith("lab:ondas-armonicas")) {
    return `${openingByScientist(scientist)} Voy a la simulacion armonica para mover amplitud, numero de onda y frecuencia angular.`;
  }
  if (command.startsWith("lab:ondas-superposicion")) {
    return `${openingByScientist(scientist)} Abro la superposicion para comparar ondas individuales y resultante.`;
  }
  if (command.startsWith("lab:ondas-estacionarias")) {
    return `${openingByScientist(scientist)} Voy a las ondas estacionarias para ver nodos y vientres en una cuerda fija.`;
  }
  if (command.startsWith("lab:relacion-vlf")) {
    return `${openingByScientist(scientist)} Abro la relacion entre rapidez, longitud de onda y frecuencia para que la veas variando en tiempo real.`;
  }
  if (command.startsWith("lab:ondas-em-mecanicas")) {
    return `${openingByScientist(scientist)} Abro la comparacion entre ondas mecanicas y electromagneticas.`;
  }
  return `${openingByScientist(scientist)} Abro la clasificacion entre ondas transversales y longitudinales para fijar la base del tema.`;
}

function findRelevantKnowledge(message) {
  const normalized = normalizeText(message);
  return knowledgeBase
    .map((entry) => {
      let score = 0;
      entry.keywords.forEach((keyword) => {
        const cleanKeyword = normalizeText(keyword);
        if (normalized.includes(cleanKeyword)) {
          score += cleanKeyword.length > 7 ? 3 : 2;
        }
      });
      if (normalized.includes(normalizeText(entry.title))) {
        score += 4;
      }
      return { ...entry, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);
}

function normalizeText(text) {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

function applyReplyAndCommands(messageId, replyText) {
  const commands = [...replyText.matchAll(/\[CMD:([^\]]+)\]/g)].map((match) => match[1]);
  const cleanReply = replyText.replace(/\s*\[CMD:[^\]]+\]/g, "").trim() || "Listo.";
  updateMessage(messageId, cleanReply);
  commands.forEach((command) => {
    executeChatCommand(command);
  });
}

function executeChatCommand(command) {
  if (command === "view:home") {
    goHome();
    return;
  }
  if (command === "view:video") {
    openVideoGuide({ direct: true, highlight: true });
    return;
  }
  if (command === "view:labs") {
    openLabs();
    return;
  }
  if (command.startsWith("view:notebook")) {
    const parts = command.split(":");
    const pageIndex = Number(parts[2]);
    openNotebookPage(Number.isFinite(pageIndex) ? pageIndex : 0);
    return;
  }
  if (command.startsWith("lab:")) {
    openLabExperience(command.slice(4));
  }
}

function formatChatText(text) {
  return escapeHtml(text)
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\n/g, "<br>");
}

function escapeHtml(text) {
  const map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  };

  return text.replace(/[&<>"']/g, (char) => map[char]);
}

function appendMessage(text, sender) {
  const chatBody = document.getElementById("chatMessages");
  const messageId = `msg-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  const wrapper = document.createElement("div");
  wrapper.className = `chat-msg ${sender}`;
  wrapper.id = messageId;
  if (sender === "bot") {
    const scientist = getCurrentScientist();
    wrapper.innerHTML = `
      <div class="msg-avatar">
        <img src="${scientist.image}" alt="${scientist.name}">
      </div>
      <div class="msg-stack">
        <div class="msg-label">${scientist.name}</div>
        <div class="msg-bubble">${formatChatText(text)}</div>
      </div>
    `;
  } else {
    wrapper.innerHTML = `<div class="msg-bubble">${formatChatText(text)}</div>`;
  }
  chatBody.appendChild(wrapper);
  chatBody.scrollTop = chatBody.scrollHeight;
  return messageId;
}

function updateMessage(messageId, newText) {
  const wrapper = document.getElementById(messageId);
  if (!wrapper) {
    return;
  }

  wrapper.querySelector(".msg-bubble").innerHTML = formatChatText(newText);
  document.getElementById("chatMessages").scrollTop = document.getElementById("chatMessages").scrollHeight;
}

function getCurrentScientist() {
  return scientists[appState.currentScientist] || scientists.newton;
}

function setupDraggableChat(widget, header) {
  let dragState = null;

  header.addEventListener("pointerdown", (event) => {
    if (window.innerWidth <= 760 || event.target.closest("button, input, label")) {
      return;
    }

    const rect = widget.getBoundingClientRect();
    widget.style.left = `${rect.left}px`;
    widget.style.top = `${rect.top}px`;
    widget.style.right = "auto";
    widget.style.bottom = "auto";

    dragState = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originLeft: rect.left,
      originTop: rect.top
    };

    header.style.cursor = "grabbing";
    header.setPointerCapture(event.pointerId);
  });

  header.addEventListener("pointermove", (event) => {
    if (!dragState || dragState.pointerId !== event.pointerId) {
      return;
    }

    const nextLeft = dragState.originLeft + (event.clientX - dragState.startX);
    const nextTop = dragState.originTop + (event.clientY - dragState.startY);
    const safeLeft = Math.max(8, Math.min(window.innerWidth - widget.offsetWidth - 8, nextLeft));
    const safeTop = Math.max(8, Math.min(window.innerHeight - widget.offsetHeight - 8, nextTop));
    widget.style.left = `${safeLeft}px`;
    widget.style.top = `${safeTop}px`;
  });

  const releaseDrag = () => {
    dragState = null;
    header.style.cursor = "grab";
  };

  header.addEventListener("pointerup", releaseDrag);
  header.addEventListener("pointercancel", releaseDrag);
}
