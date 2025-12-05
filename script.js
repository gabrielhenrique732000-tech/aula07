const inputCliente = {
    nome: document.querySelector("#nome-cliente"),
    cpf: document.querySelector("#cpf"),
    formulario: document.querySelector("#formulario")

}

const edereco = {
    cep: document.querySelector('#cep'),
    logradouro: document.querySelector('#logradouro'),
    numero: document.querySelector('#numero'),
    complemento: document.querySelector('#complemento'),
    bairro: document.querySelector('#bairro'),
    cidade: document.querySelector('#cidade'),
    uf: document.querySelector('#uf'),
};

cliente.formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    console.log(cliente.nome)
    console.log(cliente.cpf)
});

async function consultarCEP(cep) {
const url = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
const resposta =  await url.json();
//variavel do tipo objeto para receber o cep do usuario 
let cepUsuario = {
    logradouro: resposta.logradouro,
    complemento: resposta.complemento,
    bairro: resposta.bairro,
    cidade: resposta.localide,
    uf: resposta.uf
}


console.log(cepUsuario)
return cepUsuario

//return resposta
}
consultarCEP(cep)
