import type { GetServerSideProps } from "next"
import { signIn } from "next-auth/react"
import { getSessionUser } from "@/lib/permissions"

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-6 p-8 rounded-lg border border-border shadow-sm w-full max-w-sm">
        <h1 className="text-2xl font-bold text-foreground">Sportovní výzvy</h1>
        <p className="text-muted-foreground text-sm text-center">
          Přihlaste se přes firemní Slack a zapojte se do výzvy.
        </p>
        <button
          onClick={() => signIn("slack")}
          className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground rounded-md px-4 py-2 font-medium hover:opacity-90 transition-opacity"
        >
          Přihlásit se přes Slack
        </button>
      </div>
    </div>
  )
}

// Already logged in → skip the login page
export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const user = await getSessionUser(ctx)
  if (user) {
    return { redirect: { destination: "/challenges", permanent: false } }
  }
  return { props: {} }
}
