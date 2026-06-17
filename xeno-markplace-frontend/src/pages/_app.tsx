import type { AppProps } from 'next/app'
import { Provider } from 'react-redux'
import { persistor, store } from '@redux/store'
import { PersistGate } from "redux-persist/integration/react";
import '../styles/globals.scss';
import Loading from '@components/organisms/common/Loading';
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import NProgress from 'nprogress'
import { useAppSelector } from "@hook/index";
import { selectStopBAcckScroll } from "@redux/slices/commonSlice";
import 'nprogress/nprogress.css'
import Script from 'next/script';

function MyApp(props: AppProps) {
  return (
    <>
      <Provider store={store}>
        <App {...props} />
      </Provider>
    </>
  )
}


function App({ Component, pageProps }: AppProps) {
  const router = useRouter()
  const isStopBackScroll = useAppSelector(selectStopBAcckScroll);

  useEffect(() => {
    const handleStart = (url: string) => {
      NProgress.start()
    }

    const handleStop = () => {
      NProgress.done()
    }

    const handleError = (err: any, url: any, { shallow }: any) => {
      NProgress.done()
    }

    router.events.on('routeChangeStart', handleStart)
    router.events.on('routeChangeComplete', handleStop)
    router.events.on('routeChangeError', handleError)

    return () => {
      router.events.off('routeChangeStart', handleStart)
      router.events.off('routeChangeComplete', handleStop)
      router.events.off('routeChangeError', handleError)
    }
  }, [router])
  const onBeforeLift = () => {
    // take some action before the gate lifts
  }
  useEffect(() => {
    if (isStopBackScroll) {
      document.body.style.overflowY = "hidden";
    }
    else {
      document.body.style.overflowY = "auto";
    }
  }, [isStopBackScroll])

  return (
    <>
      <PersistGate
        persistor={persistor}
        onBeforeLift={onBeforeLift}
        loading={<Loading />}
      >
        <Component {...pageProps} />
      </PersistGate>
    </>
  );
}

export default MyApp;
