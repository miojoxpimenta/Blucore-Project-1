const formCadastro = document.getElementById("form-cadastro")

formCadastro.addEventListener("submit", function(evento) {
    evento.preventDefault();

    /* pegar o texto digitado em cada Campo*/ 
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;
    const alcunha = document.getElementById("alcunha").value;
   
    const usuario = {
        nome: nome,
        email: email,
        senha: senha,
        alcunha: alcunha
    };
    localStorage.setItem("contaBlueCore", JSON.stringify(usuario));

    alert(`Conta Criada com Sucesso! Bem-vindo ao BlueCore, ${alcunha}.`);

})