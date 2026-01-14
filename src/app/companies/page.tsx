import { prisma } from "@/lib/db"

export const dynamic = 'force-dynamic'
import { Button } from "@/components/Button"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/Card"
import { Layout } from "@/components/Layout"
import styles from "./page.module.css"
import Link from "next/link"
import { Plus, Building2, Globe, Phone } from "lucide-react"

async function getCompanies() {
    const companies = await prisma.company.findMany({
        orderBy: { createdAt: "desc" },
        include: { _count: { select: { contacts: true, deals: true } } },
    })
    return companies
}

export default async function CompaniesPage() {
    const companies = await getCompanies()

    return (
        <Layout>
            <div className={styles.header}>
                <h1 className={styles.title}>Companies</h1>
                <Link href="/companies/new">
                    <Button>
                        <Plus className="w-4 h-4 mr-2" />
                        New Company
                    </Button>
                </Link>
            </div>

            {companies.length === 0 ? (
                <div className={styles.emptyState}>
                    <p>No companies found. Create your first company to get started.</p>
                </div>
            ) : (
                <div className={styles.grid}>
                    {companies.map((company) => (
                        <Link key={company.id} href={`/companies/${company.id}`} style={{ textDecoration: 'none' }}>
                            <Card className={styles.accountCard}>
                                <CardHeader>
                                    <div className={styles.cardHeaderContent}>
                                        <div className={styles.iconWrapper}>
                                            <Building2 className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <CardTitle>{company.name}</CardTitle>
                                            <CardDescription>{company.industry || "No Industry"}</CardDescription>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className={styles.accountInfo}>
                                        {company.website && (
                                            <div className={styles.infoRow}>
                                                <Globe className="w-4 h-4" />
                                                {company.website}
                                            </div>
                                        )}
                                        {company.phone && (
                                            <div className={styles.infoRow}>
                                                <Phone className="w-4 h-4" />
                                                {company.phone}
                                            </div>
                                        )}
                                        <div className="mt-2 text-xs text-gray-500">
                                            {company._count.contacts} Contacts • {company._count.deals} Deals
                                        </div>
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
