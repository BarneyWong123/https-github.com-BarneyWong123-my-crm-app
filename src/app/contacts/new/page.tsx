import { Button } from "@/components/Button"
import { Input } from "@/components/Input"
import { Layout } from "@/components/Layout"
import { Card, CardContent } from "@/components/Card"
import styles from "./page.module.css"
import { createContact } from "@/app/actions"
import Link from "next/link"

export default function NewContactPage() {
    return (
        <Layout>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h1 className={styles.title}>Create Contact</h1>
                    <p className={styles.description}>Add a new contact to your CRM.</p>
                </div>

                <Card>
                    <CardContent className="pt-6">
                        <form action={createContact} className={styles.form}>
                            <div className={styles.row}>
                                <Input name="firstName" label="First Name" placeholder="John" required />
                                <Input name="lastName" label="Last Name" placeholder="Doe" required />
                            </div>

                            <Input name="title" label="Job Title" placeholder="Sales Manager" />

                            <div className={styles.row}>
                                <Input name="email" type="email" label="Email" placeholder="john@example.com" />
                                <Input name="phone" type="tel" label="Phone" placeholder="+1 (555) 000-0000" />
                            </div>

                            <div className={styles.actions}>
                                <Link href="/contacts">
                                    <Button type="button" variant="ghost">Cancel</Button>
                                </Link>
                                <Button type="submit">Create Contact</Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </Layout>
    )
}
