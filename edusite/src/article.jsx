import data from './article.js';
import calendar from './assets/calender.png';

function Article() {
    return (
        <>
            <style>{`
                .article-grid {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 30px;
                    margin: 30px 50px;
                }
                @media (max-width: 1000px) {
                    .article-grid { grid-template-columns: repeat(2, 1fr); }
                }
                @media (max-width: 640px) {
                    .article-grid { grid-template-columns: 1fr; margin: 16px; }
                }
                .article-card {
                    display: flex;
                    flex-direction: column;
                    border: 1px solid #ccc;
                    border-radius: 20px;
                    overflow: hidden;
                    background: #fff;
                    transition: box-shadow 0.2s, transform 0.2s;
                    cursor: pointer;
                }
                .article-card:hover {
                    box-shadow: 0 6px 20px rgb(0, 0, 0);
                    transform: translateY(-4px);
                }
                .article-card img.art-cover {
                    width: 100%;
                    height: 160px;
                    object-fit: cover;
                }
            `}</style>
            <div className="article-grid">
                {data.map((item) => (
                    <div className="article-card" key={item.id}>
                        <img className="art-cover" src={item.img} alt={item.text} />
                        <div style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <h6 style={{ margin: 0, fontSize: '14px', lineHeight: '1.4' }}>{item.text}</h6>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <img src={calendar} width="15px" height="15px" alt="" />
                                <span style={{ fontSize: '12px', color: '#888' }}>Jan 24, 2023</span>
                            </div>
                            <p style={{ fontSize: '13px', color: '#6c6c6c', margin: 0, lineHeight: '1.5' }}>
                                Looking for an amazing & well-functional LearnPress WordPress Theme?...
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}
export default Article;
