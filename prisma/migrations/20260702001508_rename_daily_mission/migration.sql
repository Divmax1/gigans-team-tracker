/*
  Warnings:

  - You are about to drop the column `checkinId` on the `ActivityEntry` table. All the data in the column will be lost.
  - You are about to drop the column `checkinId` on the `Attachment` table. All the data in the column will be lost.
  - You are about to drop the `DailyCheckin` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `missionId` to the `ActivityEntry` table without a default value. This is not possible if the table is not empty.
  - Added the required column `missionId` to the `Attachment` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "ActivityEntry" DROP CONSTRAINT "ActivityEntry_checkinId_fkey";

-- DropForeignKey
ALTER TABLE "Attachment" DROP CONSTRAINT "Attachment_checkinId_fkey";

-- DropForeignKey
ALTER TABLE "DailyCheckin" DROP CONSTRAINT "DailyCheckin_memberId_fkey";

-- AlterTable
ALTER TABLE "ActivityDefinition" ADD COLUMN     "isPriority" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "isRequired" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "ActivityEntry" DROP COLUMN "checkinId",
ADD COLUMN     "missionId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Attachment" DROP COLUMN "checkinId",
ADD COLUMN     "missionId" TEXT NOT NULL;

-- DropTable
DROP TABLE "DailyCheckin";

-- CreateTable
CREATE TABLE "DailyMission" (
    "id" TEXT NOT NULL,
    "memberId" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "biggestWin" TEXT,
    "biggestChallenge" TEXT,
    "learnings" TEXT,
    "focusTomorrow" TEXT,
    "dailyScore" INTEGER NOT NULL DEFAULT 0,
    "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "submittedAt" TIMESTAMP(3),
    "editCount" INTEGER NOT NULL DEFAULT 0,
    "idleTimeSeconds" INTEGER NOT NULL DEFAULT 0,
    "isCompleted" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DailyMission_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "DailyMission" ADD CONSTRAINT "DailyMission_memberId_fkey" FOREIGN KEY ("memberId") REFERENCES "WorkspaceMember"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ActivityEntry" ADD CONSTRAINT "ActivityEntry_missionId_fkey" FOREIGN KEY ("missionId") REFERENCES "DailyMission"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Attachment" ADD CONSTRAINT "Attachment_missionId_fkey" FOREIGN KEY ("missionId") REFERENCES "DailyMission"("id") ON DELETE CASCADE ON UPDATE CASCADE;
