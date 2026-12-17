import { PrismicPreview } from "@prismicio/next"
import type { JSX } from "react"

import { createClient } from "@/prismicio"

export default async function Page(): Promise<JSX.Element> {
	const client = await createClient({ host: "wroom.io" })

	return <PrismicPreview repositoryName={client.repositoryName} host={client.host} />
}
