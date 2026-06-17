import {useRouter} from "next/navigation"

const Home = () => {
  const router = useRouter()
  router.push('profile/dashboard')
}

export default Home
