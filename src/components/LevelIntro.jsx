import {
  levelNames,
  sectionNames,
  termNames,
  levelOverview,
  termThemes,
  sectionInfo,
  studyTips,
} from '../data/levelContent'


function LevelIntro({ level, section, term }) {
  const levelName = levelNames[level]
  const sectionName = sectionNames[section]
  const themes = term ? termThemes[level]?.[term] : null
  const tips = studyTips[section]


  if (!levelName || !sectionName) return null


  return (
    <section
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
      <h3 style={{ marginBottom: '10px' }}>
        عن قسم {sectionName} للسنة {levelName}
      </h3>


      <p style={{ marginBottom: '14px' }}>{sectionInfo[section]}</p>


      {themes ? (
        <>
          <h3 style={{ marginBottom: '8px' }}>
            محاور {termNames[term]}
          </h3>


          <ul style={{ paddingRight: '22px', marginBottom: '14px' }}>
            {themes.map(theme => (
              <li key={theme}>{theme}</li>
            ))}
          </ul>
        </>
      ) : (
        <>
          <h3 style={{ marginBottom: '8px' }}>
            ماذا تدرس في السنة {levelName}؟
          </h3>


          <p style={{ marginBottom: '14px' }}>
            {levelOverview[level]}
          </p>
        </>
      )}


      {tips && (
        <>
          <h3 style={{ marginBottom: '8px' }}>نصائح للاستفادة</h3>


          <ul style={{ paddingRight: '22px' }}>
            {tips.map(tip => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}


export default LevelIntro