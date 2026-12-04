import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import usePageMeta from '../utils/usePageMeta'
import { levelNames, sectionNames } from '../data/levelContent'

function AllLessons() {
  usePageMeta({
    title: 'فهرس الموارد التعليمية | CEM Sciences',
    description:
      'فهرس موارد مادة علوم الطبيعة والحياة للتعليم المتوسط حسب المستوى والقسم: مذكرات، فروض، اختبارات، ملخصات وتمارين.',
    canonical: 'https://cem-sciences.com/all-lessons',
    noindex: true,
  })

  return (
    <>
      <Navbar />

      <main className="page" dir="rtl">
        <h1 className="level-title">فهرس الموارد التعليمية</h1>

        <p
          style={{
            maxWidth: '800px',
            margin: '0 auto 30px',
            lineHeight: 2,
            textAlign: 'center',
          }}
        >
          اختر المستوى الدراسي ثم نوع المورد الذي تحتاجه. تضم كل
          سنة من التعليم المتوسط مذكرات وملخصات وتمارين وفروضًا
          واختبارات ومواضيع شهادة التعليم المتوسط، مرتبة حسب القسم
          والفصل الدراسي.
        </p>

        {Object.entries(levelNames).map(([level, levelName]) => (
          <section
            key={level}
            style={{ maxWidth: '900px', margin: '0 auto 30px' }}
          >
            <h2 style={{ marginBottom: '12px' }}>
              <Link to={`/${level}`}>{levelName}</Link>
            </h2>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '10px',
              }}
            >
              {Object.entries(sectionNames).map(
                ([section, sectionName]) => (
                  <Link
                    key={section}
                    to={`/${level}/${section}`}
                    className="lesson-btn"
                  >
                    {sectionName}
                  </Link>
                )
              )}
            </div>
          </section>
        ))}
      </main>

      <Footer />
    </>
  )
}

export default AllLessons