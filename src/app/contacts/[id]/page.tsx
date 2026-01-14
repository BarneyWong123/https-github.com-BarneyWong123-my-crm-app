import { prisma } from "@/lib/db"

export const dynamic = 'force-dynamic'
import { Button } from "@/components/Button"
import { Layout } from "@/components/Layout"
import { Card, CardContent } from "@/components/Card"
import styles from "./page.module.css"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Pencil } from "lucide-react"

async function getContact(id: string) {
    const contact = await prisma.contact.findUnique({
        where: { id },
        include: { company: true },
    })
    return contact
}

export default async function ContactDetailPage({ params }: { params: { id: string } }) {
    const contact = await getContact(params.id)

    if (!contact) {
        notFound()
    }

    return (
        <Layout>
            <div className={styles.container}>
                <div className="mb-6">
                    <Link href="/contacts" className="text-sm text-gray-500 hover:text-gray-900 flex items-center gap-1">
                        <ArrowLeft className="w-4 h-4" /> Back to Contacts
                    </Link>
                </div>

                <div className={styles.header}>
                    <div className={styles.profile}>
                        <div className={styles.avatar}>
                            {contact.firstName[0]}{contact.lastName[0]}
                        </div>
                        <div>
                            <h1 className={styles.name}>{contact.firstName} {contact.lastName}</h1>
                            <p className={styles.title}>{contact.jobTitle || "No Title"}</p>
                        </div>
                    </div>
                    <Button variant="secondary">
                        <Pencil className="w-4 h-4 mr-2" />
                        Edit
                    </Button>
                </div>

                <Card>
                    <CardContent className="pt-6">
                        <h2 className={styles.sectionTitle}>Contact Information</h2>
                        <div className={styles.grid}>
                            <div className={styles.field}>
                                <span className={styles.label}>Email</span>
                                <span className={styles.value}>{contact.email || "—"}</span>
                            </div>
                            <div className={styles.field}>
                                <span className={styles.label}>Phone</span>
                                <span className={styles.value}>{contact.phone || "—"}</span>
                            </div>
                            <div className={styles.field}>
                                <span className={styles.label}>Company</span>
                                <span className={styles.value}>
                                    {contact.company ? (
                                        <Link href={`/companies/${contact.company.id}`} className="text-blue-500 hover:underline">
                                            {contact.company.name}
                                        </Link>
                                    ) : (
                                        "—"
                                    )}
                                </span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </Layout>
    )
}
