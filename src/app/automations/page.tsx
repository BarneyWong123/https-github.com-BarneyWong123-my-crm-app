import { Layout } from "@/components/Layout"
import { Card, CardContent } from "@/components/Card"
import styles from "./page.module.css"
import { Mail, Zap, Bell, CheckCircle } from "lucide-react"

const automations = [
    {
        id: 1,
        name: "New Lead Welcome Email",
        description: "Automatically send a welcome email when a new lead is created.",
        icon: Mail,
        status: "active",
    },
    {
        id: 2,
        name: "High Value Opportunity Alert",
        description: "Notify manager when an opportunity exceeds $10,000.",
        icon: Bell,
        status: "active",
    },
    {
        id: 3,
        name: "Stagnant Lead Reminder",
        description: "Remind sales rep if a lead hasn't been contacted in 7 days.",
        icon: Zap,
        status: "inactive",
    },
    {
        id: 4,
        name: "Deal Closed Celebration",
        description: "Post a message to Slack when a deal is closed won.",
        icon: CheckCircle,
        status: "active",
    },
]

export default function AutomationsPage() {
    return (
        <Layout>
            <div className={styles.header}>
                <h1 className={styles.title}>Automations</h1>
            </div>

            <div className={styles.grid}>
                {automations.map((automation) => {
                    const Icon = automation.icon
                    return (
                        <Card key={automation.id} className={styles.automationCard}>
                            <CardContent className="pt-6">
                                <div className={styles.cardHeader}>
                                    <div className={styles.iconWrapper}>
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <span className={`${styles.status} ${automation.status === 'active' ? styles.active : styles.inactive}`}>
                                        {automation.status === 'active' ? 'Active' : 'Inactive'}
                                    </span>
                                </div>
                                <h3 className={styles.name}>{automation.name}</h3>
                                <p className={styles.description}>{automation.description}</p>
                            </CardContent>
                        </Card>
                    )
                })}
            </div>
        </Layout>
    )
}
