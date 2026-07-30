const saida = document.getElementById("saida");
const form = document.getElementById("formFuncionario");
const tipoSelect = document.getElementById("tipo");
const campoLinguagem = document.getElementById("campoLinguagem");
const campoFerramenta = document.getElementById("campoFerramenta");

function log(mensagem) {
  console.log(mensagem);
  saida.textContent += mensagem + "\n";
}

class Funcionario {
  #salario;

  constructor(nome, cargo, salario) {
    this.nome = nome;
    this.cargo = cargo;
    this.#salario = salario;
  }

  apresentar() {
    return `Olá, meu nome é ${this.nome} e trabalho como ${this.cargo}.`;
  }

  calcularBonus() {
    return this.#salario * 0.10;
  }

  verSalario() {
    return this.#salario;
  }

  aumentarSalario(valor) {
    this.#salario += valor;
  }
}

class Desenvolvedor extends Funcionario {
  constructor(nome, cargo, salario, linguagem) {
    super(nome, cargo, salario);
    this.linguagem = linguagem;
  }

  apresentar() {
    return `${super.apresentar()} Trabalho principalmente com ${this.linguagem}.`;
  }

  calcularBonus() {
    return this.verSalario() * 0.15;
  }
}

class Designer extends Funcionario {
  constructor(nome, cargo, salario, ferramenta) {
    super(nome, cargo, salario);
    this.ferramenta = ferramenta;
  }

  apresentar() {
    return `${super.apresentar()} Minha principal ferramenta é ${this.ferramenta}.`;
  }

  calcularBonus() {
    return this.verSalario() * 0.12;
  }
}

const funcionarios = [];

function renderizarFuncionarios() {
  saida.textContent = "";
  funcionarios.forEach((funcionario) => {
    log(funcionario.apresentar());
    log(`Salário atual: R$ ${funcionario.verSalario().toFixed(2)}`);
    log(`Bônus calculado: R$ ${funcionario.calcularBonus().toFixed(2)}`);
    log("---");
  });
}

tipoSelect.addEventListener("change", () => {
  const isDesenvolvedor = tipoSelect.value === "desenvolvedor";
  campoLinguagem.style.display = isDesenvolvedor ? "block" : "none";
  campoFerramenta.style.display = isDesenvolvedor ? "none" : "block";
});

form.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const nome = document.getElementById("nome").value;
  const cargo = document.getElementById("cargo").value;
  const salario = parseFloat(document.getElementById("salario").value);
  const tipo = tipoSelect.value;

  let funcionario;
  if (tipo === "desenvolvedor") {
    const linguagem = document.getElementById("linguagem").value;
    funcionario = new Desenvolvedor(nome, cargo, salario, linguagem);
  } else {
    const ferramenta = document.getElementById("ferramenta").value;
    funcionario = new Designer(nome, cargo, salario, ferramenta);
  }

  funcionarios.push(funcionario);
  renderizarFuncionarios();
  form.reset();
  campoLinguagem.style.display = "block";
  campoFerramenta.style.display = "none";
});
