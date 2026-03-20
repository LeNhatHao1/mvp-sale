
export async function GET() {
    return Response.json({
        massage: "Hello Dit Con Me may",
        time: new Date().toISOString(),
    })
}