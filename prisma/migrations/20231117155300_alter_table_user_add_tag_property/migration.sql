-- AlterTable
ALTER TABLE "user" ADD COLUMN     "tag" BOOLEAN DEFAULT 'ALLOWED';

-- SetDefaultValueAsFalse
UPDATE "user" SET "tag" = 'ALLOWED';

-- ChangePropertyToRequired
ALTER TABLE "user" ALTER COLUMN "tag" SET NOT NULL;
