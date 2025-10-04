import { PrismaClient, UserRole } from '@prisma/client';

const prisma = new PrismaClient();

async function initRoles() {
    try {
        await prisma.role.createMany({
          data: [
            { type: UserRole.super_admin },
            { type: UserRole.admin },
            { type: UserRole.moderator },
            { type: UserRole.user },
          ],
        });
        console.log('Roles created successfully');
        prisma.$disconnect();
    }catch (err) {
        console.log('Creation roles is failed')
        prisma.$disconnect()
        process.exit(1)
    }
}

initRoles()