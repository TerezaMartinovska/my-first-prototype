import type { GetServerSideProps } from "next"
import { getSessionUser, type SessionUser } from "@/lib/permissions"

type Props = { user: SessionUser }

export default function ChallengesPage({ user }: Props) {
  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Sportovní výzvy</h1>
      {/* TODO: fetch and render challenge list */}
      <p className="text-muted-foreground">Přihlášen jako: {user.name} ({user.role})</p>
    </div>
  )
}

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const user = await getSessionUser(ctx)
  if (!user) {
    return { redirect: { destination: "/login", permanent: false } }
  }
  return { props: { user } }
}
