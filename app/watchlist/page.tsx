import Link from "next/link"



const companies = [
    {
        ticker: "FPT",
        name: "FPT Corporation",
        thesis: "Doanh nghiệp chất lượng cao, tăng trưởng ổn định",
        score: 8,
        status: "Đang quan sát",
    },
    {
        ticker: "MWG",
        name: "Mobile World",
        thesis: "Kỳ vọng hồi phục sau giai đoạn khó khăn",
        score: 6,
        status: "Cần theo dõi thêm",
    },
    {
        ticker: "ACB",
        name: "Asia Commercial Bank",
        thesis: "Ngân hàng tốt, quản trị tương đối thận trọng",
        score: 7,
        status: "Gần vùng quan tâm",
    },
]


export default function WatchlistPage() {

    return (<>
        <main className="p-8 space-y-6">
            <div>
                <h1 className="text-3xl font-bold">Dark Node Watchlist</h1>
                <p className="text-gray-600">
                    Nơi theo dõi thesis đầu tư trước khi xuống tiền.
                </p>
            </div>

            <div className="grid gap-4">
                {companies.map((company) => (
                    <Link
                        key={company.ticker}
                        href={`/company/${company.ticker}`}
                        className="block rounded-2xl border p-4 shadow-sm hover:shadow-md transition"
                    >
                        <h2 className="text-xl font-semibold">
                            {company.ticker} - {company.name}
                        </h2>
                        <p className="mt-2">Thesis: {company.thesis}</p>
                        <p>Điểm: {company.score}/10</p>
                        <p>Trạng thái: {company.status}</p>
                    </Link>
                ))}
            </div>
        </main>
    </>)
}