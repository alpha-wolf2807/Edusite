import data from './course.js';
import b1 from './assets/b1.png';
import b2 from './assets/b2.png';

function Course() {
    return (
        <>
            <style>{`
                .course-grid {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 30px;
                    margin: 30px 50px;
                }
                @media (max-width: 1000px) {
                    .course-grid { grid-template-columns: repeat(2, 1fr); }
                }
                @media (max-width: 640px) {
                    .course-grid { grid-template-columns: 1fr; margin: 16px; }
                }
                .course-card {
                    display: flex;
                    flex-direction: column;
                    border: 1px solid #ccc;
                    border-radius: 20px;
                    overflow: hidden;
                    background: #fff;
                    transition: box-shadow 0.2s, transform 0.2s;
                    cursor: pointer;
                }
                .course-card:hover {
                    box-shadow: 0 6px 20px rgb(0, 0, 0);
                    transform: translateY(-4px);
                }
                .course-card img.cover {
                    width: 100%;
                    height: 210px;
                    object-fit: cover;
                }
            `}</style>
            <div className="course-grid">
                {data.map((item) => (
                    <div className="course-card" key={item.id}>
                        <img className="cover" width="100%"  src={item.image} alt={item.name} />
                        <div style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
                            <p style={{ fontSize: '12px', color: '#666', margin: 0 }}>by Determined-Poitras</p>
                            <h6 style={{ margin: 0, fontSize: '14px', lineHeight: '1.4' }}>{item.name}</h6>
                            <div style={{ display: 'flex', gap: '16px', marginTop: '4px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    <img src={b1} width="15px" height="15px" alt="" />
                                    <span style={{ fontSize: '11px', color: '#666' }}>2 Weeks</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    <img src={b2} width="15px" height="15px" alt="" />
                                    <span style={{ fontSize: '11px', color: '#666' }}>156 Students</span>
                                </div>
                            </div>
                            <hr style={{ width: '100%', border: 'none', borderTop: '1px solid #ddd', margin: '8px 0' }} />
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <p style={{ color: item.color, fontSize: '14px', margin: 0, fontWeight: 'bold' }}>
                                    <strike style={{ fontSize: '12px', color: '#999', marginRight: '4px' }}>$29</strike>
                                    {item.price}
                                </p>
                                <span style={{ fontSize: '13px', fontWeight: 'bold', color: '#333', cursor: 'pointer' }}>View more</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}
export default Course;
