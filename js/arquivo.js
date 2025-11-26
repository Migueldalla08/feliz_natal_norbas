
document.getElementById('cartinha-form').addEventListener('submit', function(event) {
    event.preventDefault();
    const nome = document.getElementById('nome').value.trim();
    const cartinhaTexto = document.getElementById('cartinha-texto').value.trim();
    if(nome && cartinhaTexto) {
        const resposta = `Obrigado, ${nome}, sua cartinha foi enviada para o Papai Noel!`;
        document.getElementById('resposta').textContent = resposta;
        this.reset();
    }
});
