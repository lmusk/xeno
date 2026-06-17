import Script from "next/script";
import {useAppDispatch} from "@hook/index";
import {initFincode} from "@redux/slices/fincodeSlice";

const Fincode = () => {
  const dispatch = useAppDispatch()

  return (
    <Script
      src={process.env.NEXT_PUBLIC_LIBRARY}
      onLoad={() => {
        // @ts-ignore
        dispatch(initFincode(window.Fincode(process.env.NEXT_PUBLIC_KEY_FINCODE_P)));
      }}
    />
  )
}

export default Fincode
