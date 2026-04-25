import { useState } from 'react'
import './App.css'

function App() {
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')

  const handleContactClick = () => {
    window.open('https://lin.ee/J719VYM', '_blank')
  }

  const handleFacebookClick = () => {
    window.open('https://www.facebook.com/number9option', '_blank')
  }

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="container">
          <div className="logo-section">
            <img src="/logo.png" alt="Number9Option" className="logo" />
            <h1>Number9Option</h1>
          </div>
          <div className="nav-links">
            <a href="#features" className="nav-link">สิ่งที่จะได้รับ</a>
            <a href="#pricing" className="nav-link">ราคา</a>
            <a href="#contact" className="nav-link">ติดต่อ</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <img src="/hero.png" alt="Trading" className="hero-image" />
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h2 className="hero-title">Binary Pro System</h2>
          <p className="hero-subtitle">ติดอาวุธให้พอร์ตด้วย "เครื่องมือ" ระดับ Pro</p>
          <p className="hero-description">เลิกเทรดด้วยความรู้สึก แล้วใช้ "ระบบ" นำทาง!</p>
          <button className="cta-button" onClick={handleContactClick}>
            สอบถามรายละเอียด
          </button>
        </div>
      </section>

      {/* Main Content */}
      <div className="container">
        {/* Course Overview */}
        <section className="overview">
          <h2>นี่ไม่ใช่แค่คอร์สเรียน แต่คือการส่งมอบ</h2>
          <p className="overview-subtitle">ชุดเครื่องมือการเทรด (Full Trading Tools) ที่ช่วยให้คุณเทรดง่ายขึ้น เร็วขึ้น แม่นยำขึ้น</p>
        </section>

        {/* Features Section */}
        <section id="features" className="features">
          <h2>สิ่งที่คุณจะได้รับ</h2>
          <p className="section-subtitle">เราเตรียมระบบไว้ให้ คุณแค่เรียนรู้วิธีใช้ แล้วทำตาม</p>

          <div className="features-grid">
            {/* Feature 1 */}
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Trade Script (สคริปต์เทรดสูตรลับ)</h3>
              <p>ไม่ต้องนั่งเพ่งกราฟจนตาลาย สคริปต์ช่วยกรองจังหวะเทรดสวยๆ ให้เห็นชัดเจน ตัดความลังเลตอนเข้าออเดอร์</p>
            </div>

            {/* Feature 2 */}
            <div className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3>AI Money Management (AI วางแผนเดินเงิน)</h3>
              <p>หมดปัญหาหัวร้อน ล้างพอร์ต! ให้ AI ช่วยคำนวณไม้เดินเงินที่เหมาะสมกับทุนของคุณ ปิดประตูแพ้ด้วยตัวเลขทางคณิตศาสตร์</p>
            </div>

            {/* Feature 3 */}
            <div className="feature-card">
              <div className="feature-icon">👨‍🏫</div>
              <h3>Signal Room (ห้องฝึกเทรด)</h3>
              <p>เครื่องมือที่ดีที่สุดคือ "คนมีประสบการณ์" เข้าเทรดพร้อมโค้ชในตลาดจริง เห็นจุดเข้า-ออก พร้อมคำอธิบายทุกไม้ นาน 3 เดือนเต็ม!</p>
            </div>
          </div>

          {/* Bonus Content */}
          <div className="bonus-section">
            <h3>เนื้อหาเสริมความแกร่ง</h3>
            <ul className="bonus-list">
              <li>✓ คอร์สวิดีโอเจาะลึก 25 บทเรียน (ปูพื้นฐาน - ขั้นสูง)</li>
              <li>✓ เทคนิคการใช้ Indicator ผสานกับ Trade Script</li>
              <li>✓ Mindset การคุมวินัยเมื่อใช้ระบบ</li>
            </ul>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="pricing">
          <h2>ราคาพิเศษ</h2>
          <div className="price-card">
            <div className="price-amount">
              <span className="currency">฿</span>
              <span className="number">4,750</span>
              <span className="period">เท่านั้น</span>
            </div>
            <p className="price-note">คุ้มค่ามาก เพราะแค่สคริปต์กับตาราง AI ก็เกินราคาคอร์สแล้ว</p>
            <button className="cta-button-large" onClick={handleContactClick}>
              สั่งซื้อเลย
            </button>
            <p className="limited-offer">⚡ ด่วนก่อนปรับราคา</p>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="contact">
          <h2>ติดต่อเรา</h2>
          <p className="contact-subtitle">สอบถามรายละเอียดหรือสั่งซื้อ</p>

          <div className="contact-methods">
            <div className="contact-card">
              <h3>📱 Line</h3>
              <p className="contact-info">@number9option</p>
              <button className="contact-button" onClick={handleContactClick}>
                เพิ่มเพื่อน Line
              </button>
            </div>

            <div className="contact-card">
              <h3>👥 Facebook</h3>
              <p className="contact-info">Number9Option</p>
              <button className="contact-button" onClick={handleFacebookClick}>
                ไปที่เพจ Facebook
              </button>
            </div>
          </div>

          <div className="contact-form">
            <h3>หรือกรอกข้อมูลเพื่อให้เราติดต่อกลับ</h3>
            <form onSubmit={(e) => {
              e.preventDefault()
              alert('ขอบคุณครับ เราจะติดต่อกลับโดยเร็ว')
              setEmail('')
              setPhone('')
            }}>
              <input
                type="email"
                placeholder="อีเมล"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="tel"
                placeholder="เบอร์โทรศัพท์"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
              <button type="submit" className="submit-button">
                ส่งข้อมูล
              </button>
            </form>
          </div>
        </section>

        {/* Disclaimer */}
        <section className="disclaimer">
          <p>❇︎ หมายเหตุ: บริษัทฯ ขอสงวนสิทธิ์ในการเปลี่ยนแปลงข้อกำหนดและเงื่อนไขโดยไม่ต้องแจ้งให้ทราบล่วงหน้า</p>
        </section>
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2026 Number9Option. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
