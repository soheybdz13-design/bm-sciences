import { Link, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import NotFound from './NotFound'
import usePageMeta from '../utils/usePageMeta'
import { guides } from '../data/guides'

function GuideDetails() {
  const { slug } = useParams()
  const guide = guides.find(item => item.slug === slug)

  usePageMeta({
    title: guide
      ? `${guide.title} | CEM Sciences`
      : 'الصفحة غير موجودة | CEM Sciences',
    description: guide ? guide.description : 'الصفحة المطلوبة غير موجودة.',
    canonical: `https://cem-sciences.com/guides/${slug}`,
    noindex: !guide,
  })

  if (!guide) return <NotFound />

  return (
    <>
      <Navbar />

      <main className="page" dir="rtl">
        <article
          style={{
            maxWidth: '850px',
            margin: '0 auto',
            lineHeight: 2,
            textAlign: 'right',
          }}
        >
          <h1 style={{ marginBottom: '8px' }}>{guide.title}</h1>
          <p style={{ color: '#666', marginBottom: '24px' }}>
            آخر تحديث: {guide.updated}
          </p>

          {guide.sections.map(section => (
            <section key={section.heading} style={{ marginBottom: '22px' }}>
              <h2 style={{ marginBottom: '8px' }}>{section.heading}</h2>

              {section.paragraphs.map(text => (
                <p key={text} style={{ marginBottom: '10px' }}>
                  {text}
                </p>
              ))}

              {section.list && (
                <ul style={{ paddingRight: '22px' }}>
                  {section.list.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {guide.related && (
            <section>
              <h2 style={{ marginBottom: '8px' }}>موارد ذات صلة</h2>
              <ul style={{ paddingRight: '22px' }}>
                {guide.related.map(link => (
                  <li key={link.to}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>
      </main>

      <Footer />
    </>
  )
}

export default GuideDetails