function limpar() {
    document.getElementById("iresultados").innerHTML = "";
}

function calculadora() {
    limpar();
    document.getElementById("iresultados").innerHTML =
        '<h2>Calculadora Básica</h2>' +
        '<input id="n1" type="number" placeholder="1º número">' +
        '<input id="n2" type="number" placeholder="2º número"><br><br>' +
        '<button onclick="operacao(\'+\')">Somar</button>' +
        '<button onclick="operacao(\'-\')">Subtrair</button>' +
        '<button onclick="operacao(\'*\')">Multiplicar</button>' +
        '<button onclick="operacao(\'/\')">Dividir</button>' +
        '<p id="resCalc"></p>';
}

function operacao(sinal) {
    let n1 = Number(document.getElementById("n1").value);
    let n2 = Number(document.getElementById("n2").value);
    let resultado = 0;

    if (sinal == "+") resultado = n1 + n2;
    else if (sinal == "-") resultado = n1 - n2;
    else if (sinal == "*") resultado = n1 * n2;
    else if (sinal == "/") {
        if (n2 == 0) resultado = "Errado: divisão por zero";
        else resultado = n1 / n2;
    }

    document.getElementById("resCalc").innerText = "Resultado: " + resultado;
}

function media() {
    limpar();
    document.getElementById("iresultados").innerHTML =
        '<h2>Média Aritmética</h2>' +
        '<input id="n1" type="number" placeholder="Nota 1">' +
        '<input id="n2" type="number" placeholder="Nota 2">' +
        '<input id="n3" type="number" placeholder="Nota 3">' +
        '<input id="n4" type="number" placeholder="Nota 4"><br><br>' +
        '<button onclick="calcMedia()">Calcular Média</button>' +
        '<p id="resMedia"></p>';
}

function calcMedia() {
    let n1 = Number(document.getElementById("n1").value);
    let n2 = Number(document.getElementById("n2").value);
    let n3 = Number(document.getElementById("n3").value);
    let n4 = Number(document.getElementById("n4").value);
    let media = (n1 + n2 + n3 + n4) / 4;
    let status = "";

    if (media >= 70) status = "Aprovado";
    else if (media < 40) status = "Reprovado";
    else status = "Recuperação";

    document.getElementById("resMedia").innerText =
        "Média: " + media.toFixed(1) + " — " + status;
}

function perimetro() {
    limpar();
    document.getElementById("iresultados").innerHTML =
        '<h2>Perímetro do Retângulo</h2>' +
        '<input id="base" type="number" placeholder="Base">' +
        '<input id="altura" type="number" placeholder="Altura"><br><br>' +
        '<button onclick="calcPerimetro()">Calcular</button>' +
        '<p id="resPerimetro"></p>';
}

function calcPerimetro() {
    let b = Number(document.getElementById("base").value);
    let h = Number(document.getElementById("altura").value);
    let perimetro = 2 * (b + h);

    document.getElementById("resPerimetro").innerText =
        "Perímetro = " + perimetro;
}

function areacirculo() {
    limpar();
    document.getElementById("iresultados").innerHTML =
        '<h2>Área do Círculo</h2>' +
        '<input id="raio" type="number" placeholder="Raio"><br><br>' +
        '<button onclick="calcAreaCirculo()">Calcular</button>' +
        '<p id="resCirculo"></p>';
}

function calcAreaCirculo() {
    let r = Number(document.getElementById("raio").value);
    let pi = 3.14;
    let area = pi * r * r;

    document.getElementById("resCirculo").innerText =
        "Área = " + area.toFixed(2);
}

function nome() {
    limpar();
    document.getElementById("iresultados").innerHTML =
        '<h2>Nome Completo</h2>' +
        '<input id="nome1" placeholder="Primeiro nome">' +
        '<input id="nome2" placeholder="Sobrenome"><br><br>' +
        '<button onclick="mostrarNome()">Mostrar</button>' +
        '<p id="resNome"></p>';
}

function mostrarNome() {
    let nome1 = document.getElementById("nome1").value;
    let nome2 = document.getElementById("nome2").value;

    document.getElementById("resNome").innerText =
        "Seu nome completo é: " + nome1 + " " + nome2;
}

function numeromaior() {
    limpar();
    document.getElementById("iresultados").innerHTML =
        '<h2>Número Maior</h2>' +
        '<input id="n1" type="number" placeholder="1º número">' +
        '<input id="n2" type="number" placeholder="2º número">' +
        '<input id="n3" type="number" placeholder="3º número">' +
        '<input id="n4" type="number" placeholder="4º número"><br><br>' +
        '<button onclick="calcMaior()">Verificar</button>' +
        '<p id="resMaior"></p>';
}

function calcMaior() {
    let n1 = Number(document.getElementById("n1").value);
    let n2 = Number(document.getElementById("n2").value);
    let n3 = Number(document.getElementById("n3").value);
    let n4 = Number(document.getElementById("n4").value);

    let maior = n1;

    if (n2 > maior) maior = n2;
    if (n3 > maior) maior = n3;
    if (n4 > maior) maior = n4;

    document.getElementById("resMaior").innerText =
        "O maior número é: " + maior;
}

function numeromenor() {
    limpar();
    document.getElementById("iresultados").innerHTML =
        '<h2>Número Menor</h2>' +
        '<input id="n1" type="number" placeholder="1º número">' +
        '<input id="n2" type="number" placeholder="2º número">' +
        '<input id="n3" type="number" placeholder="3º número">' +
        '<input id="n4" type="number" placeholder="4º número">' +
        '<input id="n5" type="number" placeholder="5º número"><br><br>' +
        '<button onclick="calcMenor()">Verificar</button>' +
        '<p id="resMenor"></p>';
}

function calcMenor() {
    let n1 = Number(document.getElementById("n1").value);
    let n2 = Number(document.getElementById("n2").value);
    let n3 = Number(document.getElementById("n3").value);
    let n4 = Number(document.getElementById("n4").value);
    let n5 = Number(document.getElementById("n5").value);

    let menor = n1;

    if (n2 < menor) menor = n2;
    if (n3 < menor) menor = n3;
    if (n4 < menor) menor = n4;
    if (n5 < menor) menor = n5;

    document.getElementById("resMenor").innerText =
        "O menor número é: " + menor;
}

function tabuada() {
    limpar();
    document.getElementById("iresultados").innerHTML =
        '<h2>Tabuada</h2>' +
        '<input id="num" type="number" placeholder="Número"><br><br>' +
        '<button onclick="mostrarTabuada()">Mostrar</button>' +
        '<div id="resTabuada"></div>';
}

function mostrarTabuada() {
    let n = Number(document.getElementById("num").value);
    let resultado = "";
    let i = 1;

    while (i <= 10) {
        resultado += n + " x " + i + " = " + (n * i) + "<br>";
        i++;
    }

    document.getElementById("resTabuada").innerHTML = resultado;
}

function paralelepipedo() {
    limpar();
    document.getElementById("iresultados").innerHTML =
        '<h2>Volume do Paralelepípedo</h2>' +
        '<input id="c" type="number" placeholder="Comprimento">' +
        '<input id="l" type="number" placeholder="Largura">' +
        '<input id="a" type="number" placeholder="Altura"><br><br>' +
        '<button onclick="calcParalelepipedo()">Calcular</button>' +
        '<p id="resParal"></p>';
}

function calcParalelepipedo() {
    let c = Number(document.getElementById("c").value);
    let l = Number(document.getElementById("l").value);
    let a = Number(document.getElementById("a").value);
    let volume = c * l * a;

    document.getElementById("resParal").innerText =
        "Volume = " + volume;
}

function esfera() {
    limpar();
    document.getElementById("iresultados").innerHTML =
        '<h2>Volume da Esfera</h2>' +
        '<input id="r" type="number" placeholder="Raio"><br><br>' +
        '<button onclick="calcEsfera()">Calcular</button>' +
        '<p id="resEsfera"></p>';
}

function calcEsfera() {
    let r = Number(document.getElementById("r").value);
    let pi = 3.14;
    let volume = (4 / 3) * pi * r * r * r;

    document.getElementById("resEsfera").innerText =
        "Volume = " + volume.toFixed(2);
}

function idade() {
    limpar();
    document.getElementById("iresultados").innerHTML =
        '<h2>Calcular Idade</h2>' +
        '<input id="ano" type="number" placeholder="Ano de nascimento"><br><br>' +
        '<button onclick="calcIdade()">Calcular</button>' +
        '<p id="resIdade"></p>';
}

function calcIdade() {
    let ano = Number(document.getElementById("ano").value);
    let idade = 2025 - ano;

    document.getElementById("resIdade").innerText =
        "Você tem " + idade + " anos.";
}

function numeroprimo() {
    limpar();
    document.getElementById("iresultados").innerHTML =
        '<h2>Número Primo</h2>' +
        '<input id="num" type="number" placeholder="Número"><br><br>' +
        '<button onclick="verificarPrimo()">Verificar</button>' +
        '<p id="resPrimo"></p>';
}

function verificarPrimo() {
    let n = Number(document.getElementById("num").value);
    let divisor = 0;

    for (let i = 1; i <= n; i++) {
        if (n % i == 0)
            divisor++;
    }

    if (divisor == 2)
        document.getElementById("resPrimo").innerText = n + " é primo.";
    else
        document.getElementById("resPrimo").innerText = n + " não é primo.";
}

function mes() {
    limpar();
    document.getElementById("iresultados").innerHTML =
        '<h2>Saiba o Mês</h2>' +
        '<input id="numMes" type="number" placeholder="Número do mês (1 a 12)"><br><br>' +
        '<button onclick="mostrarMes()">Mostrar</button>' +
        '<p id="resMes"></p>';
}

function mostrarMes() {
    let n = Number(document.getElementById("numMes").value);

    let meses = [
        "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
        "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
    ];

    if (n >= 1 && n <= 12)
        document.getElementById("resMes").innerText =
            "Mês: " + meses[n - 1];
    else
        document.getElementById("resMes").innerText =
            "Número inválido!";
}

function contracheque() {
    limpar();
    document.getElementById("iresultados").innerHTML =
        '<h2>Contracheque</h2>' +
        '<input id="nomeFunc" placeholder="Nome do funcionário">' +
        '<input id="salario" type="number" placeholder="Salário bruto"><br><br>' +
        '<button onclick="calcContra()">Calcular</button>' +
        '<p id="resContra"></p>';
}

function calcContra() {
    let nome = document.getElementById("nomeFunc").value;
    let salario = Number(document.getElementById("salario").value);
    let inss = salario * 0.08;
    let salarioLiquido = salario - inss;

    document.getElementById("resContra").innerHTML =
        "Funcionário: " + nome + "<br>" +
        "Desconto INSS (8%): R$ " + inss.toFixed(2) + "<br>" +
        "Salário Líquido: R$ " + salarioLiquido.toFixed(2);
}