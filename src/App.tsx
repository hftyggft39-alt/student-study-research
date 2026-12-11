import { useState } from 'react'
import {
  Bell, BookOpen, ChevronLeft, CircleUserRound, Clock3, FileText,
  GraduationCap, LayoutDashboard, Library, Menu, MessageCircle,
  MoreHorizontal, Search, Settings, Sparkles, Users, X
} from 'lucide-react'
import './App.css'

type Page = 'home' | 'projects' | 'library' | 'notifications' | 'profile'

const navItems: { id: Page; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'home', label: 'الرئيسية', icon: LayoutDashboard },
  { id: 'projects', label: 'مشاريعي', icon: Users },
  { id: 'library', label: 'مكتبتي', icon: Library },
  { id: 'notifications', label: 'الإشعارات', icon: Bell },
  { id: 'profile', label: 'ملفي', icon: CircleUserRound },
]

const subjects = [
  { title: 'البرمجة والحاسب', lessons: 12, progress: 68, tone: 'mint' },
  { title: 'الفيزياء', lessons: 9, progress: 42, tone: 'blue' },
  { title: 'الرياضيات', lessons: 15, progress: 55, tone: 'amber' },
  { title: 'اللغة العربية', lessons: 8, progress: 76, tone: 'rose' },
]

function App() {
  const [page, setPage] = useState<Page>('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [assistantOpen, setAssistantOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [question, setQuestion] = useState('')

  const title = navItems.find((item) => item.id === page)?.label ?? 'الرئيسية'

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><GraduationCap size={25} /></div>
          <div><strong>دُرّ</strong><span>الدراسة والبحث</span></div>
          <button className="icon-button close-menu" onClick={() => setMenuOpen(false)} aria-label="إغلاق القائمة"><X /></button>
        </div>
        <nav>
          {navItems.map(({ id, label, icon: Icon }) => (
            <button key={id} className={page === id ? 'active' : ''} onClick={() => { setPage(id); setMenuOpen(false) }}>
              <Icon size={20} /><span>{label}</span>
              {id === 'notifications' && <b>3</b>}
            </button>
          ))}
        </nav>
        <button className="settings"><Settings size={20} /><span>الإعدادات</span></button>
      </aside>

      {menuOpen && <button className="overlay" onClick={() => setMenuOpen(false)} aria-label="إغلاق" />}

      <main>
        <header className="topbar">
          <button className="icon-button menu-button" onClick={() => setMenuOpen(true)} aria-label="القائمة"><Menu /></button>
          <div className="page-heading"><span>مساحة الطالب</span><h1>{title}</h1></div>
          <div className="header-actions">
            <label className="search-box">
              <Search size={18} />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="ابحث في المنصة..." />
            </label>
            <button className="icon-button" aria-label="الإشعارات"><Bell size={20} /><i /></button>
            <button className="avatar" aria-label="الملف الشخصي">م</button>
          </div>
        </header>

        <div className="content">
          {page === 'home' && <HomePage search={search} />}
          {page === 'projects' && <ProjectsPage />}
          {page === 'library' && <LibraryPage />}
          {page === 'notifications' && <NotificationsPage />}
          {page === 'profile' && <ProfilePage />}
        </div>
      </main>

      <button className="assistant-fab" onClick={() => setAssistantOpen(true)} aria-label="فتح المساعد الذكي">
        <Sparkles size={22} />
      </button>

      {assistantOpen && (
        <div className="assistant-panel">
          <div className="assistant-header">
            <div><div className="assistant-avatar"><Sparkles size={18} /></div><div><strong>المساعد الذكي</strong><span>متصل الآن</span></div></div>
            <button className="icon-button" onClick={() => setAssistantOpen(false)} aria-label="إغلاق"><X size={18} /></button>
          </div>
          <div className="chat-body">
            <div className="chat-message bot">مرحبًا! أنا هنا لمساعدتك في المذاكرة والبحث. ماذا تريد أن ننجز؟</div>
            <div className="quick-prompts">
              <button onClick={() => setQuestion('لخص لي درس البرمجة')}>لخص درسًا</button>
              <button onClick={() => setQuestion('ساعدني في خطة بحث')}>خطّة بحث</button>
              <button onClick={() => setQuestion('أنشئ بطاقات مذاكرة')}>بطاقات مراجعة</button>
            </div>
          </div>
          <form className="chat-input" onSubmit={(event) => { event.preventDefault(); setQuestion('') }}>
            <input value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="اسأل المساعد..." />
            <button type="submit"><ChevronLeft size={20} /></button>
          </form>
        </div>
      )}
    </div>
  )
}

function HomePage({ search }: { search: string }) {
  const visibleSubjects = subjects.filter((subject) => subject.title.includes(search))
  return (
    <>
      <section className="welcome-card">
        <div>
          <span className="eyebrow">أهلاً بك، محمد 👋</span>
          <h2>استعد ليوم مذاكرة منظّم وفعّال</h2>
          <p>لديك درس واحد ومهمة بحث مكتوبة تنتظرانك اليوم.</p>
          <button>ابدأ الجلسة <ChevronLeft size={17} /></button>
        </div>
        <div className="progress-ring" style={{ '--progress': '68%' } as React.CSSProperties}>
          <div><strong>68%</strong><span>التقدم الأسبوعي</span></div>
        </div>
      </section>

      <section>
        <div className="section-heading"><div><span>مسارك الدراسي</span><h2>المواد</h2></div><button>عرض الكل</button></div>
        <div className="subject-grid">
          {visibleSubjects.map((subject) => (
            <article className="subject-card" key={subject.title}>
              <div className={`subject-icon ${subject.tone}`}><BookOpen size={22} /></div>
              <button className="more" aria-label="المزيد"><MoreHorizontal size={19} /></button>
              <h3>{subject.title}</h3>
              <p>{subject.lessons} درسًا متاحًا</p>
              <div className="progress-line"><span style={{ width: `${subject.progress}%` }} /></div>
              <div className="card-footer"><span>التقدم</span><strong>{subject.progress}%</strong></div>
            </article>
          ))}
        </div>
      </section>

      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-heading"><div><span>مهام اليوم</span><h2>جدول المراجعة</h2></div><button>عرض الكل</button></div>
          <Task title="حل تمارين التفاضل" meta="الرياضيات • 25 دقيقة" done />
          <Task title="قراءة فصل الشبكات" meta="البرمجة • 40 دقيقة" />
          <Task title="تدقيق مقدمة البحث" meta="مشروع العلوم • 15 دقيقة" />
        </section>
        <section className="panel">
          <div className="panel-heading"><div><span>نشاط الأسبوع</span><h2>وقت المذاكرة</h2></div></div>
          <div className="week-bars">
            {[62, 78, 48, 88, 67, 34, 52].map((height, index) => (
              <div key={index}><span style={{ height: `${height}%` }} /><small>{['س','ح','ن','ث','ر','خ','ج'][index]}</small></div>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}

function Task({ title, meta, done = false }: { title: string; meta: string; done?: boolean }) {
  const [checked, setChecked] = useState(done)
  return (
    <div className={`task ${checked ? 'done' : ''}`}>
      <button className="task-check" onClick={() => setChecked(!checked)} aria-label="تغيير حالة المهمة">{checked ? '✓' : ''}</button>
      <div><strong>{title}</strong><span><Clock3 size={14} /> {meta}</span></div>
      <button className="more" aria-label="المزيد"><MoreHorizontal size={18} /></button>
    </div>
  )
}

function ProjectsPage() {
  return (
    <>
      <div className="section-heading"><div><span>مشاريعك النشطة</span><h2>الأبحاث والمشروعات</h2></div><button className="primary-button">مشروع جديد</button></div>
      <div className="project-grid">
        <article className="project-card">
          <div className="project-top"><span className="status">قيد التنفيذ</span><MoreHorizontal size={19} /></div>
          <div className="project-icon"><FileText size={24} /></div>
          <h3>تطبيقات الذكاء الاصطناعي في التعليم</h3>
          <p>تاريخ التسليم: 18 ديسمبر</p>
          <div className="project-members"><span>م</span><span>س</span><span>ل</span><b>أعضاء المجموعة</b></div>
          <div className="progress-line"><span style={{ width: '58%' }} /></div>
          <div className="card-footer"><span>اكتمال المشروع</span><strong>58%</strong></div>
        </article>
        <article className="project-card empty">
          <div className="project-icon"><Users size={24} /></div>
          <h3>أنشئ مشروعًا جديدًا</h3>
          <p>كوّن فريقك وحدد مهام البحث</p>
          <button>بدء المشروع</button>
        </article>
      </div>
    </>
  )
}

function LibraryPage() {
  const [cards, setCards] = useState([
    { title: 'مصطلح البرمجة التكرارية', text: 'عملية تنفيذ مجموعة أوامر عدة مرات حتى يتحقق شرط التوقف.', known: false },
    { title: 'قانون نيوتن الثاني', text: 'القوة المحصلة تساوي كتلة الجسم مضروبة في تسارعه.', known: false },
  ])
  return (
    <>
      <div className="section-heading"><div><span>مراجعة سريعة وبطاقات ذكية</span><h2>مكتبتي</h2></div><button className="primary-button">إضافة درس</button></div>
      <div className="library-grid">
        {cards.map((card, index) => (
          <article className="flash-card" key={card.title}>
            <span>بطاقة {index + 1}</span>
            <h3>{card.title}</h3>
            <p>{card.text}</p>
            <button onClick={() => setCards((current) => current.map((item, i) => i === index ? { ...item, known: true } : item))}>
              {card.known ? 'عرفتها ✓' : 'عرفتها'}
            </button>
          </article>
        ))}
      </div>
    </>
  )
}

function NotificationsPage() {
  return (
    <>
      <div className="section-heading"><div><span>آخر التحديثات والتنبيهات</span><h2>الإشعارات</h2></div><button>تحديد الكل كمقروء</button></div>
      <div className="panel notification-list">
        <div className="notification unread"><div className="notice-icon"><MessageCircle size={19} /></div><div><strong>رد جديد من مشرف المشروع</strong><p>تمت إضافة تعليق على مقدمة البحث.</p><span>منذ 12 دقيقة</span></div></div>
        <div className="notification unread"><div className="notice-icon amber"><Clock3 size={19} /></div><div><strong>موعد مراجعة قادم</strong><p>مراجعة درس الفيزياء تبدأ غدًا الساعة 5 مساءً.</p><span>منذ ساعة</span></div></div>
        <div className="notification"><div className="notice-icon green"><FileText size={19} /></div><div><strong>تم حفظ المهمة</strong><p>أُضيفت مهمة حل التمارين إلى جدولك اليومي.</p><span>أمس</span></div></div>
      </div>
    </>
  )
}

function ProfilePage() {
  return (
    <div className="profile-layout">
      <section className="profile-card">
        <div className="large-avatar">م</div>
        <h2>محمد أحمد</h2>
        <p>طالب • الصف الثالث الثانوي</p>
        <button>تعديل الملف</button>
      </section>
      <section className="panel profile-details">
        <h2>معلومات الحساب</h2>
        <label>الاسم الكامل<input defaultValue="محمد أحمد" /></label>
        <label>البريد الإلكتروني<input defaultValue="student@example.com" /></label>
        <label>مسار الدراسة<select defaultValue="علوم"><option>علوم</option><option>رياضيات وهندسة</option><option>آداب وفنون</option></select></label>
        <button className="primary-button">حفظ التغييرات</button>
      </section>
    </div>
  )
}

export default App
