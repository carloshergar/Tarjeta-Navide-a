const audioVillancico = document.getElementById('audio-villancico');

    const disparadorAbrir = document.querySelector('#abrir, .btn-abrir, .sobre, .tarjeta, input[type="checkbox"]');
    const detailsTarjeta = document.querySelector('details');

    function reproducirVillancico() {
        if (!audioVillancico) return;
        audioVillancico.volume = 0.4;
        audioVillancico.play().catch(() => {});
    }

    if (disparadorAbrir) {
        disparadorAbrir.addEventListener('click', () => {
            if (disparadorAbrir.type === 'checkbox') {
                if (disparadorAbrir.checked) reproducirVillancico();
                else audioVillancico.pause();
            } else {
                reproducirVillancico();
            }
        });
    }

    if (detailsTarjeta) {
        detailsTarjeta.addEventListener('toggle', () => {
            if (detailsTarjeta.open) reproducirVillancico();
            else audioVillancico.pause();
        });
    }