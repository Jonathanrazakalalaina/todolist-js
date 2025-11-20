const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

// Fonction pour ajouter une tâche
function addTask() {
    if(inputBox.value === '') {
        alert("Vous devez écrire quelque chose !");
    } else {
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);

        // Création du bouton de suppression (la croix)
        let span = document.createElement("span");
        span.innerHTML = "\u00d7"; // Code unicode pour '×'
        li.appendChild(span);
    }
    // Vider le champ de texte après ajout
    inputBox.value = "";
    saveData(); // Sauvegarde optionnelle
}

// Gérer le clic sur la liste (Cocher ou Supprimer)
listContainer.addEventListener("click", function(e) {
    if(e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        saveData();
    } 
    else if(e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveData();
    }
}, false);

// Ajout de la touche "Entrée" pour valider
inputBox.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});

// --- Bonus : Sauvegarde locale (LocalStorage) ---
// Cela permet de garder les tâches même si on rafraîchit la page

function saveData() {
    localStorage.setItem("data", listContainer.innerHTML);
}

function showTask() {
    listContainer.innerHTML = localStorage.getItem("data");
}

// Charger les tâches au lancement
showTask();