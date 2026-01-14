"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import styles from "./Sidebar.module.css"
import { clsx } from "clsx"
import { LayoutDashboard, Users, Building2, Target, BarChart3 } from "lucide-react"

const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Contacts", href: "/contacts", icon: Users },
    { name: "Companies", href: "/companies", icon: Building2 },

    { name: "Deals", href: "/deals", icon: BarChart3 },
]

export function Sidebar() {
    const pathname = usePathname()

    return (
        <aside className={styles.sidebar}>
            <div className={styles.header}>
                <Link href="/" className={styles.logo}>
                    CRM Pro
                </Link>
            </div>
            <nav className={styles.nav}>
                {navItems.map((item) => {
                    const Icon = item.icon
                    const isActive = pathname.startsWith(item.href)
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={clsx(styles.link, isActive && styles.active)}
                        >
                            <Icon className={styles.icon} />
                            {item.name}
                        </Link>
                    )
                })}
            </nav>
        </aside>
    )
}
