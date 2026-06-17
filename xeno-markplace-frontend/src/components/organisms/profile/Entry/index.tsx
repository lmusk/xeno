import {useRouter} from "next/router";
import EntryForm from "@components/molecules/form/EntryForm";

const Entry =
  () => {
    const router = useRouter();

    return <div className="container-center-horizontal">
      <EntryForm onSignup={() => router.push("signup")}
                   onOnLogin={() => router.push("login")}
                   />
    </div>
  }
export default Entry;
