import data from './categories.js';

function Cat() {
    return (
        <>
            <style>{`
                .cat-grid {
                    display: grid;
                    grid-template-columns: repeat(5, 1fr);
                    gap: 20px;
                    margin: 30px 50px;
                }
                @media (max-width: 1100px) {
                    .cat-grid { grid-template-columns: repeat(4, 1fr); }
                }
                @media (max-width: 800px) {
                    .cat-grid { grid-template-columns: repeat(3, 1fr); margin: 20px; }
                }
                @media (max-width: 550px) {
                    .cat-grid { grid-template-columns: repeat(2, 1fr); margin: 16px; }
                }
                .cat-box {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 10px;
                    border: 1px solid #ccc;
                    border-radius: 10px;
                    padding: 40px 10px 20px;
                    transition: box-shadow 0.2s, transform 0.2s;
                    cursor: pointer;
                    background: #fff;
                }
                .cat-box:hover {
                    box-shadow: 0 4px 16px rgba(255,120,45,0.15);
                    transform: translateY(-4px);
                }
            `}</style>
            <div className="cat-grid">
                {data.map((item) => (
                    <div className="cat-box" key={item.id}>
                        <img src={item.image} width="30px" height="30px" alt={item.name} />
                        <h6 style={{ margin: 0, fontSize: '14px', textAlign: 'center' }}>{item.name}</h6>
                        <p style={{ margin: 0, fontSize: '12px', color: '#888' }}>{item.no} Courses</p>
                    </div>
                ))}
            </div>
        </>
    );
}
export default Cat;
