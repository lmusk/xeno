import MyPageLayout from "@components/templates/MyPageLayout"
import Dashboard from "@components/organisms/profile/Dashboard"

const Page = () => {
  return <MyPageLayout>
    <div className="container my-page lost-point">
      <Dashboard />
    </div>
  </MyPageLayout>
}

export default Page
