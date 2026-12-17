-- CreateEnum
CREATE TYPE "ScoringMode" AS ENUM ('HIGHEST_WINS', 'LOWEST_WINS', 'WINNER_ONLY', 'COOPERATIVE');

-- CreateTable
CREATE TABLE "BoardGame" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "minPlayers" INTEGER NOT NULL,
    "maxPlayers" INTEGER NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "scoringMode" "ScoringMode" NOT NULL DEFAULT 'HIGHEST_WINS',
    "bggId" INTEGER,
    "yearPublished" INTEGER,
    "playingTime" INTEGER,
    "thumbnailUrl" TEXT,
    "imageUrl" TEXT,
    "bggRating" DOUBLE PRECISION,
    "bggSyncedAt" TIMESTAMP(3),

    CONSTRAINT "BoardGame_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Player" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Player_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GameNight" (
    "id" SERIAL NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "location" TEXT,
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "GameNight_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GameNightPlayer" (
    "gameNightId" INTEGER NOT NULL,
    "playerId" INTEGER NOT NULL,

    CONSTRAINT "GameNightPlayer_pkey" PRIMARY KEY ("gameNightId","playerId")
);

-- CreateTable
CREATE TABLE "Play" (
    "id" SERIAL NOT NULL,
    "gameNightId" INTEGER NOT NULL,
    "boardGameId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Play_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PlayScore" (
    "playId" INTEGER NOT NULL,
    "playerId" INTEGER NOT NULL,
    "score" INTEGER,
    "won" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "PlayScore_pkey" PRIMARY KEY ("playId","playerId")
);

-- CreateTable
CREATE TABLE "Rating" (
    "playerId" INTEGER NOT NULL,
    "boardGameId" INTEGER NOT NULL,
    "value" INTEGER NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Rating_pkey" PRIMARY KEY ("playerId","boardGameId")
);

-- CreateIndex
CREATE UNIQUE INDEX "BoardGame_bggId_key" ON "BoardGame"("bggId");

-- AddForeignKey
ALTER TABLE "GameNightPlayer" ADD CONSTRAINT "GameNightPlayer_gameNightId_fkey" FOREIGN KEY ("gameNightId") REFERENCES "GameNight"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GameNightPlayer" ADD CONSTRAINT "GameNightPlayer_playerId_fkey" FOREIGN KEY ("playerId") REFERENCES "Player"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Play" ADD CONSTRAINT "Play_gameNightId_fkey" FOREIGN KEY ("gameNightId") REFERENCES "GameNight"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Play" ADD CONSTRAINT "Play_boardGameId_fkey" FOREIGN KEY ("boardGameId") REFERENCES "BoardGame"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PlayScore" ADD CONSTRAINT "PlayScore_playId_fkey" FOREIGN KEY ("playId") REFERENCES "Play"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PlayScore" ADD CONSTRAINT "PlayScore_playerId_fkey" FOREIGN KEY ("playerId") REFERENCES "Player"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Rating" ADD CONSTRAINT "Rating_playerId_fkey" FOREIGN KEY ("playerId") REFERENCES "Player"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Rating" ADD CONSTRAINT "Rating_boardGameId_fkey" FOREIGN KEY ("boardGameId") REFERENCES "BoardGame"("id") ON DELETE CASCADE ON UPDATE CASCADE;

