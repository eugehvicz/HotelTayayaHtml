const apiUrl1 = "http://localhost:5241/api/Quartos";
const apiUrl = "http://localhost:5241/api/Hoteis";
const formQuarto = document.getElementById("form-quarto")
const divQuarto = document.getElementById("quartos")

async function buscarQuartos() {
    try{
        const resposta = await fetch(apiUrl1);
        if(!resposta.ok){
            throw new Error (`Erro HTTP: ${resposta.status}`);
        }
        const dados = await resposta.json();
        divQuarto.innerHTML = "";
        dados.forEach((dado) => {
            let quartos = document.createElement("div");
            quartos.classList.add("quarto");
            quartos.innerHTML = `<h2>  Tipo: ${dado.tipo}</h2>
                   <p> Id: ${dado.id}</p>
                   <p>preco: ${dado.preco} </p>
                   <p>Nome Hotel: ${dado.nomeHotel} </p>`;
                   divQuarto.appendChild(quartos);
        });
    }catch (error) {
    console.log("Erro ao buscar os dados:", error);
  } 
}
async function carregarHoteis() {
    try{
        const response = await fetch(apiUrl);
        if(!response.ok) throw new Error("Falha ao carregar hoteis");
        const dados = await response.json();
        const selectHotel = document.getElementById("hotel");
        console.log("Hoteis encontrados: ", dados);
        
        selectHotel.innerHTML = "<option value = '' >Selecione um hotel </option>";
        dados.forEach((dado) =>{
            const option = document.createElement("option");
            option.value = dado.id;
            option.textContent = dado.nome;
            selectHotel.appendChild(option);
        });


    }
     catch(error){
        console.error(error);
    }
}carregarHoteis();

async function cadastrarQuartos(event) {
    event.preventDefault();
    const hotelId = document.getElementById("hotel").value;
    const tipo = document.getElementById("tipo").value;
    const preco = document.getElementById("preco").value;
    try{
        const resposta = await fetch(apiUrl1, {
        method: "POST",
        headers: {
           "Content-Type": "application/json", 
        },
        body: JSON.stringify({
           hotelId: hotelId,
           tipo : tipo,
           preco : preco
        }),
        });
        console.log("Resposta da API:", resposta);
        if(!resposta.ok) {
            throw new Error("Erro ao cadastrar o quarto");
        }
        formQuarto.reset();
        await buscarQuartos();
    } catch (error) {
        console.log("Erro ao cadastrar o quarto:", error);
    }
}
formQuarto.addEventListener("submit", cadastrarQuartos);
buscarQuartos();
