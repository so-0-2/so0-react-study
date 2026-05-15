import Loader from '@/components/Loader'
// import styles from './Button.module.css'
interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
  loading?: boolean
}
export default function Button({
  children,
  loading = false,
  ...restProps
}: Props) {
  return (
    <button
      className="relative h-[36px] min-w-[100px] cursor-pointer rounded bg-blue-500 text-white duration-200 hover:bg-blue-400"
      // className={styles.button}
      {...restProps}>
      {loading ? <Loader color="white"></Loader> : children}
    </button>
  )
}
