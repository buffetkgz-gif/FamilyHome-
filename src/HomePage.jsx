import React from 'react';
import Header from './Header.jsx';
import Footer from './Footer.jsx';

function HomePage() {
  // ВАЖНО: Замените '#' на ваши реальные ссылки!
  const twoGisReviewLink = "https://2gis.kg/bishkek/firm/70000001103795263/tab/reviews/addreview";
  const googleReviewLink = "https://docs.google.com/forms/d/e/1FAIpQLScwNvFQjPcqR5ujL69Hb-0mFRhdu1yDEvqQQSw5-L8NisNRgg/viewform?usp=dialog";
  const shopLink = "https://familyhome.kg/shop"; // Пример ссылки

  return (
    <div className="page-wrapper">
      <Header />
      <main className="main-content">
        <div className="container">
          <h2>Оставьте отзыв</h2>
          <div className="action-buttons">
            <a
              href={twoGisReviewLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-2gis"
            >
              <img src="https://avatars.mds.yandex.net/get-znatoki/470774/2a00000184772d66b4d4e902275c190c0e71/orig" alt="2GIS logo" className="btn-logo" />
              Отзыв в 2GIS
            </a>
            <a
              href={googleReviewLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-google"
            >
              <img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke-width='2' stroke='white'><path stroke-linecap='round' stroke-linejoin='round' d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' /></svg>" alt="Form logo" className="btn-logo" />
              Заполнить анкету
            </a>
            <a
              href={shopLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-shop"
            >
              <img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke-width='2' stroke='white'><path stroke-linecap='round' stroke-linejoin='round' d='M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c.51 0 .962-.344 1.087-.849l1.858-6.443a.375.375 0 00-.375-.51H5.64' /></svg>" alt="Shop logo" className="btn-logo" />
              Перейти в магазин
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default HomePage;