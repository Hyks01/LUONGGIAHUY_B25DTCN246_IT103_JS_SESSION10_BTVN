const teamHistory = [
    {
        name: "Messi",
        position: "Forward",
        nationality: "Argentina",
        seasons: {
            "2022-2023": { matches: 34, goals: 21, assists: 14, yellowCards: 4 },
            "2023-2024": { matches: 32, goals: 25, assists: 15, yellowCards: 2 },
            "2024-2025": { matches: 28, goals: 18, assists: 12, yellowCards: 0 },
        },
    },
    {
        name: "Ronaldo",
        position: "Forward",
        nationality: "Portugal",
        seasons: {
            "2022-2023": { matches: 38, goals: 28, assists: 8, yellowCards: 5 },
            "2023-2024": { matches: 25, goals: 30, assists: 10, yellowCards: 4 },
            "2024-2025": { matches: 30, goals: 22, assists: 9, yellowCards: 3 },
        },
    },
];

function generatePlayerSeasonReport(playerName, teamHistory) {
    var foundPlayer = teamHistory.find(function(footballPlayer) {
        return footballPlayer.name === playerName;
    });

    if (!foundPlayer) {
        return "Không tìm thấy cầu thủ " + playerName;
    }

    var seasonKeyList = Object.keys(foundPlayer["seasons"]);

    var totalMatches = 0;
    var totalGoals = 0;
    var totalAssists = 0;
    var totalYellowCard = 0;
    var bestSeasonKey = seasonKeyList[0];

    seasonKeyList.forEach(function(seasonKey) {
        var seasonData = foundPlayer.seasons[seasonKey];
        totalMatches += seasonData["matches"];
        totalGoals += seasonData.goals;
        totalAssists += seasonData["assists"];
        totalYellowCard += seasonData.yellowCards;

        var currentBestData = foundPlayer["seasons"][bestSeasonKey];
        if (seasonData.goals > currentBestData.goals ||
            (seasonData.goals === currentBestData.goals && seasonData["assists"] > currentBestData["assists"])) {
            bestSeasonKey = seasonKey;
        }
    });

    var bestSeasonData = foundPlayer.seasons[bestSeasonKey];

    var playerReport = {
        name: foundPlayer.name,
        position: foundPlayer["position"],
        nationality: foundPlayer.nationality,
        careerStats: {
            totalMatches: totalMatches,
            totalGoals: totalGoals,
            totalAssists: totalAssists,
            totalYellowCards: totalYellowCard,
            averageGoalsPerMatch: parseFloat((totalGoals / totalMatches).toFixed(2)),
            averageAssistsPerMatch: parseFloat((totalAssists / totalMatches).toFixed(2)),
            bestSeason: {
                season: bestSeasonKey,
                goals: bestSeasonData["goals"],
                assists: bestSeasonData.assists,
            },
        },
    };

    console.log(playerReport);
    return playerReport;
}

generatePlayerSeasonReport("Messi", teamHistory);
