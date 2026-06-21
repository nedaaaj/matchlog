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

module.exports = { createMatch, getMatches };
