-- AlterTable
ALTER TABLE "user" ADD COLUMN     "is_verified" BOOLEAN DEFAULT false;

-- SetDefaultValueAsFalse
UPDATE "user" SET "is_verified" = false;

-- ChangePropertyToRequired
ALTER TABLE "user" ALTER COLUMN "is_verified" SET NOT NULL;
