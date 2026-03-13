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
                   <p>Estrelas: ${dado.qtdEstrelas} </p>`;
                   divHotel.appendChild(hoteis);
        });
    }catch (error) {
    console.log("Erro ao buscar os dados:", error);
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
