/* ==========================================================
   StudioContent — motor de sprites pixel-art
   Cada sprite es una lista de frames; cada frame, filas de texto.
   Letras = color de la paleta, "." = transparente.
   Uso: <canvas class="px" data-sprite="sleep" data-scale="8"></canvas>
   ========================================================== */
(function () {
    'use strict';

    const PALETTE = {
        o: '#D97757', // terracota
        d: '#B5573A', // terracota oscuro
        p: '#E8B4A0', // durazno
        c: '#FAF9F5', // crema
        k: '#1F1E1D', // tinta
        g: '#8FBF7F', // verde terminal
        m: '#6B6862', // gris
        r: '#FF0033', // rojo YouTube
        w: '#FFFFFF', // blanco
        v: '#8A3AB9', // violeta Instagram
        i: '#E1306C', // rosa Instagram
        y: '#FCAF45'  // amarillo Instagram
    };

    const SPRITES = {
        /* Mascota dormida (respira) */
        sleep: {
            fps: 1.1,
            frames: [
                [
                    '................',
                    '................',
                    '..oo........oo..',
                    '.opoo......oopo.',
                    '.oooooooooooooo.',
                    'oooooooooooooooo',
                    'ookkkooooookkkoo',
                    'oooooopppooooooo',
                    'ooooooopdooooooo',
                    'oooooooooooooooo',
                    '.dddddddddddddd.'
                ],
                [
                    '................',
                    '..oo........oo..',
                    '.opoo......oopo.',
                    '.oooooooooooooo.',
                    'oooooooooooooooo',
                    'oooooooooooooooo',
                    'ookkkooooookkkoo',
                    'oooooopppooooooo',
                    'ooooooopdooooooo',
                    'oooooooooooooooo',
                    '.dddddddddddddd.'
                ]
            ]
        },
        /* Mascota despierta (parpadea) */
        awake: {
            fps: 2,
            frames: [
                [
                    '..oo........oo..',
                    '.opoo......oopo.',
                    '.oooooooooooooo.',
                    'oooooooooooooooo',
                    'ookkooooooookkoo',
                    'ookcooooooookcoo',
                    'oooooopppooooooo',
                    'ooooookddkoooooo',
                    'oooooookkooooooo',
                    'oooooooooooooooo',
                    '.ddd........ddd.'
                ],
                [
                    '..oo........oo..',
                    '.opoo......oopo.',
                    '.oooooooooooooo.',
                    'oooooooooooooooo',
                    'ookkooooooookkoo',
                    'ookcooooooookcoo',
                    'oooooopppooooooo',
                    'ooooookddkoooooo',
                    'oooooookkooooooo',
                    'oooooooooooooooo',
                    '.ddd........ddd.'
                ],
                [
                    '..oo........oo..',
                    '.opoo......oopo.',
                    '.oooooooooooooo.',
                    'oooooooooooooooo',
                    'oooooooooooooooo',
                    'ookkooooooookkoo',
                    'oooooopppooooooo',
                    'ooooookddkoooooo',
                    'oooooookkooooooo',
                    'oooooooooooooooo',
                    '.ddd........ddd.'
                ]
            ]
        },
        /* Mascota caminando */
        walk: {
            fps: 6,
            frames: [
                [
                    '..oo........oo..',
                    '.opoo......oopo.',
                    '.oooooooooooooo.',
                    'oooooooooooooooo',
                    'oooookkooooookko',
                    'oooookcooooookco',
                    'oooooooooppppooo',
                    'oooooooooooooooo',
                    'oooooooooooooooo',
                    '.dd..dd..dd..dd.',
                    '.dd......dd.....'
                ],
                [
                    '................',
                    '..oo........oo..',
                    '.opoo......oopo.',
                    '.oooooooooooooo.',
                    'oooooooooooooooo',
                    'oooookkooooookko',
                    'oooookcooooookco',
                    'oooooooooppppooo',
                    'oooooooooooooooo',
                    '.dd..dd..dd..dd.',
                    '.....dd......dd.'
                ]
            ]
        },
        /* Destello "pensando" */
        spark: {
            fps: 4,
            frames: [
                [
                    '....o....',
                    '....o....',
                    '..o.o.o..',
                    '...ooo...',
                    'ooooooooo',
                    '...ooo...',
                    '..o.o.o..',
                    '....o....',
                    '....o....'
                ],
                [
                    '.........',
                    '.o..o..o.',
                    '..o.o.o..',
                    '...ooo...',
                    '.ooooooo.',
                    '...ooo...',
                    '..o.o.o..',
                    '.o..o..o.',
                    '.........'
                ],
                [
                    '.........',
                    '.........',
                    '..o.o.o..',
                    '...ooo...',
                    '..ooooo..',
                    '...ooo...',
                    '..o.o.o..',
                    '.........',
                    '.........'
                ],
                [
                    '.........',
                    '.o..o..o.',
                    '..o.o.o..',
                    '...ooo...',
                    '.ooooooo.',
                    '...ooo...',
                    '..o.o.o..',
                    '.o..o..o.',
                    '.........'
                ]
            ]
        },
        /* Iconos de servicios */
        doc: {
            fps: 2,
            frames: [
                ['.cccccccc...', '.c......cc..', '.c.oooo..c..', '.c.......c..', '.c.ooooo.c..', '.c.......c..', '.c.ooo...c..', '.c.......c..', '.ccccccccc..'],
                ['.cccccccc...', '.c......cc..', '.c.oooo..c..', '.c.......c..', '.c.ooooo.c..', '.c.......c..', '.c.oooog.c..', '.c.......c..', '.ccccccccc..']
            ]
        },
        film: {
            fps: 3,
            frames: [
                ['cccccccccccc', 'c.cc.cc.cc.c', 'cccccccccccc', 'cooooccppppc', 'cooooccppppc', 'cooooccppppc', 'cccccccccccc', 'c.cc.cc.cc.c', 'cccccccccccc'],
                ['cccccccccccc', 'cc.cc.cc.cc.', 'cccccccccccc', 'cppccooooccp', 'cppccooooccp', 'cppccooooccp', 'cccccccccccc', 'cc.cc.cc.cc.', 'cccccccccccc']
            ]
        },
        bot: {
            fps: 2,
            frames: [
                ['.....g......', '.....c......', '.cccccccccc.', '.c........c.', '.c.oo..oo.c.', '.c.oo..oo.c.', '.c........c.', '.c..gggg..c.', '.cccccccccc.'],
                ['.....o......', '.....c......', '.cccccccccc.', '.c........c.', '.c........c.', '.c.oo..oo.c.', '.c........c.', '.c..gggg..c.', '.cccccccccc.']
            ]
        },
        play: {
            fps: 2,
            frames: [
                ['cccccccccccc', 'c..........c', 'c...oo.....c', 'c...oooo...c', 'c...oooooo.c', 'c...oooo...c', 'c...oo.....c', 'c..........c', 'cccccccccccc'],
                ['cccccccccccc', 'c..........c', 'c...pp.....c', 'c...pppp...c', 'c...pppppp.c', 'c...pppp...c', 'c...pp.....c', 'c..........c', 'cccccccccccc']
            ]
        },
        /* Redes: versiones pixel de los iconos de YouTube e Instagram */
        youtube: {
            fps: 1.5,
            frames: [
                ['..rrrrrrrrrrrr..', '.rrrrrrrrrrrrrr.', 'rrrrrrrrrrrrrrrr', 'rrrrrrwwrrrrrrrr', 'rrrrrrwwwwrrrrrr', 'rrrrrrwwwwwwrrrr', 'rrrrrrwwwwrrrrrr', 'rrrrrrwwrrrrrrrr', 'rrrrrrrrrrrrrrrr', '.rrrrrrrrrrrrrr.', '..rrrrrrrrrrrr..'],
                ['..rrrrrrrrrrrr..', '.rrrrrrrrrrrrrr.', 'rrrrrrrrrrrrrrrr', 'rrrrrrpprrrrrrrr', 'rrrrrrpppprrrrrr', 'rrrrrrpppppprrrr', 'rrrrrrpppprrrrrr', 'rrrrrrpprrrrrrrr', 'rrrrrrrrrrrrrrrr', '.rrrrrrrrrrrrrr.', '..rrrrrrrrrrrr..']
            ]
        },
        instagram: {
            fps: 1.5,
            frames: [
                ['..vvvvvvvvv..', '.v.........v.', 'v........vv.v', 'v....iii....i', 'i...i...i...i', 'i..i.....i..i', 'i..i.....i..i', 'i..i.....i..i', 'y...y...y...y', 'y....yyy....y', 'y...........y', '.y.........y.', '..yyyyyyyyy..'],
                ['..vvvvvvvvv..', '.v.........v.', 'v........yy.v', 'v....iii....i', 'i...i...i...i', 'i..i.....i..i', 'i..i.....i..i', 'i..i.....i..i', 'y...y...y...y', 'y....yyy....y', 'y...........y', '.y.........y.', '..yyyyyyyyy..']
            ]
        },
        person: {
            fps: 2,
            frames: [
                ['....oooo....', '...oooooo...', '...oooooo...', '....oooo....', '............', '..cccccccc..', '.cccccccccc.', '.cccccccccc.', '.cccccccccc.'],
                ['....oooo..g.', '...oooooo...', '...oooooo...', '....oooo....', '............', '..cccccccc..', '.cccccccccc.', '.cccccccccc.', '.cccccccccc.']
            ]
        }
    };

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const actors = [];

    function draw(actor) {
        const sprite = SPRITES[actor.name];
        const frame = sprite.frames[actor.frame % sprite.frames.length];
        const ctx = actor.ctx;
        ctx.clearRect(0, 0, actor.canvas.width, actor.canvas.height);
        for (let y = 0; y < frame.length; y++) {
            const row = frame[y];
            for (let x = 0; x < row.length; x++) {
                const color = PALETTE[row[x]];
                if (!color) continue;
                ctx.fillStyle = color;
                ctx.fillRect(x, y, 1, 1);
            }
        }
    }

    function setup(canvas) {
        const name = canvas.dataset.sprite;
        const sprite = SPRITES[name];
        if (!sprite) return null;
        const scale = parseInt(canvas.dataset.scale || '6', 10);
        const w = sprite.frames[0][0].length;
        const h = sprite.frames[0].length;
        // El canvas mide lo que el sprite; el CSS lo amplía con píxeles nítidos.
        canvas.width = w;
        canvas.height = h;
        canvas.style.width = 'calc(' + w + ' * var(--px, ' + scale + 'px))';
        canvas.style.aspectRatio = w + ' / ' + h;
        const actor = { canvas, ctx: canvas.getContext('2d'), name, frame: 0, last: 0, visible: true };
        draw(actor);
        return actor;
    }

    function setSprite(canvas, name) {
        const actor = actors.find(a => a.canvas === canvas);
        if (!actor || !SPRITES[name] || actor.name === name) return;
        actor.name = name;
        actor.frame = 0;
        canvas.dataset.sprite = name;
        const sprite = SPRITES[name];
        canvas.width = sprite.frames[0][0].length;
        canvas.height = sprite.frames[0].length;
        draw(actor);
    }

    function tick(now) {
        for (const actor of actors) {
            if (!actor.visible) continue;
            const interval = 1000 / SPRITES[actor.name].fps;
            if (now - actor.last >= interval) {
                actor.last = now;
                actor.frame++;
                draw(actor);
            }
        }
        requestAnimationFrame(tick);
    }

    function init() {
        document.querySelectorAll('canvas.px').forEach(canvas => {
            const actor = setup(canvas);
            if (actor) actors.push(actor);
        });
        if (reduceMotion || !actors.length) return;

        // Solo animamos lo que está en pantalla.
        if ('IntersectionObserver' in window) {
            const io = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    const actor = actors.find(a => a.canvas === entry.target);
                    if (actor) actor.visible = entry.isIntersecting;
                });
            });
            actors.forEach(a => io.observe(a.canvas));
        }
        requestAnimationFrame(tick);
    }

    window.Pixel = { setSprite };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
