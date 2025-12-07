function mostrarTexto() {
    // pega o que foi digitado
    const textoDigitado = document.getElementById("texto").value;

    // insere o texto no parágrafo
    document.getElementById("resultado").textContent = textoDigitado;
}