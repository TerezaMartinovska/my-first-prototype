import type { GetServerSideProps } from "next"
import { getSessionUser } from "@/lib/permissions"

// Root redirects — no content rendered here
export default function RootPage() {
  return null
}

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const user = await getSessionUser(ctx)
  if (!user) {
    return { redirect: { destination: "/login", permanent: false } }
  }
  return { redirect: { destination: "/challenges", permanent: false } }
}
