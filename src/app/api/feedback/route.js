import feedbacks from "@/feedback";


export function GET(req) {
    const { searchParams } = new URL(req.url);
    const bookId = searchParams.get("bookId");

    const filtered = feedbacks.filter(fb => fb.bookId === bookId);
    return new Response(JSON.stringify(filtered), { status: 200 });
}

export async function POST(req) {
    const body = await req.json();
    const newFeedback = {
        id: feedbacks.length + 1,
        title: body.title,
        content: body.content,
        bookId: body.bookId,///thissssssssss oneeeeeeeee
    };
    feedbacks.push(newFeedback);

    const filtered = feedbacks.filter(fb => +fb.bookId == +body.bookId);
    return new Response(JSON.stringify(filtered), { status: 200 });
}
