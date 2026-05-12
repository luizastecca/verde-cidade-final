function fazerLogin(){
    const usuario = document.getElementById('user').value;
    const senha = document.getElementById('pass').value;

    if (usuario === 'cord' && senha === '678'){ //=== tem que ser igual aquilo (valor e tipo) e && os dois tem que ser verdadeiro
        window.location.href = "painelControlecord.html";
        
    }
    
    if (usuario === 'volun' && senha === '123'){
        window.location.href = "painelControle.html"
    }
};

function salvarProduto(){

    
    const planta = {
        cultura: document.getElementById('cultura').value.lowerCase(),
        area: document.getElementById('area').value,
        quantidade: document.getElementById('quantidade').value,
        data : document.getElementById('data').value,

    
    }
    

    console.log(planta);

    if(!planta.data) {
        alert("Por favor, selecione uma data!");
        return
    }


    const listaHortas = JSON.parse(localStorage.getItem('minhasHortas')) || [];
    listaHortas.push(planta);
    localStorage.setItem('minhasHortas', JSON.stringify(listaHortas));
    alert("Plantio confirmado com sucesso");
    window.location.href = "painelcontrole.html";
}

function renderizarEstoque() {
    const listaHortas = JSON.parse(localStorage.getItem('minhasHortas')) || [];
    const container = document.getElementById('container-estoque');

    // Limpa o container antes de renderizar
    container.innerHTML = "";

    if (listaHortas.length === 0) {
        container.innerHTML = "<p>Nenhum plantio registrado.</p>";
        return;
    }

    // Cria o HTML para cada item salvo
    listaHortas.forEach((planta, index) => {
        const card = `
            <div class="card-plantio" style="border: 1px solid #ccc; margin: 10px; padding: 10px;">
                <p><strong>Cultura:</strong> ${planta.cultura}</p>
                <p><strong>Área:</strong> ${planta.area}</p>
                <p><strong>Qtd:</strong> ${planta.quantidade}</p>
                <p><strong>Data:</strong> ${planta.data}</p>
            </div>
        `;
        container.innerHTML += card;
    });
}






// function salvarProduto(){
//     const cultura = document.getElementById('nome').value;
//     const area = document.getElementById('categoria').value;
//     const quantidade = document.getElementById('unidade').value;
//     const data = parseInt(document.getElementById('qtde').value);

//     const novo = {id: Date.now(), cultura, area, quantidade, data};
    
//     let produtos = JSON.parse(localStorage.getItem('produtos'))||[];
//     produtos.push(novo);

//     localStorage.setItem('produtos', JSON.stringify(produtos));

//     alert('Produto Salvo!');
//     window.location.href = "painelControle.html"
// }


// //--Renderização Dinâmica--
// function renderizarEstoque(){
//     const container = document.getElementById('lista-canteiro');
//     const produtos = JSON.parse(localStorage.getItem('produtos'))||[];

//     container.innerHTML = ""; //insere no html

//     produtos.forEach(p => {
//         const card = document.createElement('div');
//         card.className = 'card';

//         const estiloAlerta = p.qtde < 5?"class= 'alerta-estoque'":"";

//         card.innerHTML = `
//         <div>
//             <strong>${p.nome}</strong> - <small>${p.categoria}</small><br>
//             <span ${estiloAlerta}>Quantidade:${p.qtde}</span>
//         </div>
//         <div>
//             <button data-id="${p.id}" data-acao="mais">+</button>
//              <button data-id="${p.id}" data-acao="menos">-</button>
//         </div>
//         `;
//         container.appendChild(card);

//     });
// }
