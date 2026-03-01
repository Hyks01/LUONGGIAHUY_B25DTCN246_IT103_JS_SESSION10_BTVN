const player = {
    name: "De Bruyne",
    position: "Midfielder",
    goals: 8,
    assists: 25,
    matchesPlayed: 35,
};

function addPerformanceScore(footballPlayer) {
    var efficiencyPerGame = (footballPlayer.goals + footballPlayer["assists"]) / footballPlayer.matchesPlayed;
    footballPlayer.performancePerMatch = parseFloat(efficiencyPerGame.toFixed(2));

    if (footballPlayer["performancePerMatch"] >= 1.0) {
        footballPlayer.isKeyPlayer = true;
    } else {
        footballPlayer.isKeyPlayer = false;
    }

    console.log(footballPlayer);
}

addPerformanceScore(player);
