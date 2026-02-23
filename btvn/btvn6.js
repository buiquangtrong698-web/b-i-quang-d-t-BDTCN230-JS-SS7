let players = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần B-Hậu vệ",
    "P003-Lê Minh Hoàng-Tiền vệ",
    "P004-An-Tiền đạo"
];

function getShortestPlayerName() {

    let shortestName = "";
    let minLength = Infinity; 
    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        let name = parts[1];
        if (name.length < minLength) {
            minLength = name.length;
            shortestName = name;
        }
    }
    return shortestName;
}

function countPlayer(length) {
    let count = 0;
    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        let position = parts[2];

        if (position.length > length) {
            count++;
        }
    }
    return count;
}

console.log("Tên ngắn nhất:", getShortestPlayerName());
console.log("Số cầu thủ có vị trí dài hơn 7 ký tự:",
    countPlayer(7)
);