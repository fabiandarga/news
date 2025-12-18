export async function GET() {
  return Response.json({ message: 'Hallo Welt' });
}

export async function POST(request: Request) {
 const res = await request.json()
 return Response.json({ res })
}