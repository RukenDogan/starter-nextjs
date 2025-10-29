import { db } from '@/db/connection';
import { users } from '@/db/schemas/users';

export async function GET() {
    const allUsers = await db.select().from(users)
    return new Response(JSON.stringify(allUsers), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    });

}