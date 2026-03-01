const player = {
    name: "Messi",
    position: "Forward",
    age: 36,
    goals: 25,
    assists: 15,
};

function showPlayerInfo(footballPlayer) {
    var totalContribute = footballPlayer.goals + footballPlayer["assists"];

    console.log("Tên: " + footballPlayer.name);
    console.log("Vị trí: " + footballPlayer.position);
    console.log("Tuổi: " + footballPlayer["age"]);
    console.log("Bàn thắng mùa này: " + footballPlayer.goals);
    console.log("Kiến tạo mùa này: " + footballPlayer.assists);
    console.log("Tổng đóng góp: " + totalContribute);
}

showPlayerInfo(player);
