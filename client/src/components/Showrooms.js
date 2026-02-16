
import React, { useState } from 'react';
import '../css/Showrooms.css'; // ודא שהנתיב לקובץ ה-CSS הזה נכון ושהקובץ מכיל את כל הסגנונות שסיפקתי בעבר

const Showrooms = () => {
    const [showMore, setShowMore] = useState(false);
    const [showMore1, setShowMore1] = useState(false);
    const [showMore2, setShowMore2] = useState(false);

    const changeMore = () => {
        setShowMore(!showMore);
    };
    const changeMore1 = () => {
        setShowMore1(!showMore1); // תיקון: משנה את showMore1
    };
    const changeMore2 = () => {
        setShowMore2(!showMore2); // תיקון: משנה את showMore2
    };

    return (
        <>
            {/* סניף אשדוד */}
            <div className="showroom-header-container">
                <h2>אשדוד</h2>
                <h2>העבודה 59</h2>
                <button onClick={changeMore} className="more-button" aria-expanded={showMore}>
                    {showMore ? 'הסתר מידע' : 'למידע נוסף'}
                </button>
            </div>
            {showMore && (
                <div className="allMore">
                    <div className="info-row">
                        <div className="info-column">
                            <h3>שעות פתיחה אשדוד:</h3>
                            <p>א-ה: 09:00-18:00</p>
                            <p>יום ו: 09:00-13:00</p>
                        </div>
                        <div className="info-column">
                            <h3>שירות לקוחות וקבלת קהל:</h3>
                            <p>08-6550000</p>
                        </div>
                        <div className="info-column">
                            <h3>מנהלת הסניף:</h3>
                            <p>קרולין שונק</p>
                            <p>דוא"ל: carolin@oz-ceramica.co.il</p>
                        </div>
                    </div>
                </div>
            )}

            {/* סניף אשקלון */}
            <div className="showroom-header-container">
                <h2>אשקלון</h2>
                <h2>הפלדה 7</h2>
                <button onClick={changeMore1} className="more-button" aria-expanded={showMore1}>
                    {showMore1 ? 'הסתר מידע' : 'למידע נוסף'}
                </button>
            </div>
            {/* בלוק המידע הנוסף של אשקלון - יופיע רק אם showMore1 הוא true */}
            {showMore1 && (
                <div className="allMore">
                    <div className="info-row">
                        <div className="info-column">
                            <h3>שעות פתיחה אשקלון:</h3>
                            <p>א-ה: 09:00-18:00</p>
                            <p>יום ו: 09:00-13:00</p>
                        </div>
                        <div className="info-column">
                            <h3>שירות לקוחות וקבלת קהל:</h3>
                            <p>08-6550000</p>
                        </div>
                        <div className="info-column">
                            <h3>מנהלת הסניף:</h3>
                            <p>סימו שריקי</p>
                            <p>דוא"ל: simo@oz-ceramica.co.il</p>
                        </div>
                    </div>
                </div>
            )}

            {/* סניף בני ברק */}
            <div className="showroom-header-container">
                <h2>בני ברק</h2>
                <h2>מבצע קדש 47</h2>
                <button onClick={changeMore2} className="more-button" aria-expanded={showMore2}>
                    {showMore2 ? 'הסתר מידע' : 'למידע נוסף'}
                </button>
            </div>
            {/* בלוק המידע הנוסף של בני ברק - יופיע רק אם showMore2 הוא true */}
            {showMore2 && (
                <div className="allMore">
                    <div className="info-row">
                        <div className="info-column">
                            <h3>שעות פתיחה בני ברק:</h3>
                            <p>א-ה: 09:00-18:00</p>
                            <p>יום ו: 09:00-13:00</p>
                        </div>
                        <div className="info-column">
                            <h3>שירות לקוחות וקבלת קהל:</h3>
                            <p>08-6550000</p>
                        </div>
                        <div className="info-column">
                            <h3>מנהלת הסניף:</h3>
                            <p>סימו שריקי</p>
                            <p>דוא"ל: simo@oz-ceramica.co.il</p>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default Showrooms;