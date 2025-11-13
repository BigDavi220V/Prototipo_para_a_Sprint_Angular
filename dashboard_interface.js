document.addEventListener('DOMContentLoaded', () => {
    // Referência da imagem do carro
    const carImage = document.getElementById('carImage');

    // Função para mudar a imagem do carro
    function changeCarImage(carName) {
        // Mapeamento das URLs das imagens. 
        // Você deve substituir estas URLs/caminhos pelos seus próprios arquivos de imagem.
        const imageUrls = {
            "mustang": "./assets/ford mustang.avif", // Imagem do Mustang (preto)
            "ranger": "https://i.imgur.com/G5qWJ4p.png", // Exemplo de Ranger
            "maverick": "https://i.imgur.com/J8tV3lM.png", // Exemplo de Maverick
            "territory": "https://i.imgur.com/P4wL5zT.png", // Exemplo de Territory
            "bronco-sport": "./assets/BRONCO.webp" // Exemplo de Bronco Sport
        };
        
        const newSrc = imageUrls[carName.toLowerCase()] || imageUrls["mustang"]; // Fallback para Mustang
        carImage.src = newSrc;
        carImage.alt = `${carName} Car`;
    }

    // Lógica do Dropdown Personalizado (Custom Select)
    const customSelects = document.getElementsByClassName("custom-select");

    for (let i = 0; i < customSelects.length; i++) {
        const selectElement = customSelects[i].getElementsByTagName("select")[0];
        
        const selectedDiv = document.createElement("DIV");
        selectedDiv.setAttribute("class", "select-selected");
        selectedDiv.innerHTML = selectElement.options[selectElement.selectedIndex].innerHTML;
        customSelects[i].appendChild(selectedDiv);
        
        const itemsDiv = document.createElement("DIV");
        itemsDiv.setAttribute("class", "select-items select-hide");

        for (let j = 0; j < selectElement.length; j++) {
            const item = document.createElement("DIV");
            item.innerHTML = selectElement.options[j].innerHTML;
            
            // Adicionando o valor (value) como data attribute
            item.setAttribute("data-value", selectElement.options[j].value); 
            
            if (j === selectElement.selectedIndex) {
                 item.setAttribute("class", "same-as-selected");
            }
            
            // Evento de clique para selecionar um item
            item.addEventListener("click", function(e) {
                const selected = this.parentNode.previousSibling;
                const selectElement = this.parentNode.parentNode.getElementsByTagName("select")[0];
                const carValue = this.getAttribute("data-value"); // Pega o valor do carro

                // 1. Atualiza o SELECT original e o texto da div selecionada
                for (let k = 0; k < selectElement.length; k++) {
                    if (selectElement.options[k].innerHTML === this.innerHTML) {
                        selectElement.selectedIndex = k;
                        selected.innerHTML = this.innerHTML;
                        break;
                    }
                }
                
                // 2. CHAMA A FUNÇÃO DE MUDANÇA DA IMAGEM
                changeCarImage(carValue);

                // Esconde o menu de opções após a seleção
                this.parentNode.classList.add("select-hide");
            });
            itemsDiv.appendChild(item);
        }
        customSelects[i].appendChild(itemsDiv);
        
        // Evento de clique para mostrar/esconder o menu
        selectedDiv.addEventListener("click", function(e) {
            e.stopPropagation();
            closeAllSelect(this);
            this.nextSibling.classList.toggle("select-hide");
        });
    }

    function closeAllSelect(elmnt) {
        let x, y, i, xl, yl, arrNo = [];
        x = document.getElementsByClassName("select-items");
        y = document.getElementsByClassName("select-selected");
        xl = x.length;
        yl = y.length;
        
        for (i = 0; i < yl; i++) {
            if (elmnt === y[i]) {
                arrNo.push(i)
            } else {
                y[i].classList.remove("select-arrow-active");
            }
        }
        for (i = 0; i < xl; i++) {
            if (arrNo.indexOf(i)) {
                x[i].classList.add("select-hide");
            }
        }
    }
    
    document.addEventListener("click", closeAllSelect);
});