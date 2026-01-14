import { Button } from "@/components/Button"
import { Input } from "@/components/Input"
import { Layout } from "@/components/Layout"
import { Card, CardContent } from "@/components/Card"
import styles from "./page.module.css"
import { createCompany } from "@/app/actions"
import Link from "next/link"

export default function NewCompanyPage() {
    return (
        <Layout>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h1 className={styles.title}>Create Company</h1>
                    <p className={styles.description}>Add a new company or organization.</p>
                </div>

                <Card>
                    <CardContent className="pt-6">
                        <form action={createCompany} className={styles.form}>
                            <Input name="name" label="Company Name" placeholder="Acme Corp" required />

                            <div className={styles.row}>
                                <Input name="industry" label="Industry" placeholder="Technology" />
                                <Input name="website" label="Website" placeholder="https://example.com" />
                            </div>

                            <Input name="phone" type="tel" label="Phone" placeholder="+1 (555) 000-0000" />

                            <div className={styles.actions}>
                                <Link href="/companies">
                                    <Button type="button" variant="ghost">Cancel</Button>
                                </Link>
                                <Button type="submit">Create Company</Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </Layout>
    )
}
