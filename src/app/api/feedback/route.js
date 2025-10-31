import feedbacks from "@/feedback";


export function GET(req) { // gett all and get by id 
    const { searchParams } = new URL(req.url);
    const bookId = searchParams.get("bookId");

    if (bookId) {
        const filtered = feedbacks.filter(fb => fb.bookId.toString() === bookId.toString());
        return new Response(JSON.stringify(filtered), { status: 200 });
    }

    return new Response(JSON.stringify(feedbacks), { status: 200 });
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
