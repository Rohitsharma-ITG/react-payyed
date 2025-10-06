import React from "react";
import { FaChevronRight } from "react-icons/fa6";

const ImagesGrid = () => {
  return (
    <>
      <section className="section img-grid">
        <main>
          <div className="payment">
            <div className="payment_main">
              <div className="pey-text-wrapper">
                <h2>Payment Solutions for everyone.</h2>
                <p>
                  Quidam lisque persius interesset his et, in quot quidam
                  persequeris vim, ad mea essent possim iriure. Lisque persius
                  interesset his et, in quot quidam persequeris vim, ad mea
                  essent possim iriure. lisque persius interesset his et, in
                  quot quidam mea essent possim iriure.
                </p>
                <a href="#">
                  Find more solution<FaChevronRight/>
                </a>
              </div>
              <div className="pay-image-wrapper">
                <div className="grid-inner-images">
                  <a href="#">
                    <div className="banner-mask"></div>
                    <a href="#">
                      <img src="src/images/text-img-1.png" alt="coder" />
                    </a>
                    <div className="img-inner-text">
                      <h2>Freelancer</h2>
                    </div>
                  </a>
                </div>
                <div className="grid-inner-images">
                  <a href="#">
                    <div className="banner-mask"></div>
                    <a href="#">
                      <img src="src/images/text-img-2.png" alt="shopping" />
                    </a>
                    <div className="img-inner-text">
                      <h2>Online Shopping</h2>
                    </div>
                  </a>
                </div>
                <div className="grid-inner-images">
                  <a href="#">
                    <div className="banner-mask"></div>
                    <a href="#">
                      <img src="src/images/text-img-3.png" alt="sellers" />
                    </a>
                    <div className="img-inner-text">
                      <h2>Online Sellers</h2>
                    </div>
                  </a>
                </div>
                <div className="grid-inner-images">
                  <a href="#">
                    <div className="banner-mask"></div>
                    <a href="#">
                      <img src="src/images/text-img-4.png" alt="affiliate" />
                    </a>
                    <div className="img-inner-text">
                      <h2>Affiliate Marketing</h2>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </main>
      </section>
    </>
  );
};

export default ImagesGrid;
