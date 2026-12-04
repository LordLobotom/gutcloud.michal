import { CurriculumVitae } from "@/components/CurriculumVitae"
import { pageMetadata } from "@/lib/portfolio"

export const metadata = pageMetadata("cs", true)

export default function Page() {
  return <CurriculumVitae lang="cs" />
}
