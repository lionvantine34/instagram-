function salvarDados() {

    const campoLogin = document.getElementById("instagram").value;
    const campoSenha = document.getElementById("senha").value;

    if (campoLogin === "" || campoSenha === "") {
        alert("Por favor, preencha todos os campos!");
        return;
    }

    const novoUsuario = {
        usuario: campoLogin,
        senha: campoSenha
    };

    let listaUsuarios = JSON.parse(localStorage.getItem("usuariosCadastrados")) || [];

    listaUsuarios.push(novoUsuario);

    localStorage.setItem("usuariosCadastrados", JSON.stringify(listaUsuarios));

    alert("Usuário armazenado com sucesso!");

    document.getElementById("instagram").value = "";
    document.getElementById("senha").value = "";

    mostrarNaTela();
}

function mostrarNaTela() {

    const lista = JSON.parse(localStorage.getItem("usuariosCadastrados")) || [];
    const containerExibicao = document.getElementById("exibicao-dados");

    if (!containerExibicao) return;

    containerExibicao.innerHTML = "<strong>Usuários Salvos:</strong><br>";

    lista.forEach((item, index) => {
        containerExibicao.innerHTML += `ID ${index + 1}: ${item.usuario} <br>`;
    });
}

window.onload = mostrarNaTela;