import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import styles from './Quote.module.css'
import { fetchRandomQuote } from '../fuatures/quote/quoteSlice'

function Quote() {
  const dispatch = useDispatch()
  const { quote, author, status, error } = useSelector((state) => state.quote)

  useEffect(() => {
    dispatch(fetchRandomQuote())
  }, [dispatch])

  const handleNewQuote = () => {
    dispatch(fetchRandomQuote())
  }

  return (
    <div className={styles.card}>
      <div className={styles.content}>
        {status === 'loading' && <p>Загрузка...</p>}
        {status === 'faled' && <p>Ошибка:{error}</p>}
        {status !== 'loading' && status !== 'failed' && quote && (
          <>
            <p>&ldquo;{quote}&rdquo;</p>
            <p> - {author}</p>
          </>
        )}
      </div>
      <button
        className={styles.btn}
        onClick={handleNewQuote}
        disabled={status === 'loading'}
        type="button"
      >
        Далее
      </button>
    </div>
  )
}

export default Quote
