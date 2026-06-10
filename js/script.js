const menu = document.getElementById("menu");
const icon = document.getElementById("menu-icon");

icon.addEventListener("click", () => {
  menu.classList.toggle("active");
});

function toggleCard(btn){
  const card = btn.parentElement;
  const more = card.querySelector(".more");

  card.classList.toggle("active");

  if(card.classList.contains("active")){
    btn.innerText = "Saiba menos";
    more.style.maxHeight = more.scrollHeight + "px";
    more.style.opacity = "1";
  } else {
    btn.innerText = "Saiba mais";
    more.style.maxHeight = "0";
    more.style.opacity = "0";
  }
}

function toggleCard(btn){
  const card = btn.parentElement;
  const more = card.querySelector(".more");

  card.classList.toggle("active");

  if(card.classList.contains("active")){
    btn.innerText = "Ver menos";
    more.style.maxHeight = more.scrollHeight + "px";
    more.style.opacity = "1";
  } else {
    btn.innerText = "Ver mais";
    more.style.maxHeight = "0";
    more.style.opacity = "0";
  }
}

ScrollReveal().reveal('.title', {
  delay: 200,
  distance: '20px',
  origin: 'top'
});

document
.getElementById("form")
.addEventListener("submit", function(e){

    e.preventDefault();

    const tutor =
    document.getElementById("tutor").value;

    const pet =
    document.getElementById("pet").value;

    const servico =
    document.getElementById("servico").value;

    const data =
    document.getElementById("data").value;

    const hora =
    document.getElementById("hora").value;

    const obs =
    document.getElementById("obs").value;

    const mensagem =
`🐾 *Novo Agendamento*

 Tutor: ${tutor}

 Pet: ${pet}

 Serviço: ${servico}

 Data: ${data}

 Horário: ${hora}

 Observações:
${obs}`;

    const numero =
    "5581999999999";

    const url =
    `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

    window.open(url, "_blank");

    this.reset();

});

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {

    const button = item.querySelector('.faq-question');

    button.addEventListener('click', () => {

        faqItems.forEach(faq => {

            if(faq !== item){
                faq.classList.remove('active');
            }

        });

        item.classList.toggle('active');

    });

});

function calcularPet(){

    const peso = Number(
        document.getElementById('peso').value
    );

    const idade = Number(
        document.getElementById('idade').value
    );

    const resultado =
    document.getElementById('resultado');

    if(!peso || !idade){

        resultado.innerHTML =
        "Preencha todos os campos.";

        return;
    }

    const racao = (peso * 30).toFixed(0);
    const agua = (peso * 60).toFixed(0);

    resultado.innerHTML = `
    <div class="resultado-box">

        <button class="fechar-resultado"
            onclick="fecharResultado()">
            ✕
        </button>

        <h3>Resultado 🐾</h3>

        <p><strong>Peso:</strong> ${peso}kg</p>

        <p><strong>Ração diária:</strong> ${racao}g</p>

        <p><strong>Água recomendada:</strong> ${agua}ml</p>

        <p><strong>Idade:</strong> ${idade} anos</p>

    </div>
`;
}

function fecharResultado(){

    document.getElementById('resultado')
    .innerHTML = '';

}

function respostaMia(tipo){

    const resposta =
    document.getElementById('mia-response');

    let mensagem = '';

    if(tipo === 'apetite'){

        mensagem = `
        <div class="mia-message">
            🐶 Se o pet estiver sem apetite por mais de 24h,
            recomendamos procurar um veterinário.
        </div>
        `;
    }

    if(tipo === 'banho'){

        mensagem = `
        <div class="mia-message">
            🛁 Você pode agendar um banho através
            do formulário de atendimento.
        </div>
        `;
    }

    if(tipo === 'vacina'){

        mensagem = `
        <div class="mia-message">
            💉 As vacinas devem estar sempre em dia.
            Consulte nosso veterinário para orientação.
        </div>
        `;
    }


    if(resposta.innerHTML === mensagem){

        resposta.innerHTML = '';

        return;
    }

    resposta.innerHTML = mensagem;
}