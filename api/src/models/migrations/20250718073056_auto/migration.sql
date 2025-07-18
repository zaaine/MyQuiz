/*
  Warnings:

  - A unique constraint covering the columns `[name]` on the table `level` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "level_name_key" ON "level"("name");
