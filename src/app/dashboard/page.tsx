import { prisma } from "@/lib/db"

export const dynamic = 'force-dynamic'
import { Layout } from "@/components/Layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/Card"
import styles from "./page.module.css"
import { Users, Building2, Target, TrendingUp } from "lucide-react"

async function getMetrics() {
    try {
        const [contactCount, companyCount] = await Promise.all([
            prisma.contact.count(),
            prisma.company.count(),
        ])
        return { contactCount, companyCount }
    } catch (error) {
        console.warn("Database connection failed, using mock data")
        return { contactCount: 12, companyCount: 5 }
    }
}

export default async function DashboardPage() {
    const { contactCount, companyCount } = await getMetrics()

    // Mock data for the chart
    const chartData = [
        { label: "Mon", value: 40 },
        { label: "Tue", value: 65 },
        { label: "Wed", value: 35 },
        { label: "Thu", value: 80 },
        { label: "Fri", value: 55 },
    ]

    return (
        <Layout>
            <div className={styles.header}>
                <h1 className={styles.title}>Dashboard</h1>
            </div>

            <div className={styles.grid}>
                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between mb-4">
                            <span className={styles.metricLabel}>Total Contacts</span>
                            <Users className="w-4 h-4 text-muted-foreground" />
                        </div>
                        <div className={styles.metricValue}>{contactCount}</div>
                        <div className="text-xs text-green-500 flex items-center gap-1">
                            <TrendingUp className="w-3 h-3" /> +12% from last month
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between mb-4">
                            <span className={styles.metricLabel}>Total Companies</span>
                            <Building2 className="w-4 h-4 text-muted-foreground" />
                        </div>
                        <div className={styles.metricValue}>{companyCount}</div>
                        <div className="text-xs text-green-500 flex items-center gap-1">
                            <TrendingUp className="w-3 h-3" /> +5% from last month
                        </div>
                    </CardContent>
                </Card>


            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>Weekly Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className={styles.chartContainer}>
                            {chartData.map((item) => (
                                <div key={item.label} className={styles.barGroup}>
                                    <div
                                        className={styles.bar}
                                        style={{ height: `${item.value}%` }}
                                    />
                                    <span className={styles.barLabel}>{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex items-center gap-4 border-b border-gray-800 pb-4 last:border-0 last:pb-0">
                                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                                    <div>
                                        <p className="text-sm font-medium">New lead acquired</p>
                                        <p className="text-xs text-gray-500">2 hours ago</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </Layout>
    )
}
