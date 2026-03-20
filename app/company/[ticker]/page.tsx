

export default async function CompanyPage({ params }: { params: Promise<{ ticker: string }> }) {

    const { ticker } = await params
    return (
        <main className="p-8 space-y-6">
            <h1 className="text-3xl font-bold">Company: {ticker}</h1>

            <div className="border rounded-xl p-4">
                <p>Thesis:</p>
                <p>
                    Placeholder thesis cho {ticker}. Sau này bạn sẽ ghi luận điểm
                    đầu tư thật vào đây.
                </p>
            </div>

            <div className="border rounded-xl p-4">
                <p>Investment score: 7 / 10</p>
            </div>

            <div className="border rounded-xl p-4">
                <p>Risk notes:</p>
                <p>TODO: thêm phân tích rủi ro.</p>
            </div>
        </main>
    )
}