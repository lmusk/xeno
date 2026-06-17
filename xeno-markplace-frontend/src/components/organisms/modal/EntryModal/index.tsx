import { useState } from "react";
import EntryForm from "@components/molecules/form/EntryForm";
import MyPageLogin from "@components/organisms/profile/MyPageLogin";
import Signup from "@components/organisms/profile/Signup";
import { setStopBackScroll } from "@redux/slices/commonSlice";
import { useAppDispatch } from "@hook/index";

export type Step = "ENTRY" | "LOGIN" | "SIGNUP"

export default function EntryStep({ initStep = "ENTRY", onClose }: { initStep?: Step, onClose?: () => void }) {

  const [step, stepForm] = useState<Step>(initStep);

  const isStepEntry = () => step === "ENTRY";
  const isStepLogin = () => step === "LOGIN";
  const isStepSignup = () => step === "SIGNUP";
  const dispatch = useAppDispatch();

  return <>
    {isStepEntry() && <EntryForm onClose={() => { dispatch(setStopBackScroll(false)); onClose?.() }} onSignup={() => stepForm("SIGNUP")}
      onOnLogin={() => stepForm("LOGIN")} />}
    {isStepLogin() && <MyPageLogin onClose={() => { dispatch(setStopBackScroll(false)); onClose?.() }} />}
    {isStepSignup() && <Signup onClose={() => { dispatch(setStopBackScroll(false)); onClose?.() }} />}
  </>;
}
