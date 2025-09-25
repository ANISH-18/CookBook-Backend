-- AlterTable
ALTER TABLE "public"."Recipe" ADD COLUMN     "deletedAt" TIMESTAMP(3),
ADD COLUMN     "removed" BOOLEAN NOT NULL DEFAULT false;
