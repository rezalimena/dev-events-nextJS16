import DetailUser from '@/components/DetailUser'
async function UserDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  return (
    <div>
      <h1>Server : Ini adalah detail page user {id}</h1>
      <DetailUser />
    </div>
  )
}

export default UserDetailPage
