import React, { useState } from 'react'

export default function PlayerForm({ onSubmit, submitLabel, variant = 'primary' }) {
    const [login, setLogin] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!login.trim()) {
            alert('Login is required')
            return
        }
        onSubmit({ login: login.trim() })
        setLogin('')
    }

    return (
        <form onSubmit={handleSubmit} className="flex gap-3">
            <input
                type="text"
                placeholder="Enter your username"
                value={login}
                onChange={(e) => setLogin(e.target.value)}
                className="input-field flex-1"
            />
            <button
                type="submit"
                className={variant === 'secondary' ? 'btn-secondary whitespace-nowrap' : 'btn-primary whitespace-nowrap'}
            >
                {submitLabel}
            </button>
        </form>
    )
}