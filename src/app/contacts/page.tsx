import { prisma } from "@/lib/db"

export const dynamic = 'force-dynamic'
import { Button } from "@/components/Button"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/Card"
import { Layout } from "@/components/Layout"
import styles from "./page.module.css"
import Link from "next/link"
import { Plus, Mail, Phone, Building2 } from "lucide-react"

async function getContacts() {
    try {
        const contacts = await prisma.contact.findMany({
            orderBy: { createdAt: "desc" },
            include: { company: true },
        })
        return contacts
    } catch (error) {
        console.warn("Database connection failed, using mock data")
        return [
            {
                id: "1",
                firstName: "Alice",
                lastName: "Johnson (Mock)",
                email: "alice@example.com",
                phone: "555-1111",
                jobTitle: "CTO",
                company: { name: "Acme Corp (Mock)" },
                createdAt: new Date(),
                updatedAt: new Date(),
                department: null,
                companyId: "1"
            },
            {
                id: "2",
                firstName: "Bob",
                lastName: "Smith (Mock)",
                email: "bob@example.com",
                phone: "555-2222",
                jobTitle: "Manager",
                company: { name: "Globex Corp (Mock)" },
                createdAt: new Date(),
                updatedAt: new Date(),
                department: null,
                companyId: "2"
            }
        ]
    }
}

export default async function ContactsPage() {
    const contacts = await getContacts()

    return (
        <Layout>
            <div className={styles.header}>
                <h1 className={styles.title}>Contacts</h1>
                <Link href="/contacts/new">
                    <Button>
                        <Plus className="w-4 h-4 mr-2" />
                        New Contact
                    </Button>
                </Link>
            </div>

            {contacts.length === 0 ? (
                <div className={styles.emptyState}>
                    <p>No contacts found. Create your first contact to get started.</p>
                </div>
            ) : (
                <div className={styles.grid}>
                    {contacts.map((contact) => (
                        <Link key={contact.id} href={`/contacts/${contact.id}`} style={{ textDecoration: 'none' }}>
                            <Card className={styles.contactCard}>
                                <CardHeader>
                                    <div className={styles.cardHeaderContent}>
                                        <div className={styles.avatar}>
                                            {contact.firstName[0]}{contact.lastName[0]}
                                        </div>
                                        <div>
                                            <CardTitle>{contact.firstName} {contact.lastName}</CardTitle>
                                            <CardDescription>{contact.jobTitle || "No Title"}</CardDescription>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className={styles.contactInfo}>
                                        {contact.email && (
                                            <div className={styles.infoRow}>
                                                <Mail className="w-4 h-4" />
                                                {contact.email}
                                            </div>
                                        )}
                                        {contact.phone && (
                                            <div className={styles.infoRow}>
                                                <Phone className="w-4 h-4" />
                                                {contact.phone}
                                            </div>
                                        )}
                                        {contact.company && (
                                            <div className={styles.infoRow}>
                                                <Building2 className="w-4 h-4" />
                                                {contact.company.name}
                                            </div>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
            )}
        </Layout>
    )
}
