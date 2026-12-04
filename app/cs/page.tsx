import { Portfolio } from "@/components/Portfolio"
import { pageMetadata } from "@/lib/portfolio"

export const metadata = pageMetadata("cs")

export default function Page() {
  return <Portfolio lang="cs" />
}
