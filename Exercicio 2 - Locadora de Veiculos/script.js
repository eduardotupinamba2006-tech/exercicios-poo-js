const saida = document.getElementById("saida");
const form = document.getElementById("formVeiculo");
const tipoSelect = document.getElementById("tipo");
const campoPortas = document.getElementById("campoPortas");
const campoCilindradas = document.getElementById("campoCilindradas");
const listaVeiculos = document.getElementById("listaVeiculos");
const btnCalcular = document.getElementById("btnCalcular");

function log(mensagem) {
  console.log(mensagem);
  saida.textContent += mensagem + "\n";
}

class Veiculo {
  #diaria;

  constructor(marca, modelo, diaria) {
    this.marca = marca;
    this.modelo = modelo;
    this.#diaria = diaria;
  }

  descricao() {
    return `${this.marca} ${this.modelo}`;
  }

  calcularAluguel(dias) {
    return this.#diaria * dias;
  }

  getDiaria() {
    return this.#diaria;
  }
}

class Carro extends Veiculo {
  constructor(marca, modelo, diaria, portas) {
    super(marca, modelo, diaria);
    this.portas = portas;
  }

  descricao() {
    return `${super.descricao()} (${this.portas} portas)`;
  }

  calcularAluguel(dias) {
    const taxaSeguro = 0.10;
    return this.getDiaria() * dias * (1 + taxaSeguro);
  }
}

class Moto extends Veiculo {
  constructor(marca, modelo, diaria, cilindradas) {
    super(marca, modelo, diaria);
    this.cilindradas = cilindradas;
  }

  descricao() {
    return `${super.descricao()} (${this.cilindradas}cc)`;
  }

  calcularAluguel(dias) {
    const desconto = dias >= 3 ? 0.05 : 0;
    return this.getDiaria() * dias * (1 - desconto);
  }
}

class Locadora {
  #veiculos = [];

  adicionarVeiculo(veiculo) {
    this.#veiculos.push(veiculo);
  }

  listarVeiculos() {
    return this.#veiculos.map((veiculo) => veiculo.descricao());
  }

  getVeiculos() {
    return [...this.#veiculos];
  }

  calcularTotal(dias) {
    return this.#veiculos.reduce((total, veiculo) => total + veiculo.calcularAluguel(dias), 0);
  }

  removerVeiculo(modelo) {
    this.#veiculos = this.#veiculos.filter((veiculo) => veiculo.modelo !== modelo);
  }
}

const locadora = new Locadora();

function renderizarLista() {
  listaVeiculos.innerHTML = "";
  locadora.getVeiculos().forEach((veiculo) => {
    const item = document.createElement("li");
    item.textContent = `${veiculo.descricao()} `;

    const btnRemover = document.createElement("button");
    btnRemover.textContent = "Remover";
    btnRemover.addEventListener("click", () => {
      locadora.removerVeiculo(veiculo.modelo);
      renderizarLista();
    });

    item.appendChild(btnRemover);
    listaVeiculos.appendChild(item);
  });
}

tipoSelect.addEventListener("change", () => {
  const isCarro = tipoSelect.value === "carro";
  campoPortas.style.display = isCarro ? "block" : "none";
  campoCilindradas.style.display = isCarro ? "none" : "block";
});

form.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const marca = document.getElementById("marca").value;
  const modelo = document.getElementById("modelo").value;
  const diaria = parseFloat(document.getElementById("diaria").value);
  const tipo = tipoSelect.value;

  let veiculo;
  if (tipo === "carro") {
    const portas = parseInt(document.getElementById("portas").value, 10);
    veiculo = new Carro(marca, modelo, diaria, portas);
  } else {
    const cilindradas = parseInt(document.getElementById("cilindradas").value, 10);
    veiculo = new Moto(marca, modelo, diaria, cilindradas);
  }

  locadora.adicionarVeiculo(veiculo);
  renderizarLista();
  form.reset();
  campoPortas.style.display = "block";
  campoCilindradas.style.display = "none";
});

btnCalcular.addEventListener("click", () => {
  const dias = parseInt(document.getElementById("dias").value, 10);
  saida.textContent = "";

  locadora.getVeiculos().forEach((veiculo) => {
    log(`Aluguel do ${veiculo.descricao()} por ${dias} dias: R$ ${veiculo.calcularAluguel(dias).toFixed(2)}`);
  });

  log(`Valor total da locadora para ${dias} dias: R$ ${locadora.calcularTotal(dias).toFixed(2)}`);
});
