import { article } from "@/lib/models";
import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
    const data = await request.json();
    const validated = article.safeParse(data);
    
    console.log(validated)

    // FormData in Object umwandeln
    //const dataObject = Object.fromEntries(data)
    // Object validieren

    if (validated.success) {
        return new Response(data, { status: 200 });
    } else {
        return new Response(JSON.stringify({ errors: validated.error.issues }), { status: 406 });
    }
}