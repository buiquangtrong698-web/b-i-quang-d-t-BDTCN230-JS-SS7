let playerIds = [];
let playerPositions = [];
let positions = ["Thủ môn", "Hậu vệ", "Tiền vệ", "Tiền đạo"];
let n = parseInt(prompt("Có bao nhiêu cầu thủ cần nhập?"));

for (let i = 0; i < n; i++) {
    let id;
    let isDuplicate;
    do {
        id = prompt("Nhập mã cầu thủ thứ ");
        isDuplicate = false;

        for (let j = 0; j < playerIds.length; j++) {
            if (playerIds[j] === id) {
                isDuplicate = true;
                alert("Mã đã tồn tại! Nhập lại.");
                break;
            }
        }
    } while (isDuplicate);

    let posNumber = parseInt(prompt("Chọn vị trí: 1-Thủ môn | 2-Hậu vệ | 3-Tiền vệ | 4-Tiền đạo"));
    let position = positions[posNumber - 1];
    playerIds.push(id);
    playerPositions.push(position);
}

function printTeamRoster() {
    console.log("Đội bóng hiện tại:");
    for (let i = 0; i < playerIds.length; i++) {
        console.log((i + 1)  + playerIds[i]  + playerPositions[i]);
    }
}

function findPlayersByPosition(position) {
    let indexes = [];
    for (let i = 0; i < playerPositions.length; i++) {
        if (playerPositions[i] === position) {
            indexes.push(i);
        }
    }
    return indexes;
}

printTeamRoster();

let searchNumber = parseInt(prompt("Muốn đếm vị trí nào? 1-Thủ môn | 2-Hậu vệ | 3-Tiền vệ | 4-Tiền đạo"));
let searchPosition = positions[searchNumber - 1];
let result = findPlayersByPosition(searchPosition);

console.log("Số cầu thủ ở vị trí " + searchPosition + ": " + result.length);
console.log("Các index: " + result);