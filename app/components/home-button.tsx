"use client"


import { useRouter } from "next/navigation"

export default function HomeButton() {
    const router = useRouter()

    return (
        <button
            onClick={() => router.push("/")}
            className="rounded-xl bg-black px-4 py-2 text-white transition hover:bg-gray-800"
        >
            Go home
        </button>
    )
}