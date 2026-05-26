const img = document.getElementById("fotoDogs")
const btn = document.getElementById("gerarFoto")
const message = document.getElementById("message")

async function mudarFotoDog() {
    message.textContent = "Carregando..."
    btn.disabled = true

    try {
        const response = await fetch("https://dog.ceo/api/breeds/image/random")
        if (!response.ok) {
            throw new Error(`Resposta inválida: ${response.status}`)
        }

        const data = await response.json()
        img.src = data.message
        img.alt = "Foto aleatória de doguinho"
        message.textContent = "Pronto! Aqui está mais uma fofura. Clique novamente para outra."
    } catch (error) {
        console.error(error)
        message.textContent = "Ops! Não foi possível carregar a imagem. Tente novamente mais tarde."
    } finally {
        btn.disabled = false
    }
}

btn.addEventListener("click", mudarFotoDog)
