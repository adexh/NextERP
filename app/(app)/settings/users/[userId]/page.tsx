export default async function Page({ params }: { params: Promise<{ userId: string }> }) {
  return <div className="">My Post: {(await params).userId}</div>
}
