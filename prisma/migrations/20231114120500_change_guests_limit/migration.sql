-- Alter Table
ALTER TABLE "group" 
ALTER COLUMN "guests" SET DEFAULT 0;

-- Drop and recreate constraint
ALTER TABLE "group" DROP CONSTRAINT IF EXISTS "group_guests_check";
ALTER TABLE "group" ADD CONSTRAINT "group_guests_check" CHECK ("guests" <= 1250);
