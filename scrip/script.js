const cepInput = document.getElementById('cep'); //const é uma variável que não muda// //let é uma variável que pode mudar//
const alerta = document.getElementById('alert');
const cardResultado = document.getElementById('cardResultado');

function mostrarAlerta(mensagem) {
   alerta.textContent = mensagem;
   alerta.classList.remove('d-none'); //vai olhar pra classe d-none e remover ela//
   cardResultado.classList.add('d-none'); //adiciona a classe d-none para esconder o card de confirmação//

    setTimeout(
        () => { 
            alerta.classList.add('d-none'); 
        } , 5000 //segundos//
    )
}

cepInput.addEventListener(
    "blur", () => {
        let cep = cepInput.value.replace(/\D/g, ''); //expressão regular para aceitar apenas números// //g = global//

        if(cep.length !==8){
        mostrarAlerta("CEP inválido. Deve conter 8 números."); //ve o numero de caracteres//
        return
        }
        fetch(`https://viacep.com.br/ws/${cep}/json/`) //json = javascript object notation//api//
        .then(response => response.json() ) //responder ou alcançar o formato json//
        .then(
            dados => {
                if(dados.erro){
                    mostrarAlerta("CEP não encontrado."); //se o cep não for encontrado//
                    return;
                }
                alerta.classList.add('d-none'); //esconde o alerta//
                document.getElementById('logradouro').value = dados.logradouro;
                document.getElementById('bairro').value = dados.bairro;
                document.getElementById('cidade').value = dados.localidade;
                document.getElementById('estado').value = dados.uf;
                
                document.getElementById('resCep').textContent = cep;
                document.getElementById('resLogradouro').textContent = dados.logradouro;
                document.getElementById('resBairro').textContent = dados.bairro;
                document.getElementById('resCidade').textContent = dados.localidade;
                document.getElementById('resUf').textContent = dados.uf;

                cardResultado.classList.remove('d-none'); //mostra o card de confirmação//
            }
        ).catch((error) => {
            mostrarAlerta("Erro ao buscar o CEP. Tente novamente mais tarde.");
            console.error("Erro na requisição:", error);
        });
    }
)
