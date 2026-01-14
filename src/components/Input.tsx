import * as React from "react"
import styles from "./Input.module.css"
import { clsx } from "clsx"

export interface InputProps
    extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string
    error?: string
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, label, error, ...props }, ref) => {
        return (
            <div className={styles.container}>
                {label && <label className={styles.label} htmlFor={props.id}>{label}</label>}
                <input
                    className={clsx(styles.input, error && styles.error, className)}
                    ref={ref}
                    {...props}
                />
                {error && <span className={styles.errorMessage}>{error}</span>}
            </div>
        )
    }
)
Input.displayName = "Input"

export { Input }
