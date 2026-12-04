import { CurriculumVitae } from "@/components/CurriculumVitae"
import { pageMetadata } from "@/lib/portfolio"

export const metadata = pageMetadata("en", true)

export default function Page() {
  return <CurriculumVitae lang="en" />
}
