import { prisma } from "@/lib/db"

export const dynamic = 'force-dynamic'
import { Layout } from "@/components/Layout"
import { Card, CardContent } from "@/components/Card"
import styles from "./page.module.css"
import { DollarSign, TrendingUp } from "lucide-react"

async function getDeals() {
    const deals = await prisma.deal.findMany({
        orderBy: { closeDate: "asc" },
        include: { company: true },
    })
    return deals
}

export default async function DealsPage() {
    const deals = await getDeals()

    const totalPipeline = deals.reduce((sum, deal) => sum + deal.amount, 0)
    const weightedPipeline = deals.reduce((sum, deal) => sum + (deal.amount * deal.probability / 100), 0)

    return (
        <Layout>
            <div className={styles.header}>
                <h1 className={styles.title}>Deals Pipeline</h1>
            </div>

            <div className={styles.summaryGrid}>
                <Card>
                    <CardContent className="pt-6">
                        <div className={styles.summaryLabel}>Total Pipeline</div>
                        <div className={styles.summaryValue}>
                            ${totalPipeline.toLocaleString()}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="pt-6">
                        <div className={styles.summaryLabel}>Weighted Forecast</div>
                        <div className={styles.summaryValue}>
                            ${weightedPipeline.toLocaleString()}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="pt-6">
                        <div className={styles.summaryLabel}>Win Rate</div>
                        <div className={styles.summaryValue}>
                            42% <span className="text-sm font-normal text-muted-foreground">(Avg)</span>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardContent className="pt-6">
                    <div className={styles.tableContainer}>
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th className={styles.th}>Deal Name</th>
                                    <th className={styles.th}>Company</th>
                                    <th className={styles.th}>Stage</th>
                                    <th className={styles.th}>Amount</th>
                                    <th className={styles.th}>Probability</th>
                                    <th className={styles.th}>Close Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {deals.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="text-center py-8 text-gray-500">
                                            No deals found.
                                        </td>
                                    </tr>
                                ) : (
                                    deals.map((deal) => (
                                        <tr key={deal.id}>
                                            <td className={styles.td}>{deal.name}</td>
                                            <td className={styles.td}>{deal.company?.name || "—"}</td>
                                            <td className={styles.td}>
                                                <span className={styles.stageBadge}>{deal.stage}</span>
                                            </td>
                                            <td className={styles.td}>${deal.amount.toLocaleString()}</td>
                                            <td className={styles.td}>{deal.probability}%</td>
                                            <td className={styles.td}>{deal.closeDate ? new Date(deal.closeDate).toLocaleDateString() : "—"}</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </Layout>
    )
}
