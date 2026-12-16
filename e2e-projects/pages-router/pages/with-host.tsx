import assert from "node:assert"

import { PrismicPreview } from "@prismicio/next/pages"
import type {
	GetServerSidePropsContext,
	GetServerSidePropsResult,
	InferGetServerSidePropsType,
} from "next"
import type { JSX } from "react"

export default function Page({
	repositoryName,
}: InferGetServerSidePropsType<typeof getServerSideProps>): JSX.Element {
	return <PrismicPreview repositoryName={repositoryName} host="wroom.io" />
}

export function getServerSideProps({
	req,
}: GetServerSidePropsContext): GetServerSidePropsResult<{ repositoryName: string }> {
	const repositoryName = req.cookies["repository-name"]
	assert(repositoryName, "A repository-name cookie is required.")

	return { props: { repositoryName } }
}
