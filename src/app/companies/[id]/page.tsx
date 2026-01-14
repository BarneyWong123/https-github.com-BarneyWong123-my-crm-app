import { prisma } from "@/lib/db"

export const dynamic = 'force-dynamic'
import { Button } from "@/components/Button"
import { Layout } from "@/components/Layout"
import { Card, CardContent } from "@/components/Card"
import styles from "./page.module.css"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Pencil, Building2, User } from "lucide-react"

async function getCompany(id: string) {
    const company = await prisma.company.findUnique({
        where: { id },
        include: { contacts: true },
    })
    return company
}

export default async function CompanyDetailPage({ params }: { params: { id: string } }) {
    const company = await getCompany(params.id)

    if (!company) {
        notFound()
    }

    return (
        <Layout>
            <div className={styles.container}>
                <div className="mb-6">
                    <Link href="/companies" className="text-sm text-gray-500 hover:text-gray-900 flex items-center gap-1">
                        <ArrowLeft className="w-4 h-4" /> Back to Companies
                    </Link>
                </div>

                <div className={styles.header}>
                    <div className={styles.profile}>
                        <div className={styles.iconWrapper}>
                            <Building2 className="w-10 h-10" />
                        </div>
                        <div>
                            <h1 className={styles.name}>{company.name}</h1>
                            <p className={styles.industry}>{company.industry || "No Industry"}</p>
                        </div>
                    </div>
                    <Button variant="secondary">
                        <Pencil className="w-4 h-4 mr-2" />
                        Edit
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-2 space-y-6">
                        <Card>
                            <CardContent className="pt-6">
                                <h2 className={styles.sectionTitle}>Company Information</h2>
                                <div className={styles.grid}>
                                    <div className={styles.field}>
                                        <span className={styles.label}>Website</span>
                                        <span className={styles.value}>
                                            {company.website ? (
                                                <a href={company.website} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                                                    {company.website}
                                                </a>
                                            ) : "—"}
                                        </span>
                                    </div>
                                    <div className={styles.field}>
                                        <span className={styles.label}>Phone</span>
                                        <span className={styles.value}>{company.phone || "—"}</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardContent className="pt-6">
                                <div className="flex justify-between items-center mb-4">
                                    <h2 className={styles.sectionTitle}>Contacts ({company.contacts.length})</h2>
                                    <Link href="/contacts/new">
                                        <Button size="sm" variant="ghost">Add Contact</Button>
                                    </Link>
                                </div>

                                {company.contacts.length === 0 ? (
                                    <p className="text-gray-500 text-sm">No contacts associated with this company.</p>
                                ) : (
                                    <div className={styles.relatedList}>
                                        {company.contacts.map((contact: any) => (
                                            <Link key={contact.id} href={`/contacts/${contact.id}`} className={styles.relatedItem}>
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">
                                                        {contact.firstName[0]}{contact.lastName[0]}
                                                    </div>
                                                    <div>
                                                        <div className="font-medium">{contact.firstName} {contact.lastName}</div>
                                                        <div className="text-xs text-gray-500">{contact.jobTitle}</div>
                                                    </div>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>

                    <div className="space-y-6">
                        {/* Placeholder for future sidebar widgets like Activity or Opportunities */}
                        <Card>
                            <CardContent className="pt-6">
                                <h2 className={styles.sectionTitle}>Quick Actions</h2>
                                <div className="flex flex-col gap-2">
                                    <Button variant="secondary" className="w-full justify-start">Log Call</Button>
                                    <Button variant="secondary" className="w-full justify-start">New Opportunity</Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </Layout>
    )
}
