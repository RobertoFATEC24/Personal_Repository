document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('localForm').addEventListener('submit', function(event) {
        event.preventDefault();
        const local = document.getElementById('local').value;
        const avaliacao = document.getElementById('avaliacao').value;
        const preco = document.getElementById('preco').value;
        const transporte = document.getElementById('transporte').value;

        const dadosLocal = {
            local: local,
            avaliacao: avaliacao,
            preco: preco,
            transporte: transporte
        };

        let dadosLocais = JSON.parse(localStorage.getItem('dadosLocais')) || [];
        dadosLocais.push(dadosLocal);
        localStorage.setItem('dadosLocais', JSON.stringify(dadosLocais));

        displayDadosLocais();
    });

    function displayDadosLocais() {
        const dadosSection = document.getElementById('dadosSection');
        const dadosLocais = JSON.parse(localStorage.getItem('dadosLocais')) || [];
        dadosSection.innerHTML = '';

        if (dadosLocais.length > 0) {
            dadosLocais.forEach(dados => {
                dadosSection.innerHTML += `
                    <p><strong>Local:</strong> ${dados.local}</p>
                    <p><strong>Avaliação:</strong> ${dados.avaliacao} estrelas</p>
                    <p><strong>Preço:</strong> R$ ${dados.preco}</p>
                    <p><strong>Meios de Transporte:</strong> ${dados.transporte}</p>
                    <hr>
                `;
            });
        } else {
            dadosSection.innerHTML = '<p>Nenhum dado encontrado.</p>';
        }
    }

    displayDadosLocais();
});
fetch('script.js')
    .then(response => response.text())
    .then(scriptContent => {
        const scriptElement = document.createElement('script');
        scriptElement.textContent = scriptContent;
        document.body.appendChild(scriptElement);
    })
    .catch(error => console.error('Erro ao carregar o script:', error));
