import "./App.css";

function App() {
  return (
    <>
      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta
            name="viewport"
            content="width=device-width, initial-scale=1.0"
          />
          <title>Cars Selling Website</title>
        </head>
        <body>
          <header>
            <nav>
              <div className="container">
                <div className="logo">
                  <img src="./Logo.png" alt="" />
                </div>
                <ul>
                  <li>
                    <a href="#">Home</a>
                  </li>
                  <li>
                    <a href="#">About Us</a>
                  </li>
                  <li>
                    <a href="#">Cars</a>
                  </li>
                  <li>
                    <a href="#">Services</a>
                  </li>
                </ul>
                <button>Order Now</button>
              </div>
            </nav>

            <div className="hero">
              <div className="container">
                <div className="heroInfo">
                  <h1>
                    Purchase your <br /> <span>Perfect</span> car
                  </h1>
                  <h2>Over 1000+ New Cars Available Here</h2>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscin elitVit ae
                    pellentesque sed etiam tortor.
                  </p>
                  <div className="btn">
                    <button>Explore More</button>
                    <button>See Cars</button>
                  </div>
                </div>
              </div>
            </div>
          </header>

          <main>
            <section className="sec-one">
              <div className="container">
                <div className="img">
                  <img src="./aboutImg.png" alt="" />
                </div>

                <div className="Info">
                  <h1>About Us</h1>
                  <h2>
                    Lorem ipsum dolor sit amet, consectetur adipis cing elit.
                    Ornare vestibulum diam sit adipis cing elit adipis cing
                    elit.
                  </h2>

                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Egestas ultrices scelerisque urna sed man proin lacinia.
                    Posuere facilisis ut nullam ipsum at enim. Ut imperdiet eu
                    sodales eros. nibh elementum eget. Integer dolor urna
                    egestas sit donec neque, mi elit. Diam praesent mi blandit
                    uices vel amet. Sapien, ac tortor vel ut pharetra,
                    celerisqd. sklois kias rabs raffead book.
                  </p>

                  <button>Read More</button>
                </div>
              </div>
            </section>

            <section className="sec-two">
              <div className="container">
                <h1>
                  WE ARE PROVIDE PROFESSIONAL <br /> <span>CAR SERVICES</span>
                </h1>
              </div>
            </section>

            <section className="sec-latest">
              <div className="container">
                <div className="latest-top">
                  <div className="latest-text">
                    <h1>OUR LATEST CARS</h1>
                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Ornare vestibulum diam sit adipiscing elit adipiscing
                      elit.
                    </p>
                  </div>

                  <div className="latest-btns">
                    <button className="prev">←</button>
                    <button className="next">→</button>
                  </div>
                </div>

                <div className="latest-cards">
                  <div className="latest-card">
                    <div className="card-overlay">
                      <h2>Luxurious Auto Mobile</h2>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Ornare vestibulum diam.
                      </p>

                      <div className="hot">
                        <span>HOT SELLS</span>
                        <div className="line"></div>
                      </div>
                    </div>
                    <img src="./car1.png" alt="" />
                  </div>

                  <div className="latest-card">
                    <div className="card-overlay">
                      <h2>Luxurious Auto Mobile</h2>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Ornare vestibulum diam.
                      </p>

                      <div className="hot">
                        <span>HOT SELLS</span>
                        <div className="line"></div>
                      </div>
                    </div>
                    <img src="./car2.png" alt="" />
                  </div>

                  <div className="latest-card">
                    <div className="card-overlay">
                      <h2>Luxurious Auto Mobile</h2>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Ornare vestibulum diam.
                      </p>

                      <div className="hot">
                        <span>HOT SELLS</span>
                        <div className="line"></div>
                      </div>
                    </div>
                    <img src="./car3.png" alt="" />
                  </div>
                </div>
              </div>
            </section>

            <section className="sec-blog">
              <div className="container">
                <div className="blog-top">
                  <div className="blog-box">
                    <img src="./blog1.png" alt="" />
                    <h3>Sed ut perspiciatis</h3>
                    <p>
                      Nemo enim ipsam voluptatem quia voluptas sit rnatur aut
                      odit aut fugit, sed quia consequuntur
                    </p>
                    <button>Learn More</button>
                  </div>

                  <div className="blog-box">
                    <img src="./blog2.png" alt="" />
                    <h3>Lorem ipsum dolor</h3>
                    <p>
                      Nemo enim ipsam voluptatem quia voluptas sit rnatur aut
                      odit aut fugit, sed quia consequuntur
                    </p>
                    <button>Learn More</button>
                  </div>
                </div>

                <div className="blog-row">
                  <img src="./blog3.png" alt="" />
                  <div className="blog-text">
                    <h3>Sed ut perspiciatis unde omnis</h3>
                    <p>
                      Nemo enim ipsam voluptatem quia voluptas sit rnatur aut
                      odit aut fugit, sed quia consequuntur
                    </p>
                  </div>
                </div>

                <div className="blog-row reverse">
                  <img src="./blog4.png" alt="" />
                  <div className="blog-text">
                    <h3>Sed ut perspiciatis</h3>
                    <p>
                      Nemo enim ipsam voluptatem quia voluptas sit rnatur aut
                      odit aut fugit, sed quia consequuntur
                    </p>
                  </div>
                </div>

                <div className="blog-bottom">
                  <img src="./blog5.png" alt="" />
                  <img src="./blog6.png" alt="" />
                </div>
              </div>
            </section>
          </main>

          <footer className="footer">
            <div className="container">
              <div className="footer-top">
                <div className="footer-logo">
                  <img src="./Logo2.png" alt="" />
                </div>

                <div className="footer-links">
                  <div>
                    <h4>Mobile app</h4>
                    <a href="#">Features</a>
                    <a href="#">Live share</a>
                    <a href="#">Video record</a>
                  </div>

                  <div>
                    <h4>Community</h4>
                    <a href="#">Featured artists</a>
                    <a href="#">The Portal</a>
                    <a href="#">Live events</a>
                  </div>

                  <div>
                    <h4>Company</h4>
                    <a href="#">About us</a>
                    <a href="#">Contact us</a>
                    <a href="#">History</a>
                  </div>
                </div>

                <div className="footer-auth">
                  <button className="register">Register</button>
                  <button className="login">Log in</button>
                </div>
              </div>

              <div className="footer-line"></div>

              <div className="footer-bottom">
                <p>© Photo, Inc. 2019. We love our users!</p>

                <div className="footer-social">
                  <span>Follow us:</span>
                  <div className="icons">
                    <a href="#">f</a>
                    <a href="#">t</a>
                    <a href="#">in</a>
                    <a href="#">ig</a>
                  </div>
                </div>
              </div>
            </div>
          </footer>
        </body>
      </html>
    </>
  );
}

export default App;
