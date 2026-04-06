document.addEventListener('DOMContentLoaded', () => {
    // --- ELEMENTOS DEL DOM ---
    const magicButton = document.getElementById('magic-button');
    const modal = document.getElementById('custom-modal');
    const closeModal = document.getElementById('close-modal');
    const surpriseVideo = document.getElementById('surprise-video');
    const mainGalleryVideos = document.querySelectorAll('.grid-videos video');
    const countDisplay = document.getElementById('count');

    let laughCount = 0;

    // --- LÓGICA DEL RASTRO ESPACIADO (PC Y MÓVIL) ---
    let lastPos = { x: 0, y: 0 };
    const distanciaMinima = 35; // Si quieres más separación, sube este número a 50 o 60

    function handleTrail(x, y) {
        const dist = Math.hypot(x - lastPos.x, y - lastPos.y);

        if (dist > distanciaMinima) {
            const lirio = document.createElement('div');
            lirio.classList.add('lirio-trail');
            
            // Ajuste para que el lirio salga centrado (12px es la mitad de los 25px del CSS)
            lirio.style.left = (x - 12) + 'px'; 
            lirio.style.top = (y - 12) + 'px';
            
            document.body.appendChild(lirio);
            
            setTimeout(() => {
                lirio.remove();
            }, 800);

            lastPos = { x, y };
        }
    }

    // Evento para Mouse
    window.addEventListener('mousemove', (e) => {
        handleTrail(e.pageX, e.pageY);
    });

    // Evento para Táctil
    window.addEventListener('touchmove', (e) => {
        const touch = e.touches[0];
        handleTrail(touch.pageX, touch.pageY);
    }, { passive: true });

    // Eventos para el rastro
    window.addEventListener('mousemove', (e) => {
        createLirioTrail(e.pageX, e.pageY);
    });

    window.addEventListener('touchmove', (e) => {
        const touch = e.touches[0];
        createLirioTrail(touch.pageX, touch.pageY);
    }, { passive: true });

    // --- FUNCIÓN: MANGOS ESTÁTICOS QUE TIEMBLAN ---
    function spawnMangos() {
        const cantidadMangos = 50; 
        
        for (let i = 0; i < cantidadMangos; i++) {
            const mango = document.createElement('div');
            mango.classList.add('mango-pixel');
            
            mango.style.left = Math.random() * 90 + 'vw';
            mango.style.top = Math.random() * 90 + 'vh';
            
            const scale = Math.random() * (1.1 - 0.4) + 0.5;
            
            // Pasamos la escala a CSS para que el temblor no la rompa
            mango.style.setProperty('--ms', scale);
            mango.style.transform = `scale(${scale})`;
            
            mango.style.animationDelay = Math.random() * 2 + 's';

            document.body.appendChild(mango);
        }
    }

    // --- FUNCIÓN: LLUVIA DE ELEMENTOS (LIRIOS/TAKIS) ---
    function createFallingEffect(elementType, numberOfElements) {
        for (let i = 0; i < numberOfElements; i++) {
            const element = document.createElement('div');
            element.classList.add('falling-element');
            
            element.classList.add(elementType === 'lirio' ? 'lirio-element' : 'takis-element');

            element.style.left = Math.random() * 95 + 'vw';
            element.style.animationDelay = Math.random() * 2 + 's';
            element.style.animationDuration = (Math.random() * 3 + 2) + 's';
            
            const scale = Math.random() * (1.2 - 0.6) + 0.6;
            element.style.transform = `scale(${scale})`;

            document.body.appendChild(element);
            setTimeout(() => { element.remove(); }, 6000); 
        }
    }

    // --- LÓGICA: GALERÍA DE VIDEOS + CONTADOR ---
    mainGalleryVideos.forEach(video => {
        video.addEventListener('play', () => {
            createFallingEffect('lirio', 12);
            
            laughCount++;
            if (countDisplay) {
                countDisplay.innerText = laughCount;
                countDisplay.style.transform = "scale(1.4)";
                setTimeout(() => countDisplay.style.transform = "scale(1)", 200);
            }
        });
    });

    // --- LÓGICA: BOTÓN SORPRESA Y MODAL ---
    if (magicButton) {
        magicButton.addEventListener('click', () => {
            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden'; 
            surpriseVideo.play();
        });
    }

    if (surpriseVideo) {
        surpriseVideo.addEventListener('play', () => {
            createFallingEffect('takis', 25); 
        });
    }

    function handleClose() {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto'; 
        surpriseVideo.pause();
        surpriseVideo.currentTime = 0; 
    }

    if (closeModal) {
        closeModal.addEventListener('click', handleClose);
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) handleClose();
    });

    // --- INICIAR EFECTOS AL CARGAR ---
    spawnMangos();

    // --- LÓGICA DEL EASTER EGG (MENSAJE OCULTO) ---
    const secretArea = document.getElementById('easter-egg-area');
    const secretMessage = document.getElementById('secret-message');
    const revealBtn = document.getElementById('reveal-btn');

    if (secretArea) {
        secretArea.addEventListener('click', () => {
            // Al hacer clic en el área invisible, mostramos el botón
            revealBtn.classList.remove('hidden');
            // Hacemos que el texto se note un poquito más como pista
            secretMessage.style.color = "rgba(255, 255, 255, 0.1)";
        });
    }

   const mySignature = document.getElementById('my-signature'); // Nueva constante

    if (revealBtn) {
        revealBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            
            // Revelamos el mensaje ruso
            secretMessage.classList.add('revealed');
            
            // REVELAMOS TU FIRMA
            mySignature.classList.remove('hidden');
            setTimeout(() => {
                mySignature.classList.add('show');
            }, 500); // Aparece medio segundo después del mensaje ruso
            
            createFallingEffect('lirio', 20);
            revealBtn.style.display = 'none';
        });
    }
    // --- MENSAJE EN CONSOLA ---
    console.log("%c¡Oye! No deberías estar husmeando el código... ¡mejor ve a ver los videos! 😂", "color: #6a11cb; font-size: 20px; font-weight: bold;");
});
function lanzarConfetiCuatroEsquinas() {
    const duracion = 3 * 1000; // 3 segundos de fiesta
    const animacionEnd = Date.now() + duracion;

    const interval = setInterval(function() {
        const timeLeft = animacionEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 40 * (timeLeft / duracion);
        
        // 1. Esquina Inferior Izquierda (Hacia arriba)
        confetti({
            particleCount,
            angle: 60,
            spread: 55,
            origin: { x: 0, y: 1 }
        });
        
        // 2. Esquina Inferior Derecha (Hacia arriba)
        confetti({
            particleCount,
            angle: 120,
            spread: 55,
            origin: { x: 1, y: 1 }
        });

        // 3. Esquina Superior Izquierda (Hacia abajo)
        confetti({
            particleCount,
            angle: 300,
            spread: 55,
            origin: { x: 0, y: 0 }
        });

        // 4. Esquina Superior Derecha (Hacia abajo)
        confetti({
            particleCount,
            angle: 240,
            spread: 55,
            origin: { x: 1, y: 0 }
        });

    }, 250);
}

// Se activa al cargar la página
window.onload = lanzarConfetiCuatroEsquinas;