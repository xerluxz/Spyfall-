let cards = [];
let currentPlayer = 0;
let totalPlayers = 0;

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function createCards(playerCount, spyCount, location, roles) {
    const deck = [];

    for (let i = 0; i < spyCount; i++) {
    deck.push({ type: "spy" });
    }

    const normalCount = playerCount - spyCount;
    for (let i = 0; i < normalCount; i++) {
    deck.push({
        type: "normal",
        role: roles[i % roles.length],
        location: location
    });
    }

    return shuffle(deck);
}

document.getElementById("startSetup").onclick = () => {
    const playerCount = parseInt(document.getElementById("playerCount").value);
    const spyCount = parseInt(document.getElementById("spyCount").value);
    const location = document.getElementById("location").value.trim();
    const rolesInput = document.getElementById("roles").value.trim();
    const errorEl = document.getElementById("error");

        errorEl.textContent = "";

    if (!playerCount || !spyCount || !location || !rolesInput) {
        errorEl.textContent = "กรอกข้อมูลให้ครบ";
        return;
    }

    if (spyCount >= playerCount) {
        errorEl.textContent = "จำนวน Spy ต้องน้อยกว่าผู้เล่น";
        return;
    }

    const roles = rolesInput.split(",").map(r => r.trim()).filter(r => r);

    if (roles.length < playerCount - spyCount) {
        errorEl.textContent = "จำนวนบทบาทไม่พอ";
        return;
    }

    totalPlayers = playerCount;
    cards = createCards(playerCount, spyCount, location, roles);

    document.getElementById("setup").classList.add("hidden");
    document.getElementById("cardScreen").classList.remove("hidden");

    showTurn();
};

function showTurn() {
    document.getElementById("playerTurn").textContent = "ผู้เล่นคนที่" + (currentPlayer+1);

    document.getElementById("cardResult").classList.add("hidden");
    document.getElementById("confirmCard").classList.add("hidden");
    document.getElementById("openCard").classList.remove("hidden");
}

document.getElementById("openCard").onclick = () => {
    const card = cards[currentPlayer];
    const resultEL = document.getElementById("cardResult");

    if (card.type === "spy") {
        resultEL.innerHTML = "<h3> คุณคือ SPY <h3>";
    }
    else {
        resultEL.innerHTML = `
        <h3>บทบาท : ${card.role}</h3>
        <p>บทบาท : ${card.location}</p>
        `;
    }

    resultEL.classList.remove("hidden");
    document.getElementById("openCard").classList.add("hidden")
    document.getElementById("confirmCard").classList.remove("hidden")
}

document.getElementById("confirmCard").onclick = () => {
    currentPlayer++;

    if (currentPlayer >= totalPlayers) {
        document.getElementById("cardScreen").classList.add("hidden");
        document.getElementById("readyScreen").classList.remove("hidden");
        return;
    }

    alert("ส่งให้ผู้เล่นคนที่"+(currentPlayer + 1));
    showTurn();
};
