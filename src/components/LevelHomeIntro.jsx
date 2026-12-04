import {
  levelNames,
  levelOverview,
  termNames,
  termThemes,
} from '../data/levelContent'
import { Link } from 'react-router-dom'
import usePageMeta from '../utils/usePageMeta'

function LevelHomeIntro({ level }) {
  const levelName = levelNames[level]
  const overview = levelOverview[level]
  const themes = termThemes[level]

  usePageMeta({
    title: `${levelName} | علوم الطبيعة والحياة | CEM Sciences`,
    description: `موارد مادة علوم الطبيعة والحياة للسنة ${levelName} من التعليم المتوسط في الجزائر: مذكرات وملخصات وتمارين وفروض واختبارات ومحاور الفصول الثلاثة.`,
    canonical: `https://cem-sciences.com/${level}`,
    noindex: !levelName,
  })

  if (!levelName) return null

  return (
    <section
      dir="rtl"
      style={{
        maxWidth: '900px',
        margin: '45px auto 35px',
        padding: '22px 26px',
        background: 'rgba(0, 0, 0, 0.03)',
        borderRadius: '14px',
        lineHeight: 2,
        textAlign: 'right',
      }}
    >
      <h2 style={{ marginBottom: '10px' }}>
        علوم الطبيعة والحياة للسنة {levelName}
      </h2>

      <p style={{ marginBottom: '14px' }}>{overview}</p>

      <p style={{ marginBottom: '14px' }}>
        اختر من الأقسام أعلاه نوع المورد الذي تحتاجه: مذكرات
        الدروس بصيغتي PDF و Word، وملخصات ومخططات للمراجعة السريعة،
        وتمارين ووضعيات للتدريب، وفروضًا واختبارات مرتبة حسب
        الفصل، إضافة إلى وثائق المنهاج والتدرج السنوي للأساتذة.
      </p>

      {level === 'fourth' && (
        <p style={{ marginBottom: '14px' }}>
          للتحضير لامتحان شهادة التعليم المتوسط اقرأ{' '}
          <Link to="/guides/bem-science-revision-plan">
            دليل التحضير لامتحان علوم الطبيعة والحياة
          </Link>
          .
        </p>
      )}

      {themes && (
        <>
          <h2 style={{ marginBottom: '10px' }}>
            محاور الفصول الدراسية
          </h2>

          {Object.entries(themes).map(([term, items]) => (
            <div key={term} style={{ marginBottom: '14px' }}>
              <h3 style={{ marginBottom: '6px' }}>
                {termNames[term]}
              </h3>

              <ul style={{ paddingRight: '22px' }}>
                {items.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </>
      )}
    </section>
  )
}

export default LevelHomeIntro

