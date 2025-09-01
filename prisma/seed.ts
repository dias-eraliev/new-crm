import { PrismaClient } from "../generated/prisma"
import { hash } from 'bcryptjs'

const prisma = new PrismaClient();

/**
 * Простой seed:
 * - очищает данные (unsafe для prod)
 * - создаёт 1 tenant
 * - создает несколько воронок
 * - пользователей
 * - лидов, распределённых по воронкам
 */

async function main() {
    console.time('seed');

    const password = await hash('password', 12);

    // Очистка (порядок с учётом связей)
    await prisma.lead.deleteMany();
    await prisma.leadFunnel.deleteMany();
    await prisma.user.deleteMany();
    await prisma.tenant.deleteMany();

    // Tenant
    const tenant = await prisma.tenant.create({
        data: {
            name: 'Demo Tenant',
        },
    });

    // Funnels
    const funnels = await prisma.$transaction([
        prisma.leadFunnel.create({ data: { name: 'Новые', tenantId: tenant.id } }),
        prisma.leadFunnel.create({ data: { name: 'В работе', tenantId: tenant.id } }),
        prisma.leadFunnel.create({ data: { name: 'Успешно', tenantId: tenant.id } }),
    ]);
    const [funnelNew, funnelInProgress, funnelWon] = funnels;

    // Users
    await prisma.user.createMany({
        data: [
            {
                email: 'admin@example.com',
                name: 'Admin User',
                permissions: ['leads.read', 'leads.write', 'users.manage'],
                roles: ['admin'],
                tenantId: tenant.id,
                password
            },
            {
                email: 'manager@example.com',
                name: 'Manager User',
                permissions: ['leads.read', 'leads.write'],
                roles: ['manager'],
                tenantId: tenant.id,
                password
            },
        ],
        skipDuplicates: true,
    });

    // Leads
    await prisma.lead.createMany({
        data: [
            {
                name: 'Alice Johnson',
                email: 'alice@example.com',
                tenantId: tenant.id,
                leadFunnelId: funnelNew.id,
            },
            {
                name: 'Bob Smith',
                email: 'bob@example.com',
                tenantId: tenant.id,
                leadFunnelId: funnelInProgress.id,
            },
            {
                name: 'Carol Davis',
                email: 'carol@example.com',
                tenantId: tenant.id,
                leadFunnelId: funnelInProgress.id,
            },
            {
                name: 'Dmitry Petrov',
                email: 'dmitry@example.com',
                tenantId: tenant.id,
                leadFunnelId: funnelWon.id,
            },
        ],
        skipDuplicates: true,
    });

    console.log('Seed завершён.');
    console.timeEnd('seed');
}

main()
    .catch((e) => {
        console.error('Seed ошибка:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });

