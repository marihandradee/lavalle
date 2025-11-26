// ===== MENU MOBILE - VERSÃO CORRIGIDA =====
document.addEventListener('DOMContentLoaded', function() {
    const header = document.querySelector('header');
    const nav = document.querySelector('nav');
    
    if (header && nav) {
        // Verifica se já existe o botão
        let menuToggle = document.querySelector('.menu-toggle');
        
        if (!menuToggle) {
            // Cria o botão
            menuToggle = document.createElement('button');
            menuToggle.className = 'menu-toggle';
            menuToggle.innerHTML = '☰';
            menuToggle.setAttribute('aria-label', 'Menu');
            
            // Adiciona o botão ao header (depois do logo-container)
            const logoContainer = header.querySelector('.logo-container');
            if (logoContainer) {
                logoContainer.insertAdjacentElement('afterend', menuToggle);
            } else {
                header.appendChild(menuToggle);
            }
        }
        
        // Toggle do menu
        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            nav.classList.toggle('active');
            
            if (nav.classList.contains('active')) {
                menuToggle.innerHTML = '✕';
            } else {
                menuToggle.innerHTML = '☰';
            }
        });
        
        // Fecha o menu ao clicar em um link
        const navLinks = nav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                nav.classList.remove('active');
                menuToggle.innerHTML = '☰';
            });
        });
        
        // Fecha o menu ao clicar fora
        document.addEventListener('click', function(event) {
            const isClickInsideNav = nav.contains(event.target);
            const isClickOnToggle = menuToggle.contains(event.target);
            
            if (!isClickInsideNav && !isClickOnToggle && nav.classList.contains('active')) {
                nav.classList.remove('active');
                menuToggle.innerHTML = '☰';
            }
        });
    }
});

// FORMATAÇÃO DE PREÇO
function formatarPreco(valor) {
    let valorStr = String(valor);
    let partes = valorStr.split(".");
    let reais = partes[0];
    let centavos = partes[1] || "00";
    if (centavos.length === 1) {
        centavos = centavos + "0";
    }
    return "R$ " + reais + "," + centavos;
}

// BANCO DE DADOS DE PRODUTOS
const produtos = [
    {
        nome: "Camiseta Básica",
        preco: 49.90,
        imagem: "img/camiseta.jpg",
        categoria: "casual",
        tecido: ["medio"],
        tipo: "blusa"
    },
    {
        nome: "Calça Jeans",
        preco: 129.90,
        imagem: "img/calcajeans.png",
        categoria: "casual",
        tecido: ["escuro"],
        tipo: "calça"
    },
    {
        nome: "Moletom Casual",
        preco: 89.90,
        imagem: "img/moletomcasual.png",
        categoria: "trabalho",
        tecido: ["claro"],
        tipo: "blusa"
    },
    {
        nome: "Saia Romântica",
        preco: 79.90,
        imagem: "img/saia.png",
        categoria: "romantico",
        tecido: ["medio"],
        tipo: "calça"
    },
    {
        nome: "Blusa Social",
        preco: 69.90,
        imagem: "img/blusasocial.png",
        categoria: "trabalho",
        tecido: ["medio"],
        tipo: "blusa"
    },
    {
        nome: "Vestido Noite",
        preco: 159.90,
        imagem: "img/vestidonoite.png",
        categoria: "noite",
        tecido: ["claro"],
        tipo: "blusa"
    },
    {
        nome: "Calça Social",
        preco: 139.90,
        imagem: "img/calcasocial.png",
        categoria: "trabalho",
        tecido: ["medio"],
        tipo: "calça"
    },
    {
        nome: "Body",
        preco: 69.50,
        imagem: "img/body.png",
        categoria: "romantico",
        tecido: ["claro"],
        tipo: "blusa"
    },
    {
        nome: "Blusa de Festa",
        preco: 89.90,
        imagem: "img/blusadefesta.jpg",
        categoria: "noite",
        tecido: ["medio"],
        tipo: "blusa"
    },
    {
        nome: "Shorts Casual",
        preco: 59.90,
        imagem: "img/shortsCasual.jpg",
        categoria: "casual",
        tecido: ["medio"],
        tipo: "calça"
    },
    {
        nome: "Saia Longa",
        preco: 99.90,
        imagem: "img/saialonga.png",
        categoria: "romantico",
        tecido: ["escuro"],
        tipo: "calça"
    },
    {
        nome: "Calça Elegante",
        preco: 149.90,
        imagem: "img/calcaelegante.png",
        categoria: "noite",
        tecido: ["medio"],
        tipo: "calça"
    }
];

// SELEÇÃO DE ELEMENTOS DO DOM
const produtosContainer = document.querySelector(".products-list");
const selectTecido = document.getElementById("filtro-pele");
const selectBlusa = document.getElementById("select-blusa");
const lookSugestao = document.getElementById("saida-look");
const busca = document.getElementById("campo-busca");
const botoesEstilo = document.querySelectorAll(".btn-estilo");

// ELEMENTOS DO CARRINHO
const listaCarrinho = document.getElementById("lista-carrinho");
const totalSpan = document.getElementById("total");
const btnLimpar = document.getElementById("btn-limpar");
const btnFinalizar = document.getElementById("btn-finalizar");

// CARRINHO DE COMPRAS
let carrinho = [];
let total = 0;

// Contador de pedidos
let contadorPedidos = 0;

// Gerar código de pedido
function gerarCodigoPedido() {
    contadorPedidos++;
    let codigo = "LV-";
    let numero = String(contadorPedidos);
    while (numero.length < 6) {
        numero = "0" + numero;
    }
    codigo = codigo + numero;
    return codigo;
}

// Atualizar display do carrinho
function atualizarCarrinho() {
    if (!listaCarrinho || !totalSpan) return;

    listaCarrinho.innerHTML = "";

    if (carrinho.length === 0) {
        listaCarrinho.innerHTML = '<li class="carrinho-vazio">Seu carrinho está vazio</li>';
        totalSpan.textContent = "0,00";
        return;
    }

    carrinho.forEach((item, index) => {
        const li = document.createElement("li");
        li.innerHTML = "<span>" + item.nome + " – " + formatarPreco(item.preco) + "</span><button class='remover' data-index='" + index + "'>✕</button>";
        listaCarrinho.appendChild(li);
    });

    totalSpan.textContent = formatarPreco(total).replace("R$ ", "");

    document.querySelectorAll(".remover").forEach(btn => {
        btn.addEventListener("click", () => {
            const index = parseInt(btn.dataset.index);
            removerDoCarrinho(index);
        });
    });
}

// Adicionar ao carrinho
function adicionarAoCarrinho(produto) {
    carrinho.push(produto);
    total = total + produto.preco;
    atualizarCarrinho();
}

// Remover do carrinho
function removerDoCarrinho(index) {
    total = total - carrinho[index].preco;
    carrinho.splice(index, 1);
    atualizarCarrinho();
}

// Limpar carrinho
if (btnLimpar) {
    btnLimpar.addEventListener("click", () => {
        if (carrinho.length === 0) return;
        
        if (confirm("Deseja realmente limpar o carrinho?")) {
            carrinho = [];
            total = 0;
            atualizarCarrinho();
        }
    });
}

// Finalizar compra
if (btnFinalizar) {
    btnFinalizar.addEventListener("click", () => {
        if (carrinho.length === 0) {
            alert("Seu carrinho está vazio!");
            return;
        }

        let codigoPedido = gerarCodigoPedido();
        let dataAtual = new Date().toLocaleDateString("pt-BR");
        
        let itensTexto = "";
        for (let i = 0; i < carrinho.length; i++) {
            itensTexto = itensTexto + carrinho[i].nome + " - " + formatarPreco(carrinho[i].preco);
            if (i < carrinho.length - 1) {
                itensTexto = itensTexto + "\n";
            }
        }
        
        let confirmacao = "COMPRA FINALIZADA!\n\nCódigo do Pedido: " + codigoPedido + "\nData: " + dataAtual + "\n\nItens do pedido:\n" + itensTexto + "\n\nTotal: " + formatarPreco(total) + "\n\nGuarde este código para acompanhar seu pedido!";
        
        alert(confirmacao);

        let itensMensagem = "";
        for (let i = 0; i < carrinho.length; i++) {
            itensMensagem = itensMensagem + "- " + carrinho[i].nome + ": " + formatarPreco(carrinho[i].preco);
            if (i < carrinho.length - 1) {
                itensMensagem = itensMensagem + "\n";
            }
        }

        let mensagem = "Olá! Gostaria de finalizar meu pedido:\n\nCódigo: " + codigoPedido + "\nData: " + dataAtual + "\n\n" + itensMensagem + "\n\nTotal: " + formatarPreco(total);
        
        let whatsappURL = "https://wa.me/5500000000000?text=" + encodeURIComponent(mensagem);
        window.open(whatsappURL, "_blank");
        
        carrinho = [];
        total = 0;
        atualizarCarrinho();
    });
}

// FUNÇÃO DE RENDERIZAÇÃO DE PRODUTOS
function renderizarProdutos(lista) {
    if (!produtosContainer) return;
    
    produtosContainer.innerHTML = "";

    if (lista.length === 0) {
        produtosContainer.innerHTML = '<div class="no-results">Nenhum produto encontrado </div>';
        return;
    }

    lista.forEach(produto => {
        const card = document.createElement("div");
        card.classList.add("product-card");

        card.innerHTML = "<div class='product-image'><img src='" + produto.imagem + "' alt='" + produto.nome + "' style='width: 100%; height: 100%; object-fit: cover;'></div><div class='product-info'><h3>" + produto.nome + "</h3><p class='product-price'>" + formatarPreco(produto.preco) + "</p><button class='product-button add-to-cart' data-nome='" + produto.nome + "' data-preco='" + produto.preco + "'> Adicionar ao Carrinho</button></div>";

        produtosContainer.appendChild(card);
    });

    document.querySelectorAll(".add-to-cart").forEach(btn => {
        btn.addEventListener("click", () => {
            const nome = btn.dataset.nome;
            const preco = parseFloat(btn.dataset.preco);
            const produto = produtos.find(p => p.nome === nome);
            
            adicionarAoCarrinho(produto);
            
            btn.textContent = "✓ Adicionado!";
            btn.style.background = "var(--color-2)";
            btn.style.color = "white";
            
            setTimeout(() => {
                btn.textContent = "🛒 Adicionar ao Carrinho";
                btn.style.background = "";
                btn.style.color = "";
            }, 1000);
        });
    });
}

// Inicializa
if (produtosContainer) {
    renderizarProdutos(produtos);
}

// CONSULTOR DE ESTILO - BOTÕES
if (botoesEstilo.length > 0) {
    botoesEstilo.forEach(btn => {
        btn.addEventListener("click", () => {
            botoesEstilo.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const tipo = btn.dataset.estilo;

            if (selectTecido) selectTecido.value = "todas";
            if (busca) busca.value = "";

            if (tipo === "todos") {
                renderizarProdutos(produtos);
            } else {
                const filtrados = produtos.filter(p => p.categoria === tipo);
                renderizarProdutos(filtrados);
            }
        });
    });
}

// FILTRO POR TOM DO TECIDO
if (selectTecido) {
    selectTecido.addEventListener("change", () => {
        const tom = selectTecido.value;

        if (busca) busca.value = "";

        if (tom === "todas") {
            renderizarProdutos(produtos);
            return;
        }

        const filtrados = produtos.filter(p => p.tecido.includes(tom));
        renderizarProdutos(filtrados);
    });
}

// MONTAR LOOK AUTOMÁTICO
function preencherSelectBlusas() {
    if (!selectBlusa) return;
    
    const blusas = produtos.filter(p => p.tipo === "blusa");
    blusas.forEach(blusa => {
        const op = document.createElement("option");
        op.value = blusa.nome;
        op.textContent = blusa.nome + " - " + formatarPreco(blusa.preco);
        selectBlusa.appendChild(op);
    });
}

if (selectBlusa && lookSugestao) {
    preencherSelectBlusas();

    selectBlusa.addEventListener("change", () => {
        const nomeBlusa = selectBlusa.value;
        lookSugestao.innerHTML = "";

        if (nomeBlusa === "") {
            lookSugestao.innerHTML = '<p style="color: #999; text-align: center; padding: 2rem;">Selecione uma blusa para ver sugestões de look 👗</p>';
            return;
        }

        const blusaSelecionada = produtos.find(p => p.nome === nomeBlusa);

        const calcas = produtos.filter(p =>
            p.tipo === "calça" &&
            p.categoria === blusaSelecionada.categoria
        );

        if (calcas.length > 0) {
            lookSugestao.innerHTML = '<h4>✨ Sugestões de peças para combinar:</h4>';
            
            calcas.forEach(calca => {
                const lookCard = document.createElement("div");
                lookCard.classList.add("look-card");
                lookCard.style.marginBottom = "1rem";
                lookCard.innerHTML = "<div class='look-card-image'><img src='" + calca.imagem + "' alt='" + calca.nome + "' style='width: 100%; height: 100%; object-fit: cover; border-radius: 12px;'></div><div class='look-card-info'><h5>" + calca.nome + "</h5><p>" + formatarPreco(calca.preco) + "</p><p style='color: #666; font-size: 0.9rem; font-weight: 400; margin-top: 0.5rem;'>Estilo: " + calca.categoria.charAt(0).toUpperCase() + calca.categoria.slice(1) + "</p></div>";
                lookSugestao.appendChild(lookCard);
            });

            const totalLook = blusaSelecionada.preco + calcas[0].preco;
            const totalDiv = document.createElement("div");
            totalDiv.style.cssText = "margin-top: 2rem; padding: 1.5rem; background: var(--color-2); color: white; border-radius: 12px; text-align: center;";
            totalDiv.innerHTML = "<h4 style='margin-bottom: 0.5rem; color: white;'>💫 Look Completo</h4><p style='font-size: 1.5rem; font-weight: 600; color: white;'>" + formatarPreco(totalLook) + "</p>";
            lookSugestao.appendChild(totalDiv);

        } else {
            lookSugestao.innerHTML = '<p style="color: #999; text-align: center; padding: 2rem;">Ops! Não encontramos peças para combinar com essa blusa no momento 😕</p>';
        }
    });

    lookSugestao.innerHTML = '<p style="color: #999; text-align: center; padding: 2rem;">Selecione uma blusa para ver sugestões de look 👗</p>';
}

// BUSCA
if (busca) {
    busca.addEventListener("input", () => {
        const valor = busca.value.toLowerCase().trim();

        if (selectTecido) selectTecido.value = "todas";
        botoesEstilo.forEach(b => b.classList.remove("active"));
        if (botoesEstilo[0]) botoesEstilo[0].classList.add("active");

        if (valor === "") {
            renderizarProdutos(produtos);
            return;
        }

        const filtrados = produtos.filter(p =>
            p.nome.toLowerCase().includes(valor) ||
            p.categoria.toLowerCase().includes(valor)
        );

        renderizarProdutos(filtrados);
    });
}

if (window.location.pathname.includes("produtos.html")) {
    renderizarProdutos(produtos);
    
    // CONTROLE DE VISIBILIDADE DO CARRINHO COM SCROLL
    let ultimaPosicao = window.pageYOffset;
    const carrinhoElement = document.querySelector('.carrinho');
    
    if (carrinhoElement) {
        window.addEventListener('scroll', function() {
            const posicaoAtual = window.pageYOffset;
            
            // Se rolar para baixo, esconde o carrinho
            if (posicaoAtual > ultimaPosicao && posicaoAtual > 100) {
                carrinhoElement.classList.add('hidden');
            } 
            // Se rolar para cima, mostra o carrinho
            else {
                carrinhoElement.classList.remove('hidden');
            }
            
            ultimaPosicao = posicaoAtual;
        });
    }
}


//quem somos
 function toggleMenu() {
            const navbar = document.getElementById('navbar');
            navbar.classList.toggle('active');
        }

        // Fecha o menu ao clicar em um link (mobile)
        document.querySelectorAll('nav a').forEach(link => {
            link.addEventListener('click', () => {
                const navbar = document.getElementById('navbar');
                navbar.classList.remove('active');
            });
        });

        // Fecha o menu ao clicar fora dele
        document.addEventListener('click', (e) => {
            const navbar = document.getElementById('navbar');
            const menuToggle = document.querySelector('.menu-toggle');
            
            if (!navbar.contains(e.target) && !menuToggle.contains(e.target)) {
                navbar.classList.remove('active');
            }
        });
        // CONTROLE DE VISIBILIDADE DO CARRINHO COM SCROLL
let ultimaPosicao = window.pageYOffset;
const carrinhoElement = document.querySelector('.carrinho');

if (carrinhoElement) {
    window.addEventListener('scroll', function() {
        const posicaoAtual = window.pageYOffset;
        
        // Se rolar para baixo, esconde o carrinho
        if (posicaoAtual > ultimaPosicao && posicaoAtual > 100) {
            carrinhoElement.classList.add('hidden');
        } 
        // Se rolar para cima, mostra o carrinho
        else {
            carrinhoElement.classList.remove('hidden');
        }
        
        ultimaPosicao = posicaoAtual;
    });
}