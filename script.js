const prenom = document.getElementById('Prenom');
const nom = document.getElementById('nom');
const telephone = document.getElementById('telephone');
const btn = document.getElementById('btn-add');

const tbody1 = document.getElementById('liste_contact1');
const tbody2 = document.getElementById('liste_contact2');

const recherche = document.getElementById('recherche');

const indice_modifier = document.getElementById('indice');

let tab_contact = [];

// AJOUTER OU MODIFIER
btn.onclick = function () {

    if (
        prenom.value.trim() == '' ||
        nom.value.trim() == '' ||
        telephone.value.trim() == ''
    ) {
        alert('Tous les champs sont obligatoires');
        return;
    }

    let c = {
        prenom: prenom.value.trim(),
        nom: nom.value.trim(),
        telephone: telephone.value.trim()
    };

    // AJOUT
    if (indice_modifier.value == '') {
        tab_contact.push(c);
    }

    // MODIFICATION
    else {

        tab_contact[indice_modifier.value] = c;

        indice_modifier.value = "";

        btn.innerText = "Ajouter";

        btn.classList.remove('btn-warning');
        btn.classList.add('btn-success');
    }

    remplir_table();

    prenom.value = "";
    nom.value = "";
    telephone.value = "";
};

// REMPLIR LES 2 TABLEAUX
function remplir_table() {

    tbody1.innerHTML = "";
    tbody2.innerHTML = "";

    // RECHERCHE
    let mot = recherche.value.toLowerCase();

    let resultat = tab_contact.filter(contact =>
        contact.prenom.toLowerCase().includes(mot) ||
        contact.nom.toLowerCase().includes(mot) ||
        contact.telephone.includes(mot)
    );

    resultat.forEach((contact, indice) => {

        let ligne = `
            <tr>
                <td>${indice + 1}</td>
                <td>${contact.prenom}</td>
                <td>${contact.nom}</td>
                <td>${contact.telephone}</td>
                <td>
                    <button
                        class="btn btn-sm btn-warning"
                        onclick="modifier_contact(${indice})">
                        Modifier
                    </button>

                    <button
                        class="btn btn-sm btn-danger"
                        onclick="supprimer_contact(${indice})">
                        Supprimer
                    </button>
                </td>
            </tr>
        `;

        // PREMIER TABLEAU = 5 PERSONNES
        if (indice < 5) {
            tbody1.innerHTML += ligne;
        }

        // DEUXIEME TABLEAU = LE RESTE
        else {
            tbody2.innerHTML += ligne;
        }
    });
}

// SUPPRIMER
function supprimer_contact(position) {

    if (confirm('Voulez-vous supprimer ce contact ?')) {

        tab_contact.splice(position, 1);

        remplir_table();
    }
}

// MODIFIER
function modifier_contact(position) {

    indice_modifier.value = position;

    prenom.value = tab_contact[position].prenom;
    nom.value = tab_contact[position].nom;
    telephone.value = tab_contact[position].telephone;

    btn.innerText = "Mettre à jour";

    btn.classList.remove('btn-success');
    btn.classList.add('btn-warning');
}

// RECHERCHE EN TEMPS REEL
recherche.addEventListener('keyup', remplir_table);