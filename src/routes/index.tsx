import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Default from '@/routes/layouts/Default'
import { dynamic, type DynamicOptions } from '@/utils'
// 지연 로딩 테스트
// import SignIn from '@/routes/pages/SignIn'
// import About from '@/routes/pages/About'
// import Home from '@/routes/pages/Home'
// import Movies from '@/routes/pages/Movies'
// import MovieDetails from '@/routes/pages/MovieDetails'
// import NotFound from '@/routes/pages/NotFound'
import { requiresAuth, guestOnly } from '@/routes/loaders'
import Loader from '@/components/Loader'
const options: DynamicOptions = {
  error: ({ error }) => {
    let message = ''
    if (error instanceof Error) message = error.message

    return <h1> 에러 발생 : {message}</h1>
  },
  loading: <Loader></Loader>
}
const Home = dynamic(() => import('@/routes/pages/Home'), options)
const About = dynamic(() => import('@/routes/pages/About'), options)
const SignIn = dynamic(() => import('@/routes/pages/SignIn'), options)
const Movies = dynamic(() => import('@/routes/pages/Movies'), options)
const MovieDetails = dynamic(
  () => import('@/routes/pages/MovieDetails'),
  options
)
const NotFound = dynamic(() => import('@/routes/pages/NotFound'), options)
const Todos = dynamic(() => import('@/routes/pages/Todos'), options)

const router = createBrowserRouter([
  {
    element: <Default />,
    children: [
      {
        path: '/',
        element: <Home></Home>
        //fallback은 에러메세지를 찍을 방법이 없다
        // <ErrorBoundary
        //   fallbackRender={({ error }) => {
        //     let message = ''
        //     if (error instanceof Error) message = error.message

        //     return <h1> 에러 발생 : {message}</h1>
        //   }}>
        //   <Suspense fallback={<Loader />}>
        //     <Home />
        //   </Suspense>
        // </ErrorBoundary>
      },
      {
        path: '/about',
        element: <About />
      },
      {
        path: '/signin',
        element: <SignIn />,
        loader: guestOnly
      },
      {
        path: '/movies',
        element: <Movies />,
        //loader는 비동기함수임, 여기 들어오기전에 실행됨
        loader: requiresAuth,
        children: [
          //중첩라우팅
          {
            path: '/movies/:movieId',
            element: <MovieDetails />
          }
        ]
      },
      {
        path: '/todos',
        element: <Todos />
      },
      {
        // 순서대로 확인하기 때문에, 가장 마지막에 notfound를 넣어준다.
        path: '*',
        element: <NotFound />
      }
    ]
  }
])

export default function Router() {
  return <RouterProvider router={router} />
}
