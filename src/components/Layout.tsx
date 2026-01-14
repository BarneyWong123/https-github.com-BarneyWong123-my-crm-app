import * as React from "react"
import styles from "./Layout.module.css"
import { Sidebar } from "./Sidebar"

export function Layout({ children }: { children: React.ReactNode }) {
    return (
        <div className={styles.container}>
            <Sidebar />
            <main className={styles.main}>
                <div className={styles.content}>
                    {children}
                </div>
            </main>
        </div>
    )
}
