-- CreateTable
CREATE TABLE "group" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "continent" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "group_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "group_name_key" ON "group"("name");

-- Alter Table
ALTER TABLE "user"
ADD COLUMN "groupId" TEXT;

-- Add ForeignKey
ALTER TABLE "user"
ADD CONSTRAINT "user_group_fkey" FOREIGN KEY ("groupId") REFERENCES "group"("id");

-- Alter Table
ALTER TABLE "conversation"
ADD COLUMN "isVerified" BOOLEAN NOT NULL DEFAULT false;