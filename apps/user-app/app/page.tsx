// import { PrismaClient } from "@repo/db/client";

// export default function Home() {
//   return (
//     <div className="text-xl">
//       Hi there
//     </div>
//   );
// }

import { getServerSession } from "next-auth";
import { redirect } from 'next/navigation'
import { authOptions } from "./lib/auth";

export default async function Page() {
  const session = await getServerSession(authOptions);
  if (session?.user) {
    redirect('/dashboard')
  } else {
    redirect('/api/auth/signin')
  }
}
