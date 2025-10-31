import feedbacks from "@/feedback";

// delete
export async function DELETE(req, { params }) {
    const { feedId } = params;
    const index = feedbacks.findIndex(fb => fb.id.toString() === feedId);

    if (index === -1) {
        return new Response(JSON.stringify({ message: "Feedback not found" }), { status: 404 });
    }

    feedbacks.splice(index, 1);
    return new Response(JSON.stringify({ message: "Deleted successfully" }), { status: 200 });
}

// edit
export async function PATCH(req, { params }) {
    const { feedId } = await params;
    const { title, content } = await req.json();

    const feedback = feedbacks.find(fb => fb.id.toString() === feedId.toString());

    if (!feedback) {
        return new Response(JSON.stringify({ message: "Feedback not found" }), { status: 404 });
    }

    if (title) feedback.title = title;
    if (content) feedback.content = content;

    return new Response(JSON.stringify(feedback), { status: 200 });
}
