import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

async function main() {
    // Clean up existing data
    await prisma.activity.deleteMany()
    await prisma.deal.deleteMany()
    await prisma.contact.deleteMany()
    await prisma.company.deleteMany()

    // Create Companies
    const acme = await prisma.company.create({
        data: {
            name: "Acme Corp",
            industry: "Technology",
            website: "https://acme.com",
            phone: "+1 (555) 123-4567",
        },
    })

    const globex = await prisma.company.create({
        data: {
            name: "Globex Corporation",
            industry: "Manufacturing",
            website: "https://globex.com",
            phone: "+1 (555) 987-6543",
        },
    })

    // Create Contacts
    const alice = await prisma.contact.create({
        data: {
            firstName: "Alice",
            lastName: "Johnson",
            email: "alice@acme.com",
            phone: "+1 (555) 111-2222",
            jobTitle: "CTO",
            companyId: acme.id,
        },
    })

    const bob = await prisma.contact.create({
        data: {
            firstName: "Bob",
            lastName: "Smith",
            email: "bob@globex.com",
            phone: "+1 (555) 333-4444",
            jobTitle: "Procurement Manager",
            companyId: globex.id,
        },
    })

    // Create Deals
    await prisma.deal.createMany({
        data: [
            {
                name: "Acme Cloud Migration",
                amount: 50000,
                stage: "Negotiation",
                probability: 80,
                closeDate: new Date("2024-12-31"),
                companyId: acme.id,
                contactId: alice.id,
            },
            {
                name: "Globex ERP Upgrade",
                amount: 120000,
                stage: "Proposal",
                probability: 60,
                closeDate: new Date("2025-03-15"),
                companyId: globex.id,
                contactId: bob.id,
            },
        ],
    })

    console.log("Seeding completed.")
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
