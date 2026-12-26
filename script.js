const firebaseConfig = {
  apiKey: "AIzaSyC0RcJ188TZr2-snvSZK2RfNVvmOC5gUa8",
  authDomain: "tree-f266e.firebaseapp.com",
  databaseURL: "https://tree-f266e-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "tree-f266e",
  storageBucket: "tree-f266e.firebasestorage.app",
  messagingSenderId: "140096496882",
  appId: "1:140096496882:web:b5f7120618949cedcf5c6b"
};
firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("gifts");
 
 
const tree = document.getElementById("tree");
const count = document.getElementById("count");
const hint = document.getElementById("hint");
const hangButton = document.getElementById("hangButton");
const cancelButton = document.getElementById("cancelButton");
 
const writeBox = document.getElementById("writeBox");
const form = document.getElementById("form");
const nameInput = document.getElementById("nameInput");
const messageInput = document.getElementById("messageInput");
const formCancel = document.getElementById("formCancel");
 
const readBox = document.getElementById("readBox");
const readGift = document.getElementById("readGift");
const readMessage = document.getElementById("readMessage");
const readName = document.getElementById("readName");
const closeButton = document.getElementById("closeButton");
 
 
let tapX = 0;
let tapY = 0;
let giftCount = 0;
let placing = false;
 
const treeOutline = [
    [0.477, 0.087],
    [0.603, 0.331],
    [0.502, 0.331],
    [0.676, 0.452],
    [0.510, 0.452],
    [0.672, 0.555],
    [0.548, 0.555],
    [0.689, 0.647],
    [0.517, 0.647],
    [0.517, 0.899],
    [0.449, 0.899],
    [0.449, 0.647],
    [0.281, 0.647],
    [0.421, 0.557],
    [0.285, 0.557],
    [0.450, 0.452],
    [0.271, 0.452],
    [0.445, 0.331],
    [0.351, 0.331]
];

function isOnTree(x, y) {
    let inside = false;

    for (let i = 0, j = treeOutline.length - 1; i < treeOutline.length; j = i++) {
        const [xi, yi] = treeOutline[i];
        const [xj, yj] = treeOutline[j];
        const crossesY = (yi > y) !== (yj > y);
        const crossingX = ((xj - xi) * (y - yi)) / (yj - yi) + xi;

        if (crossesY && x < crossingX) {
            inside = !inside;
        }
    }

    return inside;
}

 
function showGift(gift) {
    const image = document.createElement("img");
    image.src = gift.picture;
    image.className = "gift";
    image.style.left = gift.x + "%";
    image.style.top = gift.y + "%";
 
    image.addEventListener("click", function () {
        readGift.src = gift.picture;
        readMessage.textContent = gift.message;
        readName.textContent = "from " + gift.name;
        readBox.showModal();
    });
 
    tree.appendChild(image);
 
    giftCount = giftCount + 1;
    count.textContent = "gifts: " + giftCount;
}
 
 
notebook.on("child_added", function (snapshot) {
    showGift(snapshot.val());
});
 
 
hangButton.addEventListener("click", function () {
    placing = true;
    tree.classList.add("placing");
    hint.hidden = false;
    hangButton.hidden = true;
    cancelButton.hidden = false;
});
 
function stopPlacing() {
    placing = false;
    tree.classList.remove("placing");
    hint.hidden = true;
    hangButton.hidden = false;
    cancelButton.hidden = true;
}
 
cancelButton.addEventListener("click", stopPlacing);
 
 
tree.addEventListener("click", function (event) {
    if (!placing) return;
 
    const box = tree.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    if (!isOnTree(x, y)) return;

    tapX = Math.round(x * 100);
    tapY = Math.round(y * 100);
 
    stopPlacing();
    writeBox.showModal();
});
 
 
form.addEventListener("submit", function (event) {
    event.preventDefault();
    const picture = form.querySelector("input[name='gift']:checked").value;
 
    notebook.push({
        name: nameInput.value.trim(),
        message: messageInput.value.trim(),
        picture: picture,
        x: tapX,
        y: tapY
    });
 
    messageInput.value = "";
    writeBox.close();
});
 
 
formCancel.addEventListener("click", function () {
    writeBox.close();
});
 
closeButton.addEventListener("click", function () {
    readBox.close();
});