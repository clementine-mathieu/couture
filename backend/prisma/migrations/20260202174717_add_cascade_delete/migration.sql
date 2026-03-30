-- DropForeignKey
ALTER TABLE "Fabric" DROP CONSTRAINT "Fabric_userId_fkey";

-- DropForeignKey
ALTER TABLE "Pattern" DROP CONSTRAINT "Pattern_userId_fkey";

-- AddForeignKey
ALTER TABLE "Fabric" ADD CONSTRAINT "Fabric_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Pattern" ADD CONSTRAINT "Pattern_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
