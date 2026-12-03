import { Link, Outlet, createRootRoute } from '@tanstack/react-router'

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  return (
    <>
    <h1 className='text-white'>Hello world</h1>
      <div className="p-2 flex gap-2 text-lg">
        <Link
          to="/"
          activeProps={{
            className: 'font-bold',
          }}
          activeOptions={{ exact: true }}
	  className='text-white'
        >
          Home
        </Link>{' '}
      </div>
      <hr />
      <Outlet />
    </>
  )
}
