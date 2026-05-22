import "./Footer.css";

import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram
} from "react-icons/fa";

function Footer() {

    return (

        <footer className="footer">
            <div className="container">

            {/* Top Footer */}

            <div className="footer-top">

                {/* Footer Left */}

                <div className="footer-box box-1">

                    <div className="footer-logo">
                        <img
                            src="src/assets/images/footer-logo.png"
                            alt="logo"
                        />
                    </div>

                    <p>
                        We have a heap of fun piece of equipment that
                        builds down every inch of your body and form
                        body builders.
                    </p>

                    <div className="footer-contact">

                        <div className="contact-item">

                            <FaMapMarkerAlt className="footer-icon" />

                            <span>
                                GymVast, 18 East 50th Street,
                                4th Floor, New York, NY 10022
                            </span>

                        </div>

                        <div className="contact-item phone">

                            <FaPhoneAlt className="footer-icon" />

                            <h3>
                                65 094 778 622
                            </h3>

                        </div>

                    </div>

                </div>

                {/* Footer Center */}

                <div className="footer-box">

                    <h2>
                        Pages
                    </h2>

                    <div className="footer-links">

                        <ul>

                            <li><a href="#">About</a></li>
                            <li><a href="#">Schedule</a></li>
                            <li><a href="#">Pricing</a></li>
                            <li><a href="#">BMI</a></li>
                            <li><a href="#">Testimonials</a></li>

                        </ul>

                        <ul>

                            <li><a href="#">Shop</a></li>
                            <li><a href="#">Services</a></li>
                            <li><a href="#">Single Service</a></li>
                            <li><a href="#">Trainers</a></li>
                            <li><a href="#">Contact us</a></li>

                        </ul>

                    </div>

                </div>

                {/* Footer Right */}

                <div className="footer-box">

                    <h2>
                        Newsletter
                    </h2>

                    <p>
                        Subscribe to our Newsletter to be updated.
                        We promise not to spam.
                    </p>

                    <form className="newsletter-form">

                        <input
                            type="email"
                            placeholder="Your Email"
                        />

                        <button type="submit">
                            Subscribe
                        </button>

                    </form>

                </div>

            </div>

            {/* Bottom Footer */}

            <div className="footer-bottom">

                <p>
                    Copyright © 2021 GymVast.
                    All Rights Reserved
                </p>

                <div className="social-icons">

                    <a href="#">
                        <FaFacebookF />
                    </a>

                    <a href="#">
                        <FaTwitter />
                    </a>

                    <a href="#">
                        <FaLinkedinIn />
                    </a>

                    <a href="#">
                        <FaInstagram />
                    </a>

                </div>

            </div>
            </div>


        </footer>

    );
}

export default Footer;