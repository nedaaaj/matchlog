const prisma = require("../lib/prisma");

async function createGameAccount(req, res) {
  try {
    const { game, nickname, region } = req.body;

    if (!game || !nickname || !region) {
      return res
        .status(400)
        .json({ error: "game, nickname and region are required" });
    }

    const allowedGames = ["LEAGUE", "NARAKA"];
    if (!allowedGames.includes(game)) {
      return res.status(400).json({ error: "game must be LEAGUE or NARAKA" });
    }

    const account = await prisma.gameAccount.create({
      data: {
        game,
        nickname,
        region,
        userId: req.userId,
      },
    });

    return res.status(201).json(account);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Something went wrong" });
  }
}

async function getMyGameAccounts(req, res) {
  try {
    const accounts = await prisma.gameAccount.findMany({
      where: { userId: req.userId },
    });

    return res.json(accounts);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Something went wrong" });
  }
}

module.exports = { createGameAccount, getMyGameAccounts };
