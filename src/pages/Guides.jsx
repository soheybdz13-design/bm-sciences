import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import usePageMeta from '../utils/usePageMeta'
import { guides } from '../data/guides'

function Guides() {
  usePageMeta({
    title: 'أدلة ومقالات علوم الطبيعة والحياة | CEM Sciences',
    description:
      'أدلة ومقالات تعليمية لتلاميذ التعليم المتوسط في مادة علوم الطبيعة والحياة: طرق المراجعة وخطط التحضير للامتحانات.',
    canonical: 'https://cem-sciences.com/guides',
    noindex: false,
  })

  return (
    <>
      <Navbar />

      <main className="page" dir="rtl">
        <h1 className="level-title">أدلة ومقالات</h1>

        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          {guides.map(guide => (
            <article
              key={guide.slug}
              style={{
                padding: '20px 24px',
                marginBottom: '18px',
                background: 'rgba(0, 0, 0, 0.03)',
                borderRadius: '14px',
                lineHeight: 1.9,
              }}
            >
              <h2 style={{ marginBottom: '8px' }}>
                <Link to={`/guides/${guide.slug}`}>{guide.title}</Link>
              </h2>
              <p>{guide.description}</p>
            </article>
          ))}
        </div>
      </main>

      <Footer />
    </>
  )
}

export default Guides