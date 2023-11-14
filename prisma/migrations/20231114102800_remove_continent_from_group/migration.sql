-- Alter Table
ALTER TABLE "group"
DROP COLUMN "continent";

-- Alter Table
ALTER TABLE "group" ADD COLUMN "guests" INTEGER NOT NULL DEFAULT 0;

-- Alter Table
ALTER TABLE "group" ADD CONSTRAINT "group_guests_check" CHECK ("guests" <= 2);