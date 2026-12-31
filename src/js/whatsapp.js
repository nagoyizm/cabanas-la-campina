// Botón verde de WhatsApp (todas las páginas).
// Antes de abrir el chat ofrece las respuestas que ya están en la web. Escribir queda siempre a un toque más.
(function () {
    const boton = document.querySelector('#logoWsp a');
    if (!boton) return;

    const OPCIONES = [
        ['Fotos y qué incluye', 'Cabañas y suites', '/#cabanas'],
        ['Tarifas y promociones', 'Valores por noche', '/tarifas'],
        ['Preguntas frecuentes', 'Horarios, mascotas, niños, piscina', '/#preguntas'],
    ];

    const estilo = document.createElement('style');
    estilo.textContent = `
        #ayudaWsp { display: none; position: fixed; right: 16px; bottom: 76px; z-index: 9999; width: min(320px, calc(100vw - 32px)); max-height: calc(100vh - 130px); overflow-y: auto; background: #F6F1E4; color: #2b2b26; border-radius: 12px; padding: 1rem; box-shadow: 0 6px 24px rgba(0,0,0,.35); font: 400 1rem/1.35 Poppins, sans-serif; }
        #ayudaWsp.abierta { display: block; }
        #ayudaWsp p { margin: 0 2.5rem .75rem 0; font-weight: 700; color: #2D5132; }
        #ayudaWsp a { display: block; padding: .65rem .8rem; margin-top: .5rem; border-radius: 8px; background: #fff; border: 1px solid #d9cfb4; color: #2D5132; font-weight: 600; text-decoration: none; }
        #ayudaWsp a:hover { background: #E3D7BB; }
        #ayudaWsp a small { display: block; font-size: .85rem; font-weight: 400; color: #55534a; }
        #ayudaWsp a.chat { margin-top: .9rem; background: #2D5132; border-color: #2D5132; color: #fff; text-align: center; }
        #ayudaWsp button { position: absolute; top: .4rem; right: .4rem; width: 44px; height: 44px; font-size: 1.5rem; line-height: 1; color: #2D5132; background: none; border: 0; cursor: pointer; }`;
    document.head.appendChild(estilo);

    const panel = document.createElement('div');
    panel.id = 'ayudaWsp';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Ayuda');
    panel.innerHTML = `<button type="button" aria-label="Cerrar">&times;</button><p>¿Qué necesita saber?</p>`
        + OPCIONES.map(([t, s, h]) => `<a href="${h}">${t}<small>${s}</small></a>`).join('')
        + `<a class="chat" href="${boton.href}" target="_blank" rel="noopener">Escribir por WhatsApp</a>`;
    document.body.appendChild(panel);

    const abrir = si => {
        panel.classList.toggle('abierta', si);
        boton.setAttribute('aria-expanded', si);
        const duda = document.getElementById('duda');
        if (duda) duda.style.visibility = si ? 'hidden' : '';
    };
    boton.setAttribute('aria-expanded', 'false');
    boton.addEventListener('click', e => { e.preventDefault(); abrir(!panel.classList.contains('abierta')); });
    document.addEventListener('click', e => { if (!panel.contains(e.target) && !boton.contains(e.target)) abrir(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') abrir(false); });
    panel.addEventListener('click', e => {
        const enlace = e.target.closest('a');
        if (enlace && enlace.getAttribute('href').startsWith('/#')) {
            // En la portada usa el mismo desplazamiento del menú
            const menu = document.querySelector(`#navbar a[href="${enlace.getAttribute('href').slice(1)}"]`);
            if (menu) { e.preventDefault(); menu.click(); }
        }
        if (enlace || e.target.closest('button')) abrir(false);
    });
})();
