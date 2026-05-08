import navi from './assets/navi.png'
import navs from './assets/navs.png'
import { useState } from 'react'

function Nav() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav style={{
            width: '100%',
            fontWeight: 'bold',
            backgroundColor: '#fff',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            position: 'sticky',
            top: 0,
            zIndex: 1000,
        }}>
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 24px',
                height: '72px',
            }}>
                <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: '#000' }}>
                    <img src={navi} alt="Logo" width="30" height="24" />
                    <span style={{ fontSize: '20px', fontWeight: 'bold' }}>EduPress</span>
                </a>

                <ul className="desktop-nav" style={{
                    display: 'flex',
                    gap: '20px',
                    listStyle: 'none',
                    margin: 0,
                    padding: 0,
                    alignItems: 'center',
                }}>
                    {['Home','Courses','Blog','Page','LearnPress Add-On','Premium Theme'].map(item => (
                        <li key={item}><a className="nav-link" href="#" style={{ textDecoration: 'none', color: '#222', fontSize: '14px' }}>{item}</a></li>
                    ))}
                </ul>

                <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <a href="#" style={{ textDecoration: 'none', color: '#222', fontSize: '14px', whiteSpace: 'nowrap' }}>Login / Register</a>
                    <img src={navs} width="35px" alt="search" />
                </div>

                <button
                    className="hamburger"
                    onClick={() => setMenuOpen(!menuOpen)}
                    style={{
                        background: 'none',
                        border: '1px solid #ccc',
                        borderRadius: '6px',
                        padding: '6px 10px',
                        cursor: 'pointer',
                        fontSize: '18px',
                        display: 'none',
                    }}
                >
                    {menuOpen ? '✕' : '☰'}
                </button>
            </div>

            {menuOpen && (
                <div style={{
                    backgroundColor: '#fff',
                    borderTop: '1px solid #eee',
                    padding: '16px 24px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                }}>
                    {['Home','Courses','Blog','Page','LearnPress Add-On','Premium Theme'].map(item => (
                        <a key={item} href="#" style={{ textDecoration: 'none', color: '#222', fontSize: '15px' }}>{item}</a>
                    ))}
                    <a href="#" style={{ textDecoration: 'none', color: '#FF782D', fontSize: '15px', fontWeight: '600' }}>Login / Register</a>
                </div>
            )}

            <style>{`
                @media (max-width: 900px) {
                    .desktop-nav { display: none !important; }
                    .hamburger { display: block !important; }
                }
                .nav-link:hover { color: #FF782D !important; }
            `}</style>
        </nav>
    );
}
export default Nav;
