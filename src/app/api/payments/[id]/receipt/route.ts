import { isAdmin } from "~/server/access";
import { auth } from "~/server/auth";
import { db } from "~/server/db";

/** Shows a payment receipt to an admin or to the student who sent it. */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return new Response("Unauthorized", { status: 401 });

  const row = await db.paymentRequest.findUnique({
    where: { id },
    select: { userId: true, receipt: true, receiptMime: true },
  });
  if (!row || (row.userId !== userId && !(await isAdmin(userId)))) return new Response("Not found", { status: 404 });

  return new Response(Buffer.from(row.receipt), {
    headers: {
      "Content-Type": row.receiptMime,
      "Content-Disposition": `inline; filename="recu-${id}.${row.receiptMime.split("/")[1]}"`,
      "Cache-Control": "private, max-age=3600",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; sandbox",
    },
  });
}
