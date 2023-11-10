-- AlterTable
ALTER TABLE "user" ADD COLUMN     "is_at_talk" BOOLEAN DEFAULT false;

-- SetDefaultValueAsFalse
UPDATE "user" SET "is_at_talk" = false;

-- ChangePropertyToRequired
ALTER TABLE "user" ALTER COLUMN "is_at_talk" SET NOT NULL;
