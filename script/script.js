const teamMembers = [
  {
    name: "Marco Bianchi",
    role: "Designer",
    email: "marcobianchi@team.com",
    img: "img/male1.png"
  },
  {
    name: "Laura Rossi",
    role: "Front-end Developer",
    email: "laurarossi@team.com",
    img: "img/female1.png"
  },
  {
    name: "Giorgio Verdi",
    role: "Back-end Developer",
    email: "giorgioverdi@team.com",
    img: "img/male2.png"
  },
  {
    name: "Marta Ipsum",
    role: "SEO Specialist",
    email: "martarossi@team.com",
    img: "img/female2.png"
  },
  {
    name: "Roberto Lorem",
    role: "SEO Specialist",
    email: "robertolorem@team.com",
    img: "img/male3.png"
  },
  {
    name: "Daniela Amet",
    role: "Analyst",
    email: "danielaamet@team.com",
    img: "img/female3.png"
  }
];

// Variabile collegata al file html
const cardContainer = document.getElementById("container-card");

let card = "";
// ciclo per prendere gli oggetti all'iterno dell'array 

for (let i = 0; i < teamMembers.length; i++) {
  let element = teamMembers[i];
  card += addCard(element);


}
// output
cardContainer.innerHTML = card;
// creo funzione per aggiungere gli oggetti alla pagina html

function addCard(input) {
  const { name, role, email, img } = input;
  const cardHtml = `<div class="card mb-3 col-4" style="max-width: 540px;">
                    <div class="row g-0">
                        <div class="col-sm-4">
                            <img src="${img}" class="img-fluid rounded-start" alt="${name}">
                        </div>
                        <div class="col-md-8">
                            <div class="card-body">
                                <h5 class="card-title">${name}</h5>
                                <p class="role">${role}</p>
                                <a class="mail"><small class="text-body-secondary">${email}</small></a>
                            </div>
                        </div>
                    </div>
                </div>`;
  return cardHtml
}
``