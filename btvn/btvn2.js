let playerIds = [];
let playerPositions = [];

let n = +prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng?");

for (let i = 0; i < n; i++) {
    console.log("Nhập cầu thủ " + (i + 1));

    let id = prompt("Mã cầu thủ:");

    while (playerIds.indexOf(id) !== -1) {
        alert("Mã đã tồn tại! Nhập lại.");
        id = prompt("Mã cầu thủ:");
    }

    playerIds.push(id);

    let choice;
    let position = "";

    do {
        choice = +prompt("Vị trí (1: Thủ môn 2: Hậu vệ 3: Tiền vệ 4: Tiền đạo):");

        if (choice === 1) position = "Thủ môn";
        else if (choice === 2) position = "Hậu vệ";
        else if (choice === 3) position = "Tiền vệ";
        else if (choice === 4) position = "Tiền đạo";
        else alert("Nhập sai! Chọn từ 1 đến 4.");

    } while (choice <= 1 || choice >= 4);

    playerPositions.push(position);
}

function printTeamRoster() {
    console.log("Đội bóng hiện tại (" + playerIds.length + " cầu thủ):");

    for (let i = 0; i < playerIds.length; i++) {
        console.log((i + 1) + playerIds[i]  + playerPositions[i]);
    }
}

function findPlayersByPosition(position) {
    let result = [];

    for (let i = 0; i < playerPositions.length; i++) {
        if (playerPositions[i] === position) {
            result.push(i);
        }
    }

    return result;
}

printTeamRoster();

let search;
let pos = "";

do {
    search = +prompt("Nhập vị trí muốn đếm (1: Thủ môn 2: Hậu vệ 3: Tiền vệ 4: Tiền đạo):");

    if (search === 1) pos = "Thủ môn";
    else if (search === 2) pos = "Hậu vệ";
    else if (search === 3) pos = "Tiền vệ";
    else if (search === 4) pos = "Tiền đạo";
    else alert("Nhập sai! Chọn từ 1 đến 4.");

} while (search <= 1 || search >= 4);

let arr = findPlayersByPosition(pos);

console.log("Số cầu thủ ở vị trí " + pos + ": " + arr.length);
console.log("Các chỉ số cầu thủ ở vị trí " + pos + ": " + arr.join(", "));