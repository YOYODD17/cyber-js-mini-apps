if (document.body.id === "page-ToDoList") {
        
    const inputText = document.getElementById('input-Text');
    const bouttonAdd = document.getElementById('Button-Add');
    const listContainer = document.getElementById('List-Container');

    const donneesSauvegardees = localStorage.getItem('mesTaches');
    let lesTaches = donneesSauvegardees ? JSON.parse(donneesSauvegardees) : [];

    bouttonAdd.addEventListener('click', function(e) {
        if (inputText.value.trim() === '') {
            alert('Le champ est vide !');
            return;
        }

        lesTaches.push({
            nom: inputText.value,
            terminee: false
        });
        afficherTaches();
        sauvegarderTaches()

        inputText.value = '';
    });

    function afficherTaches (){
        listContainer.innerHTML = '';
        lesTaches.forEach(function(tache, index) {
            let List = document.createElement('li');
            List.textContent = tache.nom;
            List.classList.add('ListClass');
            let btnX = document.createElement('button')
            btnX.textContent = "X";
            btnX.classList.add('btn-supprimer');
            btnX.addEventListener('click', function(e) {
                e.stopPropagation();
                lesTaches.splice(index, 1)
                afficherTaches();
                sauvegarderTaches()
            });
            List.addEventListener('click', function(e) {
                tache.terminee = !tache.terminee;
                afficherTaches();
                sauvegarderTaches()
            });
            if (tache.terminee) {
                    List.style.textDecoration = 'line-through';
                }
                List.appendChild(btnX);
                listContainer.appendChild(List);
            });

        };

        function sauvegarderTaches() {
            localStorage.setItem('mesTaches', JSON.stringify(lesTaches));
        }
        afficherTaches();
}

// Challenge

if (document.body.id === "Challenge" ) {

    const inputChallenge = document.getElementById('numberChallenge');
    const bouttonChallenge = document.getElementById('bouttonChallenge');
    const message = document.getElementById('message');
    const attempts = document.getElementById('attempts');
    const bouttonRejouer = document.getElementById('bouttonRejouer');

    

    let nombreMystere = Math.floor(Math.random() * 100) + 1;
    let essais = 0;

    console.log(nombreMystere);

    bouttonChallenge.addEventListener("click", function() {
        const proposition = Number(inputChallenge.value);
        if (nombreMystere > proposition) {
            message.textContent = "Trop petit !";
        } else if (nombreMystere < proposition) {
            message.textContent = "Trop grand !";
        } else if(nombreMystere === proposition) {
            message.textContent = "Bravo !";
        }
        essais++;
        attempts.textContent = "Essais : " + essais;
        console.log(proposition);
    });

    bouttonRejouer.addEventListener("click", function() {
        essais = 0;
        nombreMystere = Math.floor(Math.random() * 100) + 1;
        console.log(nombreMystere);
        attempts.textContent = "";
        message.textContent = "";
        inputChallenge.value = "";
    });

}