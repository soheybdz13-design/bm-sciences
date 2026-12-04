import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import LevelHomeIntro from '../components/LevelHomeIntro'
import { Link } from 'react-router-dom'

import {
  FaFilePdf,
  FaFileWord,
  FaPrint,
  FaVideo,
  FaClipboard,
  FaClipboardCheck,
  FaImage,
  FaSitemap,
  FaBook,
  FaBookOpen,
  FaTools,
  FaPencilAlt,
  FaListAlt,
  FaFolderOpen,
} from 'react-icons/fa'
import { FaFilePowerpoint } from 'react-icons/fa'

function First() {
  const sections = [
    {
      title: 'مذكرات PDF',
      icon: <FaFilePdf />,
      path: '/first/pdf',
    },
    {
      title: 'مذكرات Word',
      icon: <FaFileWord />,
      path: '/first/word',
    },
    {
      title: 'مطبوعات',
      icon: <FaPrint />,
      path: '/first/print',
    },
    {
      title: 'فيديوهات',
      icon: <FaVideo />,
      path: '/first/videos',
    },
    {
      title: 'عروض PPT',
      icon: <FaFilePowerpoint />,
      path: '/first/ppt',
    },
    {
      title: 'فروض',
      icon: <FaClipboard />,
      path: '/first/tests',
    },
    {
      title: 'اختبارات',
      icon: <FaClipboardCheck />,
      path: '/first/exams',
    },
    {
      title: 'تمارين ووضعيات',
      icon: <FaPencilAlt />,
      path: '/first/exercises',
    },
    {
      title: 'ملخصات',
      icon: <FaListAlt />,
      path: '/first/summaries',
    },
    {
      title: 'رسومات صماء',
      icon: <FaImage />,
      path: '/first/draw',
    },
    {
      title: 'مخططات',
      icon: <FaSitemap />,
      path: '/first/charts',
    },
    {
      title: 'المنهاج',
      icon: <FaBook />,
      path: '/first/program',
    },
    {
      title: 'الدليل',
      icon: <FaBookOpen />,
      path: '/first/guide',
    },
    {
      title: 'تقويم تشخيصي ووثائق أخرى',
      icon: <FaFolderOpen />,
      path: '/first/teacher_documents',
    },
    {
      title: 'المعالجة البيداغوجية',
      icon: <FaTools />,
      path: '/first/support',
    },
    {
      title: 'التدرج السنوي',
      icon: <FaBook />,
      path: '/first/annual_progression',
    },
    {
      title: 'التوزيع الشهري',
      icon: <FaListAlt />,
      path: '/first/monthly_distribution',
    },
  ]

  return (
    <>
      <Navbar />

      <div className="page">
        <h1 className="level-title first-color">
          الأولى متوسط
        </h1>

        <div className="sections-grid first-level">
          {sections.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className="section-card"
            >
              <div className="section-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>
            </Link>
          ))}
        </div>

        <LevelHomeIntro level="first" />
      </div>

      <Footer />
    </>
  )
}

export default First