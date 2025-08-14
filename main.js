const buttonGerarFrase = document.getElementById('gerar-frase');
const divFraseGerada = document.getElementById('frase-gerada');

buttonGerarFrase.addEventListener('click', async () => {

    buttonGerarFrase.disabled = true;
    buttonGerarFrase.innerHTML = 'Sussurando...';

    try {
        const response = await fetch('http://localhost:3001/api/frases')

        if (response.status === 500) {
            divFraseGerada.innerHTML = `
                O silêncio da conexão ecoa no vazio...
            `
            return;
        }

        divFraseGerada.style.animation = 'none';
        divFraseGerada.offsetHeight;
        divFraseGerada.style.animation = '';

        if (response.status === 200) {
            const data = await response.json()
            divFraseGerada.innerHTML = `
                ${data.frase}
            `
        }
    } catch (error) {

        divFraseGerada.style.animation = 'none';
        divFraseGerada.offsetHeight;
        divFraseGerada.style.animation = '';

        divFraseGerada.innerHTML = `
            O silêncio da conexão ecoa no vazio...
        `
    } finally {
        buttonGerarFrase.disabled = false;
        buttonGerarFrase.innerHTML = 'Revelar outro fragmento';
    }

})