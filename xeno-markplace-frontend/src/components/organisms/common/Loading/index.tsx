import { ScaleLoader } from 'react-spinners'
import styles from './styles.module.scss'

const Loading = () => {
  return (
    <>
      <div className={styles.loading}>
        <ScaleLoader color="#3f5bc5" height={60} width={8} />
      </div>
    </>
  )
}
export default Loading
