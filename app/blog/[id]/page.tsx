export default async function BlogPost({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params

    const res = await fetch(
        "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd"
    )

    const data = await res.json()

    const coin = data.find((c: any) => c.id === id)

    return (
        <div>
            <h1>{coin?.name || "Coin not found"}</h1>
            <p>Price: ${coin?.current_price}</p>
        </div>
    )
}