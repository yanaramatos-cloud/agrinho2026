function calcularImpacto() {
    // 1. Captura dos dados da tela
    const area = parseFloat(document.getElementById('area').value);
    const tecnica = document.getElementById('tecnica').value;
    const resultadoDiv = document.getElementById('resultado');
    const textoResultado = document.getElementById('texto-resultado');

    // Validação simples (Pensamento Computacional: tratamento de erros)
    if (isNaN(area) || area <= 0) {
        alert("Por favor, insira uma área válida maior que zero.");
        return;
    }

    let mensagem = "";

    // 2. Processamento da Lógica (Estrutura Condicional)
    if (tecnica === "gotejamento") {
        // Supondo economia média de 40.000 litros de água por hectare/ano
        const aguaEconomizada = area * 40000;
        mensagem = `Adotando o Gotejamento em ${area} hectares, você economizará cerca de ${aguaEconomizada.toLocaleString('pt-BR')} litros de água por ano, mantendo a alta produtividade!`;
    } else if (tecnica === "solar") {
        // Redução estimada de CO2
        const co2Evitado = area * 1.2; 
        mensagem = `Com energia solar fotovoltaica para alimentar seus sistemas em ${area} hectares, sua fazenda reduzirá a emissão de aproximadamente ${co2Evitado.toFixed(1)} toneladas de CO₂ ao ano.`;
    } else if (tecnica === "organico") {
        mensagem = `O uso de adubação orgânica em ${area} hectares vai regenerar os microrganismos do solo, aumentando a retenção de nutrientes e evitando a contaminação de lençóis freáticos por químicos.`;
    }

    // 3. Saída de dados (Modificando o HTML via DOM)
    textoResultado.innerText = mensagem;
    resultadoDiv.style.display = "block"; // Torna a caixinha visível
}