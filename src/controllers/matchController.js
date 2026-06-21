const prisma = require("../lib/prisma");

async function createMatch(req, res) {
  try {
    const { gameAccountId, character, result, kills, deaths, assists } =
      req.body;

    if (!gameAccountId || !character || !result) {
      return res
        .status(400)
        .json({ error: "gameAccountId, character and result are required" });
    }

    const allowedResults = ["WIN", "LOSS"];
    if (!allowedResults.includes(result)) {
      return res.status(400).json({ error: "result must be WIN or LOSS" });
    }

    const account = await prisma.gameAccount.findUnique({
      where: { id: gameAccountId },
    });

    if (!account) {
      return res.status(404).json({ error: "Game account not found" });
    }

    if (account.userId !== req.userId) {
      return res
        .status(403)
        .json({ error: "This game account does not belong to you" });
    }

    const match = await prisma.match.create({
      data: {
        gameAccountId,
        character,
        result,
        kills: kills ?? 0,
        deaths: deaths ?? 0,
        assists: assists ?? 0,
      },
    });

    return res.status(201).json(match);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Something went wrong" });
  }
}

async function getMatches(req, res) {
  try {
    const gameAccountId = Number(req.params.gameAccountId);

    const account = await prisma.gameAccount.findUnique({
      where: { id: gameAccountId },
    });

    if (!account) {
      return res.status(404).json({ error: "Game account not found" });
    }

    if (account.userId !== req.userId) {
      return res
        .status(403)
        .json({ error: "This game account does not belong to you" });
    }

    const matches = await prisma.match.findMany({
      where: { gameAccountId },
      orderBy: { playedAt: "desc" },
    });

    return res.json(matches);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Something went wrong" });
  }
}
async function getStats(req, res) {
  try {
    const gameAccountId = Number(req.params.gameAccountId);

    const account = await prisma.gameAccount.findUnique({
      where: { id: gameAccountId },
    });

    if (!account) {
      return res.status(404).json({ error: "Game account not found" });
    }

    if (account.userId !== req.userId) {
      return res
        .status(403)
        .json({ error: "This game account does not belong to you" });
    }

    const matches = await prisma.match.findMany({
      where: { gameAccountId },
    });

    const totalMatches = matches.length;

    if (totalMatches === 0) {
      return res.json({
        totalMatches: 0,
        wins: 0,
        losses: 0,
        winrate: 0,
        avgKills: 0,
        avgDeaths: 0,
        avgAssists: 0,
        kda: 0,
        favoriteCharacter: null,
      });
    }

    const wins = matches.filter((m) => m.result === "WIN").length;
    const losses = totalMatches - wins;
    const winrate = Math.round((wins / totalMatches) * 100);

    const totalKills = matches.reduce((sum, m) => sum + m.kills, 0);
    const totalDeaths = matches.reduce((sum, m) => sum + m.deaths, 0);
    const totalAssists = matches.reduce((sum, m) => sum + m.assists, 0);

    const avgKills = +(totalKills / totalMatches).toFixed(1);
    const avgDeaths = +(totalDeaths / totalMatches).toFixed(1);
    const avgAssists = +(totalAssists / totalMatches).toFixed(1);

    const kda = +(
      (totalKills + totalAssists) /
      Math.max(totalDeaths, 1)
    ).toFixed(2);

    const charCounts = {};
    for (const m of matches) {
      charCounts[m.character] = (charCounts[m.character] || 0) + 1;
    }
    const favoriteCharacter = Object.keys(charCounts).reduce((a, b) =>
      charCounts[a] >= charCounts[b] ? a : b,
    );

    return res.json({
      totalMatches,
      wins,
      losses,
      winrate,
      avgKills,
      avgDeaths,
      avgAssists,
      kda,
      favoriteCharacter,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Something went wrong" });
  }
}
module.exports = { createMatch, getMatches, getStats };
