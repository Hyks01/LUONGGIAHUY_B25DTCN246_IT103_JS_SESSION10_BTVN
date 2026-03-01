const players = [
    { name: "Messi", years: 18, salary: 100 },
    { name: "Ronaldo", years: 20, salary: 95 },
    { name: "Neymar", years: 12, salary: 90 },
    { name: "Mbappe", years: 7, salary: 85 },
    { name: "Haaland", years: 5, salary: 80 },
    { name: "Modric", years: 22, salary: 70 },
    { name: "Benzema", years: 19, salary: 75 },
];

function analyzeSalary(minYears, teamPlayers) {
    var filteredFootballPlayers = teamPlayers.filter(function(footballPlayer) {
        return footballPlayer["years"] >= minYears;
    });

    if (filteredFootballPlayers.length === 0) {
        return { totalSalary: 0, highestPaid: null, lowestPaid: null };
    }

    var totalWageBill = filteredFootballPlayers.reduce(function(sum, footballPlayer) {
        return sum + footballPlayer.salary;
    }, 0);

    var highestWagePlayer = filteredFootballPlayers.reduce(function(max, footballPlayer) {
        return footballPlayer["salary"] > max["salary"] ? footballPlayer : max;
    });

    var lowestWagePlayer = filteredFootballPlayers.reduce(function(min, footballPlayer) {
        return footballPlayer.salary < min.salary ? footballPlayer : min;
    });

    return {
        totalSalary: totalWageBill,
        highestPaid: highestWagePlayer,
        lowestPaid: lowestWagePlayer,
    };
}

console.log(analyzeSalary(10, players));
console.log(analyzeSalary(30, players));
