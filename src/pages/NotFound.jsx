import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import usePageMeta from '../utils/usePageMeta'

function NotFound() {
  usePageMeta({
    title: 'الصفحة غير موجودة | CEM Sciences',
    description: 'الصفحة المطلوبة غير موجودة.',
    canonical: '',
    noindex: true,
  })

  return (
    <>
      <Navbar />

      <main className="page">
        <h1 className="level-title">الصفحة غير موجودة</h1>

        <div
          style={{
            textAlign: 'center',
            maxWidth: '700px',
            margin: '0 auto',
            lineHeight: 1.9,
          }}
        >
          <p>
            الرابط الذي فتحته غير صحيح أو أن الصفحة نُقلت. يمكنك
            العودة إلى الرئيسية واختيار المستوى الدراسي.
          </p>

          <Link to="/" className="lesson-btn">
            العودة للرئيسية
          </Link>
        </div>
      </main>

      <Footer />
    </>
  )
}

export default NotFound