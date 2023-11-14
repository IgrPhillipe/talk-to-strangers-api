-- Alter Table
ALTER TABLE "group"
DROP COLUMN IF EXISTS "guests";

ALTER TABLE "group"
ADD COLUMN "guests" INTEGER NOT NULL DEFAULT 0;

-- Drop and recreate constraint
ALTER TABLE "group" DROP CONSTRAINT IF EXISTS "group_guests_check";
ALTER TABLE "group" ADD CONSTRAINT "group_guests_check" CHECK ("guests" >= 0 AND "guests" <= 1250);