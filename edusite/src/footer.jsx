import navi from './assets/navi.png';
import fot1 from './assets/fot1.png';
import fot2 from './assets/fot2.png';
import fot3 from './assets/fot3.png';
import fot4 from './assets/fot4.png';
import fot5 from './assets/fot5.png';

function Footer() {
    return (
        <>
            <style>{`
                .footer-wrap {
                    background-color: #f6f6f6;
                    margin-top: 60px;
                    padding: 60px 50px 20px;
                }
                .footer-grid {
                    display: grid;
                    grid-template-columns: 2fr 1fr 1fr 2fr;
                    gap: 40px;
                }
                @media (max-width: 900px) {
                    .footer-grid { grid-template-columns: 1fr 1fr; }
                }
                @media (max-width: 500px) {
                    .footer-grid { grid-template-columns: 1fr; }
                    .footer-wrap { padding: 40px 20px 20px; }
                }
                .footer-list {
                    list-style: none;
                    padding: 0;
                    margin: 0;
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                    font-size: 14px;
                    color: #555;
                }
                .footer-list li:hover { color: #FF782D; cursor: pointer; }
            `}</style>
            <div className="footer-wrap">
                <div className="footer-grid">
                    <div>
                        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: '#000', marginBottom: '16px' }}>
                            <img src={navi} alt="Logo" width="30" height="24" />
                            <span style={{ fontSize: '20px', fontWeight: 'bold' }}>EduPress</span>
                        </a>
                        <p style={{ width: '100%', maxWidth: '250px', fontSize: '14px', color: '#666', lineHeight: '1.6' }}>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                        </p>
                    </div>

                    <div>
                        <h4 style={{ fontSize: '14px', fontWeight: '700', marginBottom: '20px', letterSpacing: '1px' }}>GET HELP</h4>
                        <ul className="footer-list">
                            <li>Contact Us</li>
                            <li>Latest Articles</li>
                            <li>FAQ</li>
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ fontSize: '14px', fontWeight: '700', marginBottom: '20px', letterSpacing: '1px' }}>PROGRAMS</h4>
                        <ul className="footer-list">
                            <li>Art & Design</li>
                            <li>Business</li>
                            <li>IT & Software</li>
                            <li>Languages</li>
                            <li>Programming</li>
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ fontSize: '14px', fontWeight: '700', marginBottom: '20px', letterSpacing: '1px' }}>CONTACT US</h4>
                        <ul className="footer-list">
                            <li>Address: 2321 New Design Str, Lorem Ipsum<br />10 Hudson Yards, USA</li>
                            <li>Tel: + (123) 2500-567-8988</li>
                            <li>Mail: supportlms@gmail.com</li>
                            <li>
                                <div style={{ display: 'flex', gap: '12px', marginTop: '6px' }}>
                                    {[fot1, fot2, fot3, fot4, fot5].map((img, i) => (
                                        <img key={i} src={img} width="18px" height="18px" style={{ cursor: 'pointer', opacity: 0.7, transition: 'opacity 0.2s' }}
                                            onMouseOver={e => e.target.style.opacity = 1}
                                            onMouseOut={e => e.target.style.opacity = 0.7}
                                        />
                                    ))}
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                <hr style={{ backgroundColor: '#ddd', height: '1px', border: 'none', margin: '40px 0 20px' }} />
                <p style={{ textAlign: 'center', fontSize: '13px', color: '#888', margin: 0 }}>
                    Copyright © 2024 LearnPress LMS | Powered by ThimPress
                </p>
            </div>
        </>
    );
}
export default Footer;
