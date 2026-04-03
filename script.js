document.addEventListener('DOMContentLoaded', () => {
    const textInput = document.getElementById('text-input');
    const letterCountDisplay = document.getElementById('letter-count');
    const wordCountDisplay = document.getElementById('word-count');
    const letterProgress = document.getElementById('letter-progress');
    const wordProgress = document.getElementById('word-progress');

    /**
     * Actualiza los contadores en tiempo real
     */
    const updateCounters = () => {
        const text = textInput.value;

        // 1. Conteo de LETRAS solamente (Excluye espacios, números y símbolos)
        // Usamos una regex que incluye caracteres latinos y tildes
        const letters = text.match(/[a-záéíóúüñ]/gi) || [];
        const letterCount = letters.length;

        // 2. Conteo de PALABRAS (Cualquier bloque separado por espacios)
        // Esto permite que contraseñas con símbolos cuenten como una sola palabra
        const words = text.trim() === "" ? [] : text.trim().split(/\s+/);
        const wordCount = words.length;

        // Actualizar UI con animación suave
        animateValue(letterCountDisplay, parseInt(letterCountDisplay.innerText), letterCount, 300);
        animateValue(wordCountDisplay, parseInt(wordCountDisplay.innerText), wordCount, 300);

        // Actualizar Barras de Progreso (Efecto Visual)
        // Escalamos a un máximo de 500 para las letras y 100 para palabras como referencia visual
        const letterWidth = Math.min((letterCount / 500) * 100, 100);
        const wordWidth = Math.min((wordCount / 100) * 100, 100);
        
        letterProgress.style.width = `${letterWidth}%`;
        wordProgress.style.width = `${wordWidth}%`;

        // Si hay texto, añadimos un pulso al card correspondiente
        if (letterCount > 0) {
            document.getElementById('card-letters').classList.add('active');
        } else {
            document.getElementById('card-letters').classList.remove('active');
        }
    };

    /**
     * Función para animar el cambio de los números
     */
    function animateValue(obj, start, end, duration) {
        if (start === end) return;
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.innerHTML = Math.floor(progress * (end - start) + start);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                obj.innerHTML = end;
            }
        };
        window.requestAnimationFrame(step);
    }

    // Escuchar el evento de entrada
    textInput.addEventListener('input', updateCounters);

    // Efecto de enfoque inicial
    textInput.focus();
});
