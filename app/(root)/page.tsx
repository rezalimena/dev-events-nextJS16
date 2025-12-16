import HelloComponent from '@/components/Hello'

const HomePage = () => {
  console.log('This is server component')

  return (
    <>
      <h1>Home Page</h1>
      <HelloComponent />
    </>
  )
}

export default HomePage
