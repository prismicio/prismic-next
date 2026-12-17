import assert from "node:assert"

import { PrismicPreview } from "@prismicio/next/pages"
import type {
	GetServerSidePropsContext,
	GetServerSidePropsResult,
	InferGetServerSidePropsType,
} from "next"
import type { JSX } from "react"

import { createClient } from "@/prismicio"

export default function Page({
	repositoryName,
	host,
}: InferGetServerSidePropsType<typeof getServerSideProps>): JSX.Element {
	return <PrismicPreview repositoryName={repositoryName} host={host} />
}

export function getServerSideProps({
	req,
}: GetServerSidePropsContext): GetServerSidePropsResult<{ repositoryName: string; host: string }> {
	const repositoryName = req.cookies["repository-name"]
	assert(repositoryName, "A repository-name cookie is required.")
	const client = createClient(repositoryName, { host: "wroom.io" })

	return { props: { repositoryName: client.repositoryName, host: client.host } }
}
