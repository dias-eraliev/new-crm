-- AlterTable
ALTER TABLE "public"."Lead" ADD COLUMN     "leadFunnelId" TEXT;

-- CreateTable
CREATE TABLE "public"."LeadFunnel" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "tenantId" TEXT,

    CONSTRAINT "LeadFunnel_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."LeadFunnel" ADD CONSTRAINT "LeadFunnel_tenantId_fkey" FOREIGN KEY ("tenantId") REFERENCES "public"."Tenant"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Lead" ADD CONSTRAINT "Lead_leadFunnelId_fkey" FOREIGN KEY ("leadFunnelId") REFERENCES "public"."LeadFunnel"("id") ON DELETE SET NULL ON UPDATE CASCADE;
