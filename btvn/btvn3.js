let players = [];
let positions = ["Thủ môn", "Hậu vệ", "Tiền vệ", "Tiền đạo"];
let n = +prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng?");
for (let i = 0; i < n; i++) {
    console.log("Nhập cầu thủ " + (i + 1));
    let id;
    let isDuplicate;
    do {
        id = prompt("Nhập mã cầu thủ:");
        isDuplicate = false;
        for (let j = 0; j < players.length; j++) {
            let parts = players[j].split("-");
            if (parts[0] === id) {
                isDuplicate = true;
                alert("Mã đã tồn tại! Nhập lại.");
                break;
            }
        }

    } while (isDuplicate);
    let name;
    do {
        name = prompt("Nhập tên cầu thủ:");
        if (name === "") {
            alert("Tên không được để trống!");
        }
    } while (name === "");

    let choice;
    let position = "";

    do {
        choice = +prompt("Chọn vị trí (1: Thủ môn 2: Hậu vệ 3: Tiền vệ 4: Tiền đạo)");

        if (choice >= 1 && choice <= 4) {
            position = positions[choice - 1];
        } else {
            alert("Nhập sai! Chọn từ 1 đến 4.");
        }

    } while (choice <= 1 || choice >= 4);

    let playerInfo = id  + name  + position;
    players.push(playerInfo);
}
function printTeamRoster() {
    console.log("Đội bóng hiện tại:");

    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");

        console.log((i + 1) +". Mã: " + parts[0] + " | Tên: " + parts[1] +" | Vị trí: " + parts[2] );
    }
}

function pushPlayer(name, postion) {
    let id = "P" + (players.length + 1).toString().padStart(3, "0");
    let newPlayer = id  + name  + position;
    players.push(newPlayer);
    console.log("Đã thêm cầu thủ: " + newPlayer);
}
printTeamRoster();
