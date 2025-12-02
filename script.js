document.addEventListener('DOMContentLoaded', () => {
    // Se estiver na Home, carrega os cards
    if (document.getElementById('grade-animais')) {
        carregarAnimais();
    }
    
    // Se estiver na página de Perfil, carrega os dados do pet
    if (document.getElementById('detalhes-pet')) {
        carregarPerfil();
    }
    
    // Lógica para mudar o título na página de Adoção
    const tituloAdocao = document.getElementById('titulo-adocao');
    if (tituloAdocao) {
        const pet = localStorage.getItem('petInteresse');
        if (pet) {
            tituloAdocao.innerText = "Formulário de Adoção: " + pet;
        }
    }
});

// ==============================================================
// 1. LISTA DE ANIMAIS (SEUS DADOS)
// ==============================================================
const listaDePets = [
    {
        nome: "Alemão",
        img: "img/Alemao_1.jpg",
        categoria: "cachorro",
        sexo: "macho",
        idade: "4 anos",
        temperamento: "Brincalhão",
        peso: "12kg",
        porte: "Médio",
        historia: "Esse príncipe estava vagando na Avenida procurando por comida, com o olhinho machucado. Foi resgatado e recebeu todo o tratamento e cuidados necessários! Hoje está saudável, vacinado, castrado e super carinhoso, só esperando por uma família que o ame para sempre.",
        fotosExtras: ["img/Alemao_2.jpg", "img/Alemao_3.jpg"]
    },
    {
        nome: "Agnes",
        img: "img/Agnes_2.jpg", 
        categoria: "cachorro",
        sexo: "femea",
        idade: "8 anos",
        temperamento: "Calma",
        peso: "20kg",
        porte: "Médio",
        historia: "Essa princesa foi resgatada ainda bebê com mais quatro irmãozinhos e a mãe. Eles foram encontrados na região do Bairro do Cabuçu, em Guarulhos. Todos foram adotados, mas a Agnes foi devolvida, assim como seu irmão Kevin. Eles ainda estão aguardando ansiosamente pelo dia que terão um lar para chamar de seu!",
        fotosExtras: ["img/Agnes_1.jpg", "img/Agnes_3.jpg"] 
    }
    
];

// ==============================================================
// 2. FUNÇÕES DA HOME (CARDS)
// ==============================================================
function carregarAnimais() {
    const container = document.getElementById('grade-animais');
    container.innerHTML = ''; 

    listaDePets.forEach(pet => {
        let textoSexo = pet.sexo === 'macho' ? 'Macho' : 'Fêmea';

        const cartaoHTML = `
            <div class="card" data-categoria="${pet.categoria}">
                <div class="container-foto">
                    <img src="${pet.img}" alt="Foto do ${pet.nome}">
                    <div class="info-escondida">
                        <p>Temperamento: ${pet.temperamento}</p>
                        <p>Porte: ${pet.porte}</p>
                    </div>
                </div>

                <h3>${pet.nome}</h3>
                <p>${textoSexo}, ${pet.idade}</p>
                
                <button onclick="abrirPerfil('${pet.nome}')">Me conheça</button>
            </div>
        `;
        container.innerHTML += cartaoHTML;
    });
}

function filtrar(categoria) {
    const todosCards = document.querySelectorAll('.card');
    todosCards.forEach(card => {
        const categoriaDoCard = card.getAttribute('data-categoria');
        if (categoria === 'todos') {
            card.style.display = 'block';
        } else if (categoriaDoCard === categoria) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function favoritar(elemento) {
    elemento.classList.toggle('favoritado');
    if (elemento.classList.contains('favoritado')) {
        elemento.classList.remove('fa-regular');
        elemento.classList.add('fa-solid');
    } else {
        elemento.classList.remove('fa-solid');
        elemento.classList.add('fa-regular');
    }
}

// ==============================================================
// 3. FUNÇÕES DO PERFIL (PÁGINA NOVA COM CARROSSEL)
// ==============================================================

// Variáveis para controlar o Carrossel
let fotosAtuais = []; 
let indiceAtual = 0;

// Salva o nome e vai para a página de perfil
function abrirPerfil(nomeDoPet) {
    localStorage.setItem('petPerfil', nomeDoPet);
    window.location.href = "perfil.html";
}

// Carrega os dados na tela de perfil
function carregarPerfil() {
    const nomePet = localStorage.getItem('petPerfil');
    const pet = listaDePets.find(p => p.nome === nomePet);

    if (pet) {
        // Preenche os textos
        document.getElementById('nome-pet-perfil').innerText = pet.nome;
        document.getElementById('temperamento-pet').innerText = pet.temperamento; 
        document.getElementById('idade-pet').innerText = pet.idade;
        document.getElementById('peso-pet').innerText = pet.peso;
        document.getElementById('porte-pet').innerText = pet.porte;
        document.getElementById('historia-pet').innerText = pet.historia;

        // PREPARA A GALERIA (CARROSSEL)
        // Junta a foto principal com as extras numa lista só
        fotosAtuais = [pet.img];
        if (pet.fotosExtras) {
            fotosAtuais = fotosAtuais.concat(pet.fotosExtras);
        }
        
        // Reinicia na primeira foto
        indiceAtual = 0;
        
        // Define a imagem inicial
        const imgPrincipal = document.getElementById('foto-principal');
        if(imgPrincipal) {
            imgPrincipal.src = fotosAtuais[0];
        }

        // Gera as miniaturas
        const galeriaExtras = document.getElementById('galeria-extras');
        galeriaExtras.innerHTML = '';
        
        fotosAtuais.forEach((foto, index) => {
            // Cria a miniatura. Ao clicar, chama irParaFoto(index)
            galeriaExtras.innerHTML += `
                <img src="${foto}" 
                     class="thumb-pet" 
                     onclick="irParaFoto(${index})">
            `;
        });
        
        // Atualiza visual inicial (bordas das miniaturas)
        atualizarVisualGaleria();
    }
}

// --- FUNÇÕES DE CONTROLE DO CARROSSEL ---

// Botões de Seta (Anterior / Próximo)
function mudarFoto(direcao) {
    // direcao é -1 (voltar) ou +1 (avançar)
    indiceAtual += direcao;

    // Loop Infinito: Se passou da última, volta pra primeira
    if (indiceAtual >= fotosAtuais.length) {
        indiceAtual = 0;
    }
    // Se voltou antes da primeira, vai pra última
    if (indiceAtual < 0) {
        indiceAtual = fotosAtuais.length - 1;
    }

    atualizarImagemPrincipal();
}

// Clicar na miniatura
function irParaFoto(index) {
    indiceAtual = index;
    atualizarImagemPrincipal();
}

// Faz a troca da imagem com efeito Fade
function atualizarImagemPrincipal() {
    const imgPrincipal = document.getElementById('foto-principal');
    
    // 1. Efeito de "piscar" (Fade Out)
    imgPrincipal.classList.add('foto-fade-out'); // Essa classe está no CSS

    // 2. Troca a foto depois de um tempinho curto
    setTimeout(() => {
        imgPrincipal.src = fotosAtuais[indiceAtual];
        imgPrincipal.classList.remove('foto-fade-out'); // Volta a opacidade (Fade In)
    }, 200);

    atualizarVisualGaleria();
}

// Atualiza a borda da miniatura selecionada
function atualizarVisualGaleria() {
    const thumbs = document.querySelectorAll('.thumb-pet');
    thumbs.forEach((thumb, idx) => {
        if(idx === indiceAtual) {
            thumb.style.borderColor = '#7f48ac'; // Cor Cobre
            thumb.style.opacity = '1';
        } else {
            thumb.style.borderColor = 'transparent';
            thumb.style.opacity = '0.7';
        }
    });
}

// Botão de Adotar no Perfil (Leva para o formulário)
function irParaAdocao() {
    const nome = document.getElementById('nome-pet-perfil').innerText;
    localStorage.setItem('petInteresse', nome);
    window.location.href = "adocao.html";
}