
const cl = console.log;

const gameForm = document.getElementById("gameForm");
const gameNameControl = document.getElementById("gameName");
const playerNameControl = document.getElementById("playerName");
const emailControl = document.getElementById("email");
const contactControl = document.getElementById("contact");
const gameCategoryControl = document.getElementById("gameCategory");
const gameLevelControl = document.getElementById("gameLevel");
const gameList = document.getElementById("gameList");

const submitBtn = document.getElementById("submitBtn");
const updateBtn = document.getElementById("updateBtn");


// Database

let gameArr = [];

if (localStorage.getItem("gameArr")) {
    gameArr = JSON.parse(localStorage.getItem("gameArr"));
}


// Save data

function saveTolocalstorage() {
    localStorage.setItem("gameArr", JSON.stringify(gameArr));
}


// Read functionality

function createList(arr) {

    let result = "";

    arr.forEach(ele => {

        result += `
        <li class="list-group-item mb-3" id="${ele.gameID}">

            <div class="d-flex justify-content-between">

                <div>

                    <h5>${ele.gameName}</h5>

                    <p class="mb-1">
                        <strong>Player Name:</strong> ${ele.playerName}
                    </p>

                    <p class="mb-1">
                        <strong>Email:</strong> ${ele.email}
                    </p>

                    <p class="mb-1">
                        <strong>Contact:</strong> ${ele.contact}
                    </p>

                    <p class="mb-1">
                        <strong>Game Category:</strong> ${ele.gameCategory}
                    </p>

                    <p class="mb-1">
                        <strong>Game Level:</strong> ${ele.gameLevel}
                    </p>

                </div>

                <div>

                    <button type="button" class="btn btn-info"
                    data-id="${ele.gameID}" onclick="onEdit(this)">Edit</button>

                    <button type="button" class="btn btn-danger"
                    data-id="${ele.gameID}" onclick="onRemove(this)">Remove</button>

                </div>

            </div>

        </li>`;

    });

    gameList.innerHTML = result;
}

createList(gameArr);


// Add functionality

function ongameArr(eve) {

    eve.preventDefault();

    let gameObj = {

        gameName: gameNameControl.value,
        playerName: playerNameControl.value,
        email: emailControl.value,
        contact: contactControl.value,
        gameCategory: gameCategoryControl.value,
        gameLevel: gameLevelControl.value,

        gameID: crypto.randomUUID()

    };

    gameArr.push(gameObj);

    localStorage.setItem("gameArr", JSON.stringify(gameArr));

    createList(gameArr);

    gameForm.reset();

    Swal.fire({
        title: "Game Player added successfully!",
        icon: "success",
        timer: 3000
    });

}

gameForm.addEventListener("submit", ongameArr);


// Edit functionality

function onEdit(ele) {

    let EDIT_ID = ele.dataset.id;

    let EDIT_OBJ = gameArr.find(game => {
        return game.gameID === EDIT_ID;
    });

    gameNameControl.value = EDIT_OBJ.gameName;
    playerNameControl.value = EDIT_OBJ.playerName;
    emailControl.value = EDIT_OBJ.email;
    contactControl.value = EDIT_OBJ.contact;
    gameCategoryControl.value = EDIT_OBJ.gameCategory;
    gameLevelControl.value = EDIT_OBJ.gameLevel;

    submitBtn.classList.add("d-none");
    updateBtn.classList.remove("d-none");

    gameNameControl.setAttribute("data-edit-id", EDIT_ID);

}


// Update functionality

function onGameUpdate() {

    let UPDATE_ID = gameNameControl.getAttribute("data-edit-id");

    let UPDATED_OBJ = gameArr.find(game => {
        return game.gameID === UPDATE_ID;
    });

    UPDATED_OBJ.gameName = gameNameControl.value;
    UPDATED_OBJ.playerName = playerNameControl.value;
    UPDATED_OBJ.email = emailControl.value;
    UPDATED_OBJ.contact = contactControl.value;
    UPDATED_OBJ.gameCategory = gameCategoryControl.value;
    UPDATED_OBJ.gameLevel = gameLevelControl.value;

    localStorage.setItem("gameArr", JSON.stringify(gameArr));

    gameForm.reset();

    updateBtn.classList.add("d-none");
    submitBtn.classList.remove("d-none");

    gameNameControl.removeAttribute("data-edit-id");

    createList(gameArr);

    Swal.fire({
        title: "Game Player updated successfully!",
        icon: "success",
        timer: 3000
    });

}

updateBtn.addEventListener("click", onGameUpdate);


// Remove functionality

function onRemove(ele) {

    let getconfirm = confirm("Are you sure?");

    if (getconfirm) {

        let REMOVE_ID = ele.dataset.id;

        let removeIndex = gameArr.findIndex(game => {
            return game.gameID === REMOVE_ID;
        });

        if (removeIndex !== -1) {
            gameArr.splice(removeIndex, 1);
        }

        localStorage.setItem("gameArr", JSON.stringify(gameArr));

        createList(gameArr);

        Swal.fire({
            title: "Game Player removed successfully!",
            icon: "success",
            timer: 3000
        });

    }

}
