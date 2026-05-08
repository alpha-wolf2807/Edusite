import './App.css';
import Nav from './nav.jsx';
import land from './assets/land.png';
import Cat from './categories.jsx';
import Course from './course.jsx';
import ban from './assets/banner.png';
import Details from './detail.jsx';
import b2 from './assets/banner2.png';
import b3 from './assets/banner3.png';
import b4 from './assets/banner4.png';
import b5 from './assets/banner5.png';
import Article from './article.jsx';
import Footer from './footer.jsx';

/* ─── Shared button style ─── */
const orangeBtn = {
    borderRadius: '20px',
    backgroundColor: '#FF782D',
    color: 'white',
    border: 'none',
    padding: '8px 20px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600',
    whiteSpace: 'nowrap',
    transition: 'background 0.2s, transform 0.15s',
};
const outlineBtn = {
    borderRadius: '20px',
    backgroundColor: 'transparent',
    color: '#FF782D',
    border: '1.5px solid #FF782D',
    padding: '8px 20px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600',
    whiteSpace: 'nowrap',
    transition: 'background 0.2s, transform 0.15s',
};
const greyBtn = {
    borderRadius: '20px',
    backgroundColor: 'transparent',
    color: '#333',
    border: '1px solid #2a2929',
    padding: '8px 20px',
    cursor: 'pointer',
    fontSize: '14px',
    whiteSpace: 'nowrap',
};

function SectionHeader({ title, sub }) {
    return (
        <div style={{ padding: '40px 50px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '12px' }}>
            <div>
                <h2 style={{ fontSize: '22px', fontWeight: '700', margin: '0 0 6px' }}>{title}</h2>
                <p style={{ fontSize: '14px', color: '#888', margin: 0 }}>{sub}</p>
            </div>
        </div>
    );
}

/* ─── Banner with sticky button overlay ─── */
function BannerWithButton({ img, btnLabel, btnStyle, btnPosition }) {
    /* btnPosition: { bottom, right, left, top } – all as % strings */
    return (
        <div style={{ position: 'relative', width: '90%', maxWidth: '1100px', margin: '40px auto 0' }}>
            <img src={img} alt="banner" style={{ width: '100%', display: 'block', borderRadius: '12px' }} />
            {btnLabel && (
                <button
                    style={{
                        ...btnStyle,
                        position: 'absolute',
                        ...btnPosition,
                    }}
                    onMouseOver={e => { e.currentTarget.style.transform = 'scale(1.04)'; }}
                    onMouseOut={e => { e.currentTarget.style.transform = 'scale(1)'; }}
                >
                    {btnLabel}
                </button>
            )}
        </div>
    );
}

function App() {
    return (
        <>
            <Nav />

            {/* ── Hero ── */}
            <div style={{
                backgroundImage: `url(${land})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                minHeight: '520px',
                display: 'flex',
                alignItems: 'center',
                padding: '0 5vw',
            }}>
                <div style={{ maxWidth: '480px' }}>
                    <h1 style={{ fontSize: 'clamp(24px, 4vw, 42px)', fontWeight: '800', marginBottom: '16px', lineHeight: '1.2' }}>
                        Build Skills with<br />Online Course
                    </h1>
                    <p style={{ fontSize: '15px', color: '#444', marginBottom: '28px', lineHeight: '1.6' }}>
                        We denounce with righteous indignation and dislike men who are so beguiled and demoralized that cannot trouble.
                    </p>
                    <button style={orangeBtn}>Post Comment</button>
                </div>
            </div>

            {/* ── Top Categories ── */}
            <div style={{ padding: '40px 50px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                    <h2 style={{ fontSize: '22px', fontWeight: '700', margin: '0 0 6px' }}>Top Categories</h2>
                    <p style={{ fontSize: '14px', color: '#888', margin: 0 }}>Explore Popular Categories</p>
                </div>
                <button style={greyBtn}>All Categories</button>
            </div>
            <Cat />

            {/* ── Featured Courses ── */}
            <div style={{ padding: '30px 50px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                    <h2 style={{ fontSize: '22px', fontWeight: '700', margin: '0 0 6px' }}>Featured Courses</h2>
                    <p style={{ fontSize: '14px', color: '#888', margin: 0 }}>Explore Popular Courses</p>
                </div>
                <button style={greyBtn}>All Courses</button>
            </div>
            <Course />

            {/* ── Banner 1 (full-width, button bottom-left area) ── */}
            <div style={{ position: 'relative', width: '90%', maxWidth: '1100px', margin: '40px auto 0' }}>
                <img src={ban} alt="banner" style={{ width: '100%', display: 'block', borderRadius: '12px' }} />
                
            </div>

            {/* ── Stats ── */}
            <Details />

            {/* ── Banner 2 (button bottom-right of right panel) ── */}
            <div style={{ position: 'relative', width: '90%', maxWidth: '1100px', margin: '40px auto 0' }}>
                <img src={b2} alt="banner2" style={{ width: '100%', display: 'block', borderRadius: '12px' }} />
                
            </div>

            {/* ── Banner 3 (button center-bottom) ── */}
            <div style={{ position: 'relative', width: '90%', maxWidth: '1100px', margin: '40px auto 0' }}>
                <img src={b3} alt="banner3" style={{ width: '100%', display: 'block', borderRadius: '12px' }} />
                
            </div>

            {/* ── Banner 4 (no button) ── */}
            <div style={{ position: 'relative', width: '90%', maxWidth: '1100px', margin: '40px auto 0' }}>
                <img src={b4} alt="banner4" style={{ width: '100%', display: 'block', borderRadius: '12px' }} />
            </div>

            {/* ── Banner 5 (two buttons: orange right, outline left-center) ── */}
            <div style={{ position: 'relative', width: '90%', maxWidth: '1100px', margin: '40px auto 0' }}>
                <img src={b5} alt="banner5" style={{ width: '100%', display: 'block', borderRadius: '12px' }} />
                {/* "Become An Instructor" — right side */}
                
                {/* Outline button — left-center */}
                
            </div>

            {/* ── Latest Articles ── */}
            <div style={{ padding: '50px 50px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                    <h2 style={{ fontSize: '22px', fontWeight: '700', margin: '0 0 6px' }}>Latest Articles</h2>
                    <p style={{ fontSize: '14px', color: '#888', margin: 0 }}>Explore Our Free Articles</p>
                </div>
                <button style={greyBtn}>All Articles</button>
            </div>
            <Article />

            <Footer />

            <style>{`
                * { box-sizing: border-box; }
                body { margin: 0; font-family: 'Segoe UI', sans-serif; }
                @media (max-width: 600px) {
                    div[style*="padding: '40px 50px"] { padding: 24px 16px 0 !important; }
                }
            `}</style>
        </>
    );
}
export default App;
