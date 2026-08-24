const chapters = [
  {
    name: "Capítulo 1",
    title: "Fundamentos",
    desc: "Detectar, preparar, guardar y compartir cambios.",
    items: [
      {
        name: "git status",
        title: "Primero mirás qué cambió.",
        lead: "Git compara tu estado actual con la última versión guardada.",
        command: " git status",
        important:
          "status no guarda nada: solamente te muestra qué cambió.",
        sceneTitle: "VISUALIZACIÓN · CAMBIOS DETECTADOS",
        caption:
          "Las líneas agregadas aparecen en verde y las eliminadas en rojo.",
        scene: () => `
          <div class="codepanel">
            <div class="scan"></div>

            <div class="status-detected">
              <small>git status</small>
              ✓ cambios detectados
            </div>

            <div class="codehead">
              <span>src/App.tsx</span>
              <span style="color:#ffd979">MODIFIED</span>
            </div>

            <div class="code">
              <div class="codeline">
                <span class="ln">10</span>
                <span></span>
                <span>&lt;main&gt;</span>
              </div>

              <div class="codeline minus">
                <span class="ln">11</span>
                <span class="s">−</span>
                <span>&lt;p&gt;Learn Git&lt;/p&gt;</span>
              </div>

              <div class="codeline plus">
                <span class="ln">11</span>
                <span class="s">+</span>
                <span>&lt;p&gt;Learn Git visually&lt;/p&gt;</span>
              </div>

              <div class="codeline plus">
                <span class="ln">12</span>
                <span class="s">+</span>
                <span>&lt;button&gt;Start lesson&lt;/button&gt;</span>
              </div>
            </div>
          </div>
        `,
      },

      {
        name: "git add",
        title: "Después preparás lo que querés guardar.",
        lead:
          "git add selecciona los cambios que van a formar parte del próximo commit.",
        command: " git add App.tsx",
        important:
          "add prepara cambios; todavía no crea una versión nueva.",
        sceneTitle: "VISUALIZACIÓN · EL CÓDIGO SE EMPAQUETA",
        caption:
          "El código sale del archivo y queda empaquetado dentro del staging area.",
        scene: () => `
          <div class="visual-row add-scene">

            <div class="node">
              <div class="sheet">
                <div class="bar"></div>
                <div class="bar g"></div>
                <div class="bar c"></div>
                <div class="bar short"></div>
              </div>

              <strong>App.tsx</strong>
              <small>cambios sin preparar</small>
            </div>

            <div class="connector"></div>

            <div class="node">
              <div class="package receive"></div>

              <strong>Staging Area</strong>
              <small>cambios empaquetados</small>
            </div>

            <div class="flying-code run">
              <div class="bar"></div>
              <div class="bar g"></div>
              <div class="bar c"></div>
              <div class="bar short"></div>
            </div>

          </div>
        `,
      },

      {
        name: "git commit",
        title: "Ahora le ponés identidad a ese paquete.",
        lead:
          "git commit toma lo staged y crea una versión reconocible dentro de la historia.",
        command: ' git commit -m "Improve lesson"',
        important:
          "commit guarda localmente una versión y le asocia un mensaje.",
        sceneTitle: "VISUALIZACIÓN · LA CAJA RECIBE SU ETIQUETA",
        caption:
          "El paquete staged recibe el mensaje que identifica ese punto de la historia.",
        scene: () => `
          <div class="visual-row commit-scene">

            <div class="node">

              <div class="commit-stack">

                <div class="commit-label-top run">
                  "Improve lesson"
                </div>

                <div class="package commit-ready tagged"></div>

                <div class="commit-name show">
                  mensaje del commit
                </div>

              </div>

              <strong>Commit creado</strong>
              <small>versión con identidad</small>

            </div>

          </div>
        `,
      },

      {
        name: "git push",
        title: "Mandás tus commits a GitHub.",
        lead:
          "git push comparte los commits locales con el repositorio remoto.",
        command: " git push",
        important:
          "push envía commits ya creados; no reemplaza add ni commit.",
        sceneTitle: "VISUALIZACIÓN · LOCAL → GITHUB",
        caption:
          "Los commits nuevos salen de tu repositorio local y se publican en origin/main.",
        scene: () => `
          <div class="remote-stage">

            <div class="remote-explain">
              Solo viajan los commits que GitHub todavía no tiene
            </div>

            <div class="remote-card">

              <div class="pc-icon"></div>

              <h4>Repositorio local</h4>
              <p>tu historial</p>

              <div class="history">

                <span class="h-dot">
                  <i class="commit-id">A</i>
                </span>

                <span class="h-line"></span>

                <span class="h-dot">
                  <i class="commit-id">B</i>
                </span>

                <span class="h-line"></span>

                <span class="h-dot new">
                  <i class="commit-id">C</i>
                </span>

                <span class="h-line"></span>

                <span class="h-dot new">
                  <i class="commit-id">D</i>
                </span>

              </div>

            </div>

            <div class="remote-arrow-zone">

              <div class="direction-line right"></div>

              <div
                class="action-badge"
                style="color:#d8ccff;border-color:#5f4da3"
              >
                git push →
              </div>

              <div class="action-sub">
                C y D son commits nuevos.
                <br>
                Se envían al remoto.
              </div>

            </div>

            <div class="remote-card">

              <div class="remote-icon">
                GitHub
              </div>

              <h4>origin/main</h4>
              <p>antes del push</p>

              <div class="history">

                <span class="h-dot">
                  <i class="commit-id">A</i>
                </span>

                <span class="h-line"></span>

                <span class="h-dot">
                  <i class="commit-id">B</i>
                </span>

              </div>

            </div>

            <span class="push-commit one run"></span>
            <span class="push-commit two run"></span>

            <div class="remote-done">
              ✓ GitHub ahora también tiene C y D
            </div>

          </div>
        `,
      },
    ],
  },

  {
    name: "Capítulo 2",
    title: "Repositorio remoto",
    desc:
      "Clonar un proyecto y traer actualizaciones desde GitHub.",
    items: [
      {
        name: "git clone",
        title: "Traés un proyecto por primera vez.",
        lead:
          "clone crea una copia local completa de un repositorio remoto.",
        command:
          " git clone https://github.com/user/repo.git",
        important:
          "clone trae archivos, historial y configuración del remoto.",
        sceneTitle:
          "VISUALIZACIÓN · GITHUB → TU PC",
        caption:
          "El repositorio remoto se copia completo a tu computadora para empezar a trabajar.",
        scene: () => `
          <div class="remote-stage">

            <div class="remote-explain">
              Clone ocurre una vez: crea tu copia local completa
            </div>

            <div class="remote-card">

              <div class="remote-icon">
                GitHub
              </div>

              <h4>Repositorio remoto</h4>
              <p>archivos + commits + ramas</p>

              <div class="repo-stack">
                <div class="repo-sheet"></div>
                <div class="repo-sheet"></div>
                <div class="repo-sheet"></div>
              </div>

            </div>

            <div class="remote-arrow-zone">

              <div class="direction-line right"></div>

              <div
                class="action-badge"
                style="color:#aeeff1;border-color:#2f6670"
              >
                git clone →
              </div>

              <div class="action-sub">
                Se copia el repositorio entero,
                <br>
                no solo “lo nuevo”.
              </div>

            </div>

            <div class="remote-card">

              <div class="pc-icon"></div>

              <h4>Tu computadora</h4>
              <p>todavía no existía este repo</p>

              <div
                class="repo-stack"
                style="opacity:.25"
              >
                <div class="repo-sheet"></div>
                <div class="repo-sheet"></div>
                <div class="repo-sheet"></div>
              </div>

            </div>

            <div class="clone-copy run">
              REPO
            </div>

            <div class="clone-progress">
              <span></span>
            </div>

            <div class="clone-done">
              ✓ copia local creada
            </div>

          </div>
        `,
      },

      {
        name: "git pull",
        title: "Traés los últimos cambios.",
        lead:
          "pull actualiza tu copia local con commits que existen en GitHub.",
        command: " git pull",
        important:
          "pull trae cambios del remoto hacia tu computadora.",
        sceneTitle:
          "VISUALIZACIÓN · GITHUB → LOCAL",
        caption:
          "Tu repositorio local recibe únicamente los commits que todavía no tenía.",
        scene: () => `
          <div class="remote-stage">

            <div class="remote-explain">
              Pull no copia todo otra vez: trae los commits que te faltan
            </div>

            <div class="remote-card">

              <div class="remote-icon">
                GitHub
              </div>

              <h4>origin/main</h4>
              <p>más actualizado</p>

              <div class="history">

                <span class="h-dot">
                  <i class="commit-id">A</i>
                </span>

                <span class="h-line"></span>

                <span class="h-dot">
                  <i class="commit-id">B</i>
                </span>

                <span class="h-line"></span>

                <span class="h-dot new">
                  <i class="commit-id">C</i>
                </span>

                <span class="h-line"></span>

                <span class="h-dot new">
                  <i class="commit-id">D</i>
                </span>

              </div>

            </div>

            <div class="remote-arrow-zone">

              <div class="direction-line right"></div>

              <div
                class="action-badge"
                style="color:#aeeff1;border-color:#2f6670"
              >
                git pull →
              </div>

              <div class="action-sub">
                Tu PC ya tiene A y B.
                <br>
                Solo necesita C y D.
              </div>

            </div>

            <div class="remote-card">

              <div class="pc-icon"></div>

              <h4>Repositorio local</h4>
              <p>antes del pull</p>

              <div class="history">

                <span class="h-dot">
                  <i class="commit-id">A</i>
                </span>

                <span class="h-line"></span>

                <span class="h-dot">
                  <i class="commit-id">B</i>
                </span>

              </div>

            </div>

            <span
              class="delta-commit pull-one run"
            ></span>

            <span
              class="delta-commit pull-two run"
            ></span>

            <div class="remote-done">
              ✓ tu repo local ahora también tiene C y D
            </div>

          </div>
        `,
      },
    ],
  },

  {
    name: "Capítulo 3",
    title: "Branches y equipo",
    desc:
      "Crear ramas, cambiar de contexto, unir historias y resolver conflictos.",
    items: [
      {
        name: "git branch",
        title: "Creás una nueva línea de historia.",
        lead:
          "Una branch nace desde un commit existente y permite trabajar sin modificar directamente main.",
        command: " git branch feature-ui",
        important:
          "branch crea otra línea de trabajo, pero vos seguís parado en main hasta hacer switch.",
        sceneTitle:
          "VISUALIZACIÓN · UNA RAMA NACE DESDE B",
        caption:
          "La línea violeta nace desde B. main sigue avanzando por su propia línea.",
        scene: () => `
          <div class="graph-wrap">

            <svg
              class="graph-svg"
              viewBox="0 0 820 430"
            >

              <defs>

                <marker
                  id="arrowBlue"
                  markerWidth="10"
                  markerHeight="10"
                  refX="7"
                  refY="3"
                  orient="auto"
                >
                  <path
                    d="M0,0 L0,6 L8,3 z"
                    class="arrow-main"
                  />
                </marker>

                <marker
                  id="arrowPurple"
                  markerWidth="10"
                  markerHeight="10"
                  refX="7"
                  refY="3"
                  orient="auto"
                >
                  <path
                    d="M0,0 L0,6 L8,3 z"
                    class="arrow-feature"
                  />
                </marker>

              </defs>

              <path
                class="main-path"
                d="M90 275 C180 275 235 275 300 275 S490 275 690 275"
                marker-end="url(#arrowBlue)"
              />

              <path
                class="feature-path branch-anim"
                d="M300 275 C330 250 335 190 370 155 C410 115 500 115 590 155"
                marker-end="url(#arrowPurple)"
              />

              <circle
                class="node-main"
                cx="110"
                cy="275"
                r="13"
              />

              <circle
                class="node-common"
                cx="300"
                cy="275"
                r="13"
              />

              <circle
                class="node-main"
                cx="520"
                cy="275"
                r="13"
              />

              <circle
                class="node-feature"
                cx="395"
                cy="145"
                r="13"
              />

              <circle
                class="node-feature"
                cx="570"
                cy="145"
                r="13"
              />

            </svg>

            <div
              class="commit-name-node"
              style="left:94px;top:299px"
            >
              A
            </div>

            <div
              class="commit-name-node"
              style="left:284px;top:299px"
            >
              B
            </div>

            <div
              class="commit-name-node"
              style="left:504px;top:299px"
            >
              C
            </div>

            <div
              class="commit-name-node"
              style="left:379px;top:169px"
            >
              D
            </div>

            <div
              class="commit-name-node"
              style="left:554px;top:169px"
            >
              E
            </div>

            <div
              class="graph-label"
              style="left:650px;top:255px"
            >
              main
            </div>

            <div
              class="graph-label feature"
              style="left:592px;top:118px"
            >
              feature-ui
            </div>

            <div
              class="graph-note"
              style="left:30px;top:60px"
            >
              <b>La rama nace acá</b>
              feature-ui parte exactamente desde el commit B.
            </div>

          </div>
        `,
      },

      {
        name: "git switch",
        title: "Cambiás a qué rama estás parado.",
        lead:
          "switch mueve tu contexto de trabajo. Tus próximos commits caerán en la rama activa.",
        command: " git switch feature-ui",
        important:
          "switch cambia la rama activa; no crea ni mezcla commits.",
        sceneTitle:
          "VISUALIZACIÓN · HEAD SALTA DE MAIN A FEATURE-UI",
        caption:
          "HEAD indica dónde estás trabajando. Después del switch, apunta a feature-ui.",
        scene: () => `
          <div class="graph-wrap">

            <svg
              class="graph-svg"
              viewBox="0 0 820 430"
            >

              <defs>

                <marker
                  id="ab"
                  markerWidth="10"
                  markerHeight="10"
                  refX="7"
                  refY="3"
                  orient="auto"
                >
                  <path
                    d="M0,0 L0,6 L8,3 z"
                    class="arrow-main"
                  />
                </marker>

                <marker
                  id="ap"
                  markerWidth="10"
                  markerHeight="10"
                  refX="7"
                  refY="3"
                  orient="auto"
                >
                  <path
                    d="M0,0 L0,6 L8,3 z"
                    class="arrow-feature"
                  />
                </marker>

              </defs>

              <path
                class="main-path"
                d="M90 275 C180 275 235 275 300 275 S490 275 690 275"
                marker-end="url(#ab)"
              />

              <path
                class="feature-path"
                d="M300 275 C330 250 335 190 370 155 C410 115 500 115 590 155"
                marker-end="url(#ap)"
              />

              <circle
                class="node-main"
                cx="110"
                cy="275"
                r="13"
              />

              <circle
                class="node-common"
                cx="300"
                cy="275"
                r="13"
              />

              <circle
                class="node-main"
                cx="520"
                cy="275"
                r="13"
              />

              <circle
                class="node-feature"
                cx="395"
                cy="145"
                r="13"
              />

              <circle
                class="node-feature"
                cx="570"
                cy="145"
                r="13"
              />

            </svg>

            <div
              class="commit-name-node"
              style="left:94px;top:299px"
            >
              A
            </div>

            <div
              class="commit-name-node"
              style="left:284px;top:299px"
            >
              B
            </div>

            <div
              class="commit-name-node"
              style="left:504px;top:299px"
            >
              C
            </div>

            <div
              class="commit-name-node"
              style="left:379px;top:169px"
            >
              D
            </div>

            <div
              class="commit-name-node"
              style="left:554px;top:169px"
            >
              E
            </div>

            <div
              class="graph-label"
              style="left:650px;top:255px"
            >
              main
            </div>

            <div
              class="graph-label feature"
              style="left:592px;top:118px"
            >
              feature-ui
            </div>

            <div
              class="graph-label head"
              style="left:610px;top:300px;opacity:.35"
            >
              HEAD → main
            </div>

            <div
              class="graph-label head head-jump"
              style="left:478px;top:68px"
            >
              HEAD → feature-ui
            </div>

            <div
              class="graph-note"
              style="left:28px;top:58px"
            >
              <b>Solo cambia tu posición</b>
              El historial no se une ni se modifica:
              simplemente ahora trabajás sobre feature-ui.
            </div>

          </div>
        `,
      },

      {
        name: "git merge",
        title: "Unís dos historias en un mismo punto.",
        lead:
          "merge integra el trabajo de una branch dentro de otra.",
        command: " git merge feature-ui",
        important:
          "merge reúne ambas líneas. Si Git puede resolverlo solo, crea el punto de unión automáticamente.",
        sceneTitle:
          "VISUALIZACIÓN · MAIN Y FEATURE CONVERGEN EN F",
        caption:
          "F recibe dos caminos: uno desde C (main) y otro desde E (feature-ui). Eso representa la integración.",
        scene: () => `
          <div class="graph-wrap">

            <svg
              class="graph-svg"
              viewBox="0 0 820 430"
            >

              <defs>

                <marker
                  id="amb"
                  markerWidth="10"
                  markerHeight="10"
                  refX="7"
                  refY="3"
                  orient="auto"
                >
                  <path
                    d="M0,0 L0,6 L8,3 z"
                    class="arrow-main"
                  />
                </marker>

                <marker
                  id="amp"
                  markerWidth="10"
                  markerHeight="10"
                  refX="7"
                  refY="3"
                  orient="auto"
                >
                  <path
                    d="M0,0 L0,6 L8,3 z"
                    class="arrow-feature"
                  />
                </marker>

                <marker
                  id="amg"
                  markerWidth="10"
                  markerHeight="10"
                  refX="7"
                  refY="3"
                  orient="auto"
                >
                  <path
                    d="M0,0 L0,6 L8,3 z"
                    class="arrow-merge"
                  />
                </marker>

              </defs>

              <path
                class="main-path"
                d="M90 280 C180 280 235 280 300 280 S455 280 520 280"
              />

              <path
                class="feature-path"
                d="M300 280 C330 250 335 195 370 160 C410 120 495 120 565 160"
              />

              <path
                class="merge-path merge-anim"
                d="M520 280 C590 280 620 280 680 280"
                marker-end="url(#amg)"
              />

              <path
                class="merge-path merge-anim"
                d="M565 160 C595 165 625 210 680 280"
                marker-end="url(#amg)"
              />

              <circle
                class="node-main"
                cx="110"
                cy="280"
                r="13"
              />

              <circle
                class="node-common"
                cx="300"
                cy="280"
                r="13"
              />

              <circle
                class="node-main"
                cx="520"
                cy="280"
                r="13"
              />

              <circle
                class="node-feature"
                cx="395"
                cy="150"
                r="13"
              />

              <circle
                class="node-feature"
                cx="565"
                cy="150"
                r="13"
              />

              <circle
                class="node-merge merge-pop"
                cx="680"
                cy="280"
                r="15"
              />

            </svg>

            <div
              class="commit-name-node"
              style="left:94px;top:305px"
            >
              A
            </div>

            <div
              class="commit-name-node"
              style="left:284px;top:305px"
            >
              B
            </div>

            <div
              class="commit-name-node"
              style="left:504px;top:305px"
            >
              C
            </div>

            <div
              class="commit-name-node"
              style="left:379px;top:175px"
            >
              D
            </div>

            <div
              class="commit-name-node"
              style="left:549px;top:175px"
            >
              E
            </div>

            <div
              class="commit-name-node"
              style="left:664px;top:305px"
            >
              F
            </div>

            <div
              class="graph-label"
              style="left:468px;top:242px"
            >
              main
            </div>

            <div
              class="graph-label feature"
              style="left:575px;top:120px"
            >
              feature-ui
            </div>

            <div
              class="graph-label merge"
              style="left:700px;top:245px"
            >
              merge commit F
            </div>

            <div
              class="graph-note"
              style="left:28px;top:55px"
            >
              <b>Dos entradas → un punto</b>
              F tiene como padres a C y E.
              Esa doble conexión hace visible el merge.
            </div>

          </div>
        `,
      },

      {
        name: "merge conflict",
        title: "Dos cambios chocan y Git necesita ayuda.",
        lead:
          "Si ambas ramas modifican la misma parte del archivo, Git no puede decidir automáticamente.",
        command: " git merge feature-ui",
        important:
          "un conflicto no rompe el proyecto: solo deja una decisión pendiente.",
        sceneTitle:
          "VISUALIZACIÓN · CONFLICTO",
        caption:
          "Git te muestra ambas versiones para que elijas una o las combines.",
        scene: () => `
          <div>

            <div class="conflict">

              <div class="conflict-head">
                <span>src/App.tsx</span>
                <span style="color:#ff9cac">
                  CONFLICT
                </span>
              </div>

              <div style="padding:14px 0">

                <div class="crow red">
                  <span style="color:#4e6380">
                    14
                  </span>
                  <span>
                    &lt;&lt;&lt;&lt;&lt;&lt; HEAD
                  </span>
                </div>

                <div class="crow red">
                  <span style="color:#4e6380">
                    15
                  </span>
                  <span>
                    &lt;button&gt;Start lesson&lt;/button&gt;
                  </span>
                </div>

                <div class="crow blue">
                  <span style="color:#4e6380">
                    16
                  </span>
                  <span>
                    =======
                  </span>
                </div>

                <div class="crow blue">
                  <span style="color:#4e6380">
                    17
                  </span>
                  <span>
                    &lt;button&gt;Launch tutorial&lt;/button&gt;
                  </span>
                </div>

                <div class="crow blue">
                  <span style="color:#4e6380">
                    18
                  </span>
                  <span>
                    &gt;&gt;&gt;&gt;&gt;&gt; feature-ui
                  </span>
                </div>

              </div>

              <div class="resolve">
                <span>Usar main</span>
                <span>Usar feature</span>
                <span class="best">
                  Combinar manualmente
                </span>
              </div>

            </div>

          </div>
        `,
      },
    ],
  },
];

let currentChapter = 0;
let currentItem = 0;

const get = (id) => document.getElementById(id);

const chaptersElement = get("chapters");
const tabsElement = get("tabs");
const sceneElement = get("scene");

function renderChapters() {
  chaptersElement.innerHTML = chapters
    .map(
      (chapter, index) => `
        <div
          class="chapter ${
            index === currentChapter
              ? "active"
              : ""
          }"
          data-chapter="${index}"
        >
          <small>
            ${chapter.name}
          </small>

          <h3>
            ${chapter.title}
          </h3>

          <p>
            ${chapter.desc}
          </p>
        </div>
      `
    )
    .join("");

  const chapterButtons =
    chaptersElement.querySelectorAll(".chapter");

  chapterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      currentChapter = Number(
        button.dataset.chapter
      );

      currentItem = 0;

      render();
    });
  });
}

function renderTabs() {
  const items =
    chapters[currentChapter].items;

  tabsElement.style.gridTemplateColumns =
    `repeat(${items.length}, 1fr)`;

  tabsElement.innerHTML = items
    .map(
      (item, index) => `
        <div
          class="tab ${
            index === currentItem
              ? "active"
              : ""
          }"
          data-item="${index}"
        >
          <small>
            ${chapters[currentChapter].title}
          </small>

          <strong>
            ${item.name}
          </strong>
        </div>
      `
    )
    .join("");

  const tabButtons =
    tabsElement.querySelectorAll(".tab");

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      currentItem = Number(
        button.dataset.item
      );

      renderContent();
    });
  });
}

function pulseTerminal() {
  const terminal = get("term");

  terminal.classList.remove("run");

  void terminal.offsetWidth;

  terminal.classList.add("run");
}

function renderContent() {
  const chapter =
    chapters[currentChapter];

  const item =
    chapter.items[currentItem];

  get("chapterLabel").textContent =
    chapter.title;

  get("title").textContent =
    item.title;

  get("lead").textContent =
    item.lead;

  get("command").textContent =
    item.command;

  get("important").textContent =
    item.important;

  get("sceneTitle").textContent =
    item.sceneTitle;

  get("caption").textContent =
    item.caption;

  sceneElement.innerHTML =
    item.scene();

  pulseTerminal();

  renderTabs();
}

function render() {
  renderChapters();
  renderContent();
}

get("prev").addEventListener(
  "click",
  () => {
    if (currentItem > 0) {
      currentItem--;
    } else if (currentChapter > 0) {
      currentChapter--;

      currentItem =
        chapters[currentChapter]
          .items.length - 1;
    }

    render();
  }
);

get("next").addEventListener(
  "click",
  () => {
    const items =
      chapters[currentChapter].items;

    if (
      currentItem <
      items.length - 1
    ) {
      currentItem++;
    } else if (
      currentChapter <
      chapters.length - 1
    ) {
      currentChapter++;

      currentItem = 0;
    }

    render();
  }
);

get("replay").addEventListener(
  "click",
  () => {
    renderContent();
  }
);

render();