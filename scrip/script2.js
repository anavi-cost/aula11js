const cepInput = document.getElementById('cep');
const alert = document.getElementById('alert');
const cardResultado = document.getElementById('cardResultado');

function mostrarAlerta(mensagem) {
    alert.textContent = mensagem;
    alert.classList.remove('d-none');
    
    cardResultado.classList.add('d-none');

    setTimeout( 
        () => {
            alert.classList.add('d-none');
        }, 5000
    )
}

cepInput.addEventListener(
        "blur", () => {
            let cep = cepInput.value.replace(/\D/g, '');

            if(cep.length !==8){
                mostrarAlerta("Cep Inválido. Favor informar 8 dígitos.")
                return
            }
        
            fetch(`https://viacep.com.br/ws/${cep}/json/`) //javascript object notation
            .then(response => response.json()) //responder ou alcançar o formato json
            .then(
                dados => {
                    if(dados.erro){
                        mostrarAlerta("Cep não encontrado!")
                        return
                    }
                    alert.classList.add('d-none');
                    //preencher os inputs
                    document.getElementById('logradouro').value = dados.logradouro;
                    document.getElementById('bairro').value = dados.bairro;
                    document.getElementById('cidade').value = dados.localidade;
                    document.getElementById('uf').value = dados.uf;

                    //preencher o card
                    document.getElementById('resCep').textContent = cep;
                    document.getElementById('resLogradouro').textContent = dados.logradouro;
                    document.getElementById('resBairro').textContent = dados.bairro;
                    document.getElementById('resCidade').textContent = dados.localidade;
                    document.getElementById('resUf').textContent = dados.uf;

                    cardResultado.classList.remove('d-none');
                    
                }
        ).catch(() => {
            mostrarAlerta("Erro ao consultar Cep. Tente novamente mais tarde.")
        })
    }
)