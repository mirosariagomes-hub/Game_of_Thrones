console.log("API do Game of thrones carregada com sucesso!");

let personagens;

fetch("https://thronesapi.com/api/v2/Characters")
.then(response => response.json())
.then(data => personagens = data)
.then(() => mostrarPersonagens());

function mostrarPersonagens(){
    let card= `<div class="card-got bg-white shadow rounded-4 position-relative d-flex flex-column">
                <img src="$imagem" class="escala position-absolute w-100 img-got">
                <p class="favorito p-3 text-end text-warning" id="f$id" onclick="favoritar($id)"><i
                        class="fa-regular fa-star" type="button"></i></p>
                <p class="mt-auto text-center texto-got">$personagem</p>
            </div>`;
    let conteudo =' ';
    for(let personagem of personagens){
        let nome = personagem.fullName;//verificar o nome na api
        let imagem = personagem.imageUrl;//verificar a imagem na api
        let id = personagem.id;

        conteudo += card.replace('$imagem',imagem)
        .replace('$personagem',nome)
        .replaceAll('$id',id);
    }
    document.getElementById("personagens").innerHTML = conteudo;
}
function favoritar() {
    alert("Adicionado aos favoritos!")

}