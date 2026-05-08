import det from './det.js';

function Detail() {
    return (
        <>
            <style>{`
                .det-grid {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    gap: 20px;
                    margin: 40px 50px;
                }
                @media (max-width: 800px) {
                    .det-grid { grid-template-columns: repeat(2, 1fr); }
                }
                @media (max-width: 480px) {
                    .det-grid { grid-template-columns: repeat(2, 1fr); margin: 16px; }
                }
                .det-card {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    border-radius: 10px;
                    padding: 40px 20px;
                    background-color: #f5f5f5;
                    text-align: center;
                    transition: transform 0.2s;
                }
                .det-card:hover { transform: translateY(-4px); }
            `}</style>
            <div className="det-grid">
                {det.map((item) => (
                    <div className="det-card" key={item.id}>
                        <h6 style={{ fontSize: '24px', color: '#FF782D', fontWeight: 'bold', margin: 0 }}>{item.no}</h6>
                        <p style={{ margin: 0, fontSize: '14px', color: '#555' }}>{item.text}</p>
                    </div>
                ))}
            </div>
        </>
    );
}
export default Detail;
