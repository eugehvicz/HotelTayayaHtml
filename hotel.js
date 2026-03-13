const apiUrl =   "http://localhost:5241/api/Hoteis";
const formHotel = document.getElementById("form-group")
const divHotel = document.getElementById("hoteis")
async function buscarHoteis() {
    try{
        const resposta = await fetch(apiUrl);
        if(!resposta.ok){
            throw new Error (`Erro HTTP: ${resposta.status}`);
        }
        const dados = await resposta.json();
        divHotel.innerHTML = "";
        dados.forEach((dado) => {
            let hoteis = document.createElement("div");
            hoteis.classList.add("hotel");
            hoteis.innerHTML = `<h2> ${dado.nome}</h2>
                   <p>Id: ${dado.id} </p>
                   <p>Estrelas: ${"⭐".repeat (dado.qtdEstrelas)} </p>
                   <button  onclick="mostrarDetalhes(${dado.id})">Ver Detalhes </button>
                   <div id ="detalhes_hotel_${dado.id}" style="display: none;"></div>`;

                   divHotel.appendChild(hoteis);
        });
    }catch (error) {
    console.log("Erro ao buscar os dados:", error);
  } 
}

async function mostrarDetalhes(hotelId) {
    const detalhesDiv = document.getElementById(`detalhes_hotel_${hotelId}`);
    if(detalhesDiv.style.display ==="none"){
        detalhesDiv.style.display = "block";
        mostrarQuartos(hotelId);
    } else{
        detalhesDiv.style.display = "none";
        detalhesDiv.innerHTML = "";
    }
    
}

async function mostrarQuartos(hotelId) {
    try{
        const resposta = await fetch (`${apiUrl}/${hotelId}`);
        if(resposta.ok){
            const hotel = await resposta.json();
            console.log("quartos: ", hotel.quartos);
            const detalhesDiv = document.getElementById(`detalhes_hotel_${hotelId}`);
            let quartosHTML = "<h4> Quartos: </h4>";
            hotel.quartos.forEach((quarto) => {
                quartosHTML += `<div class="quarto-card">
                <h5>Tipo: ${quarto.tipo}</h5>
                <p>Preço: ${quarto.preco}</p>
                </div>`;
            });
            detalhesDiv.innerHTML += quartosHTML;
        }
    } catch(error){
        console.error("Erro ao carregar quartos:", error)
    }
    
}

async function cadastrarHoteis(event) {
    event.preventDefault();
    const nome = document.getElementById("nome").value;
    const cidade = document.getElementById("cidade").value;
    const estrelas = document.getElementById("estrelas").value;
    try{
        const resposta = await fetch(apiUrl, {
        method: "POST",
        headers: {
           "Content-Type": "application/json", 
        },
        body: JSON.stringify({
           nome: nome,
           cidade : cidade,
           qtdEstrelas : estrelas
        }),
        });
        console.log("Resposta da API:", resposta);
        if(!resposta.ok) {
            throw new Error("Erro ao cadastrar o hotel");
        }
        formHotel.reset();
        await buscarHoteis();
    } catch (error) {
        console.log("Erro ao cadastrar o hotel:", error);
    }
}

formHotel.addEventListener("submit", cadastrarHoteis);
buscarHoteis();
