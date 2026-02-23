let players = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Thị B-Hậu vệ",
    "P003-Lê Văn C-Hậu vệ",
    "P004-Phạm Văn D-Tiền vệ",
    "P005-Hoàng Thị E-Tiền đạo",
    "P006-Vũ Minh F-Tiền đạo",
    "P007-Đặng Văn G-Thủ môn"
];

function getAll() {
    let positions = [];
    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        let position = parts[2];
        if (positions.indexOf(position) === -1) {
            positions.push(position);
        }
    }
    return positions;
}
function findPlayer() {
    let longestName = "";
    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        let name = parts[1];
        if (name.length > longestName.length) {
            longestName = name;
        }
    }
    return longestName;
}
function countPlayer(letter) {
    let count = 0;
    letter = letter.toLowerCase();
    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        let name = parts[1].toLowerCase();
        if (name.indexOf(letter) === 0) {
            count++;
        }
    }
    return count;
}

console.log("Các vị trí trong đội:", getAll());
console.log("Tên cầu thủ dài nhất:", findPlayer());
console.log("Số cầu thủ bắt đầu bằng chữ n là",
    countPlayer("N")
);