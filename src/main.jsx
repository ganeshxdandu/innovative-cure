import React from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import brandLogo from "./assets/logo.png";
import serviceHairImage from "./assets/service-hair.png";
import serviceMakeupImage from "./assets/service-makeup.png";
import serviceSkinImage from "./assets/service-skin.png";
import wigConsultationImage from "./assets/wig-consultation.png";

const interiorImage =
    "https://lh3.googleusercontent.com/p/AF1QipORxRTd2HS_E06xadP7pHkTERwVxiVPWA4hRMY-=s2073";

const serviceImages = [serviceMakeupImage, serviceHairImage, serviceSkinImage];

const services = [
    {
        label: "01 / Bridal and Party",
        title: "Makeup Artistry",
        text: "Camera-ready bridal, engagement, and party looks shaped around your face, outfit, and event schedule.",
        image: serviceImages[0],
    },
    {
        label: "02 / Hair Studio",
        title: "Hair Treatments",
        text: "Smoothening, keratin, color, spa rituals, and styling performed at dedicated illuminated mirror stations.",
        image: serviceImages[1],
    },
    {
        label: "03 / Skin Clinic",
        title: "Skin and Facials",
        text: "De-tan, hydration, brightening, facials, and advanced care for healthy skin through every season.",
        image: serviceImages[2],
    },
];

const treatments = [
    {
        name: "Laser Hair Removal",
        text: "Long-lasting smooth skin using modern technology and careful consultation.",
        icon: (
            <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M12 4L8 12H13L10 20L16 11H11L12 4Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        ),
    },
    {
        name: "Hair Smoothening",
        text: "Frizz control, shine, and shape with professional keratin and smoothing systems.",
        icon: (
            <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M5 6.5H19"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                />
                <path
                    d="M6.5 10.5L8.5 9"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                />
                <path
                    d="M9.5 12.5L11.5 11"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                />
                <path
                    d="M12.5 14.5L14.5 13"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                />
                <path
                    d="M15.5 16.5L17.5 15"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                />
            </svg>
        ),
    },
    {
        name: "De-tan and Glow",
        text: "Targeted treatments for brightness, polish, and fresh skin texture.",
        icon: (
            <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <circle
                    cx="12"
                    cy="12"
                    r="4"
                    stroke="currentColor"
                    strokeWidth="1.8"
                />
                <path
                    d="M12 2V5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                />
                <path
                    d="M12 19V22"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                />
                <path
                    d="M2 12H5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                />
                <path
                    d="M19 12H22"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                />
            </svg>
        ),
    },
    {
        name: "Party Makeup",
        text: "Polished occasion looks for festive, corporate, and family celebrations.",
        icon: (
            <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M7 4H17L15 10H9L7 4Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M12 10V20"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                />
                <path
                    d="M9 20H15"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                />
            </svg>
        ),
    },
    {
        name: "Hair Spa",
        text: "Scalp and strand nourishment for stronger, softer hair.",
        icon: (
            <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M12 21C14.4853 21 16.5 18.9853 16.5 16.5C16.5 14.0147 12 10 12 10C12 10 7.5 14.0147 7.5 16.5C7.5 18.9853 9.51472 21 12 21Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M12 10V6"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                />
            </svg>
        ),
    },
    {
        name: "Manicure and Pedicure",
        text: "Relaxing hand and foot care with clean finishing details.",
        icon: (
            <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M7 20V14.5L10 10.5L13 14.5V20"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M17 20V15.5L13.5 11"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        ),
    },
    {
        name: "Body Massage",
        text: "Restorative massage sessions for relaxation and recovery.",
        icon: (
            <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M7 10C7 7.79086 8.79086 6 11 6H13C15.2091 6 17 7.79086 17 10V14H7V10Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M5 18H19"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                />
            </svg>
        ),
    },
    {
        name: "Hair Colour",
        text: "Highlights, global color, and dimensional tones with salon-grade products.",
        icon: (
            <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M12 3C9.79086 3 8 4.79086 8 7C8 9.20914 12 13 12 13C12 13 16 9.20914 16 7C16 4.79086 14.2091 3 12 3Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M12 13V21"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                />
            </svg>
        ),
    },
];

const pamperItems = [
    "Full body massage",
    "Body polishing",
    "Hair styling",
    "Pedicure and manicure",
    "Skin hydration treatment",
    "Custom add-ons",
];

const reviews = [
    {
        quote: "The bridal makeup was flawless. The team listened carefully, worked calmly, and made the whole morning feel easy.",
        name: "Priya Sharma",
        role: "Bride, Lucknow",
        stars: 5,
    },
    {
        quote: "The hair smoothening lasted beautifully. The clinic feels premium, bright, and very well maintained.",
        name: "Rohan Verma",
        role: "Regular client",
        stars: 5,
    },
    {
        quote: "My wig consultation was handled with privacy and kindness. I felt seen, respected, and confident again.",
        name: "Meera Singh",
        role: "Consultation client",
        stars: 5,
    },
    {
        quote: "I've tried many salons in Lucknow but none match the hygiene and professionalism here. The laser treatment was painless and effective.",
        name: "Anita Gupta",
        role: "Laser client",
        stars: 5,
    },
    {
        quote: "The Self-Care Sunday package was the perfect weekend reset. Massage, facial, and styling all in one visit. Absolutely loved it.",
        name: "Kavita Rastogi",
        role: "Sunday pamper client",
        stars: 5,
    },
    {
        quote: "Got my hair coloured for the first time and the team made sure I was comfortable with every step. The result was gorgeous.",
        name: "Sneha Tripathi",
        role: "Hair colour client",
        stars: 5,
    },
];

const transformations = [
    {
        url: "https://res.cloudinary.com/dkf90tqvc/image/upload/q_auto,f_auto/v1779708704/336c73ac-10e2-4eef-88ff-c38ba25f43cc_umv5fx.png",
        title: "Advanced Acne Therapy",
        category: "Skin Care"
    },
    {
        url: "https://res.cloudinary.com/dkf90tqvc/image/upload/q_auto,f_auto/v1779708518/18962a44-5fdc-48e7-bf76-f4c5e54ed4b2_fwlcfg.png",
        title: "Hair Regrowth Clinic",
        category: "Hair Care"
    },
    {
        url: "https://res.cloudinary.com/dkf90tqvc/image/upload/q_auto,f_auto/v1779708528/fd6d7c19-3567-40f7-99b8-f1e9455be54a_u3cgdg.png",
        title: "Laser Skin Resurfacing",
        category: "Laser Clinic"
    },
    {
        url: "https://res.cloudinary.com/dkf90tqvc/image/upload/q_auto,f_auto/v1779708615/f975e490-ddc1-4b7b-8d20-d969800f4606_gylhkw.png",
        title: "Custom Hair Wig System",
        category: "Wig Artistry"
    },
    {
        url: "https://res.cloudinary.com/dkf90tqvc/image/upload/q_auto,f_auto/v1779709050/88f3aca2-c76a-4820-b785-07d12480b610_m2zf21.png",
        title: "Medi-Facial Deep Glow",
        category: "Skin Care"
    },
    {
        url: "https://res.cloudinary.com/dkf90tqvc/image/upload/q_auto,f_auto/v1779709007/61a8c4fa-e8da-46d3-a000-3a8a456774fb_jl1pzz.png",
        title: "Royal Bridal Makeover",
        category: "Makeup Artistry"
    },
    {
        url: "https://res.cloudinary.com/dkf90tqvc/image/upload/q_auto,f_auto/v1779708857/e774ae5f-3a8b-4a14-9a90-7f478b536ece_in8oib.png",
        title: "Scalp Micropigmentation",
        category: "Hair Care"
    },
    {
        url: "https://res.cloudinary.com/dkf90tqvc/image/upload/q_auto,f_auto/v1779708781/e22ec66b-2d2b-469e-8ef0-9ebd88cd9e43_l4nawz.png",
        title: "Non-Surgical Replacement",
        category: "Wig Artistry"
    }
];

function App() {
    const carouselRef = React.useRef(null);

    const scrollTrack = (ref, direction) => {
        const track = ref.current;
        if (!track) return;

        const slide = track.querySelector(".carousel-slide");
        const gap = 20;
        const step = slide
            ? Math.round(slide.getBoundingClientRect().width + gap)
            : Math.round(track.clientWidth * 0.9);

        const maxLeft = track.scrollWidth - track.clientWidth;
        const target = Math.max(
            0,
            Math.min(maxLeft, track.scrollLeft + direction * step),
        );

        if (track.scrollTo) {
            track.scrollTo({ left: target, behavior: "smooth" });
        } else if (track.scrollBy) {
            track.scrollBy({ left: direction * step, behavior: "smooth" });
        } else {
            track.scrollLeft = target;
        }
    };

    React.useEffect(() => {
        const toggleHandler = () => {
            const nav = document.querySelector(".nav-links");
            const toggle = document.querySelector(".nav-toggle i");
            if (!nav) return;
            const isOpen = nav.classList.toggle("open");
            if (toggle)
                toggle.className = isOpen ? "ri-close-line" : "ri-menu-line";
            // set aria-expanded on button
            const btn = document.querySelector(".nav-toggle");
            if (btn)
                btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
        };

        const closeHandler = () => {
            const nav = document.querySelector(".nav-links");
            const toggle = document.querySelector(".nav-toggle i");
            if (!nav) return;
            nav.classList.remove("open");
            if (toggle) toggle.className = "ri-menu-line";
            const btn = document.querySelector(".nav-toggle");
            if (btn) btn.setAttribute("aria-expanded", "false");
        };

        window.addEventListener("toggleMenu", toggleHandler);
        window.addEventListener("closeMenu", closeHandler);
        // close on resize to desktop
        const resizeHandler = () => {
            if (window.innerWidth > 760) closeHandler();
        };
        window.addEventListener("resize", resizeHandler);

        return () => {
            window.removeEventListener("toggleMenu", toggleHandler);
            window.removeEventListener("closeMenu", closeHandler);
            window.removeEventListener("resize", resizeHandler);
        };
    }, []);

    return (
        <>
            <header className="site-nav">
                <a
                    className="brand"
                    href="#top"
                    aria-label="Innovative Cure home"
                >
                    <img src={brandLogo} alt="Innovative Cure since 2010" />
                </a>
                <button
                    className="nav-toggle"
                    aria-label="Toggle navigation"
                    aria-expanded="false"
                    onClick={() => {
                        const evt = new CustomEvent("toggleMenu");
                        window.dispatchEvent(evt);
                    }}
                >
                    <i className="ri-menu-line" aria-hidden="true"></i>
                </button>
                <nav className="nav-links" aria-label="Primary navigation">
                    <a
                        href="#services"
                        onClick={() =>
                            window.dispatchEvent(new CustomEvent("closeMenu"))
                        }
                    >
                        Services
                    </a>
                    <a
                        href="#selfcare"
                        onClick={() =>
                            window.dispatchEvent(new CustomEvent("closeMenu"))
                        }
                    >
                        Self-Care Sunday
                    </a>
                    <a
                        href="#treatments"
                        onClick={() =>
                            window.dispatchEvent(new CustomEvent("closeMenu"))
                        }
                    >
                        Treatments
                    </a>
                    <a
                        href="#transformations"
                        onClick={() =>
                            window.dispatchEvent(new CustomEvent("closeMenu"))
                        }
                    >
                        Transformations
                    </a>
                    <a
                        className="nav-cta-mobile"
                        href="#book"
                        onClick={() =>
                            window.dispatchEvent(new CustomEvent("closeMenu"))
                        }
                    >
                        <i className="ri-calendar-line" aria-hidden="true"></i>
                        Request Appointment
                    </a>
                </nav>
                <a className="nav-cta" href="#book">
                    <i className="ri-calendar-line" aria-hidden="true"></i>
                    Request Appointment
                </a>
            </header>

            <main id="top">
                <section className="hero">
                    <div className="hero-copy">
                        <p className="eyebrow">
                            Dr. Priti Kharbanda's Hair and Skin Clinic
                        </p>
                        <h1>Premium hair and skin care in Lucknow.</h1>
                        <p className="hero-lede">
                            A premium Lucknow clinic for hair, skin, makeup,
                            wellness, and compassionate wig consultations,
                            designed around comfort, precision, and visible
                            confidence.
                        </p>
                        <div className="hero-actions">
                            <a className="button button-primary" href="#book">
                                Request Appointment
                            </a>
                            <a
                                className="button button-secondary"
                                href="#selfcare"
                            >
                                View Sunday Offer
                            </a>
                        </div>
                        <div
                            className="hero-stats"
                            aria-label="Clinic highlights"
                        >
                            <span>
                                <strong>500+</strong>
                                happy clients
                            </span>
                            <span>
                                <strong>4.9</strong>
                                review score
                            </span>
                            <span>
                                <strong>2</strong>
                                Lucknow branches
                            </span>
                        </div>
                    </div>

                    <div
                        className="hero-visual"
                        aria-label="Innovative Cure interior inspired hero"
                    >
                        <img
                            src={interiorImage}
                            alt="Innovative Cure salon interior with mirror stations"
                        />
                    </div>
                </section>

                <section className="ticker" aria-label="Featured services">
                    <div className="ticker-track">
                        {[...Array(2)].map((_, setIdx) =>
                            [
                                "Bridal makeup",
                                "Hair smoothening",
                                "Skin hydration",
                                "Wigs for cancer patients",
                                "Body polishing",
                                "Laser care",
                                "Hair styling",
                                "Self-Care Sunday",
                            ].map((item) => (
                                <React.Fragment key={`${item}-${setIdx}`}>
                                    <span>{item}</span>
                                    <i className="ri-sparkling-2-fill ticker-sep" aria-hidden="true"></i>
                                </React.Fragment>
                            ))
                        )}
                    </div>
                </section>

                <section className="about section-band">
                    <div className="section-media">
                        <img
                            src={interiorImage}
                            alt="Illuminated styling stations at Innovative Cure"
                        />
                    </div>
                    <div className="section-copy">
                        <p className="eyebrow">Inside the clinic</p>
                        <h2>
                            A bright salon experience with calm professional
                            care.
                        </h2>
                        <p>
                            The updated site draws directly from the clinic
                            interior: glowing mirror arches, polished gold
                            details, dark navy seating, clean white walls, and
                            violet-blue floor lighting. The result feels
                            recognizably Innovative Cure from the first screen.
                        </p>
                        <div className="feature-grid">
                            <span>Premium hygienic rooms</span>
                            <span>International technology</span>
                            <span>Certified professionals</span>
                            <span>Personalized service plans</span>
                        </div>
                    </div>
                </section>

                <section className="services" id="services">
                    <div className="section-heading">
                        <p className="eyebrow">What we offer</p>
                        <h2>
                            Core services for occasions, routines, and visible
                            confidence.
                        </h2>
                        <p>
                            Each service is planned around your goal, schedule,
                            and comfort, from bridal looks to recurring hair and
                            skin maintenance.
                        </p>
                    </div>
                    <div className="service-grid">
                        {services.map((service) => (
                            <article
                                className="service-card"
                                key={service.title}
                            >
                                <img src={service.image} alt="" />
                                <div>
                                    <p>{service.label}</p>
                                    <h3>{service.title}</h3>
                                    <span>{service.text}</span>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="selfcare" id="selfcare">
                    <div>
                        <p className="eyebrow">Every Sunday</p>
                        <h2>Customize your 3 hour pamper session.</h2>
                        <p>
                            Inspired by the wall offer in the clinic interior,
                            Self-Care Sunday is built for flexible combinations
                            across massage, polish, styling, hands, feet, and
                            hydration.
                        </p>
                        <a className="button button-primary" href="#book">
                            Book Your Sunday
                        </a>
                    </div>
                    <div className="pamper-board">
                        {pamperItems.map((item) => (
                            <span key={item}>{item}</span>
                        ))}
                    </div>
                </section>

                <section className="treatments" id="treatments">
                    <div className="section-heading">
                        <p className="eyebrow">Treatment menu</p>
                        <h2>
                            Focused treatments across hair, skin, and wellness.
                        </h2>
                        <p>
                            Choose a single treatment or combine services into a
                            guided visit with the team. Consultations help match
                            the right option to your skin, hair, and event
                            needs.
                        </p>
                    </div>
                    <div className="treatment-grid">
                        {treatments.map(({ name, text, icon }) => (
                            <article className="treatment-card" key={name}>
                                <span
                                    className="treatment-icon"
                                    aria-hidden="true"
                                >
                                    {icon}
                                </span>
                                <h3>{name}</h3>
                                <p>{text}</p>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="wigs">
                    <div>
                        <p className="eyebrow">A special initiative</p>
                        <h2>
                            Wigs for cancer patients, handled with privacy and
                            care.
                        </h2>
                        <p>
                            Natural-looking wig consultations are available for
                            clients undergoing treatment. The team helps with
                            fit, comfort, styling, and confidence in a calm
                            private setting.
                        </p>
                        <p>
                            The process is discreet and supportive, with
                            attention to softness, natural movement, and a look
                            that feels personal rather than clinical.
                        </p>
                    </div>
                    <img
                        src={wigConsultationImage}
                        alt="Private wig consultation setup with a natural wig on a stand"
                    />
                </section>

                <section className="reviews" id="reviews">
                    <div className="section-heading reviews-heading">
                        <p className="eyebrow">Client reviews</p>
                        <h2>Warm words from people who visited.</h2>
                        <p>
                            Clients mention the same things again and again:
                            careful listening, clean spaces, polished results,
                            and a team that keeps the experience relaxed.
                        </p>
                    </div>
                    <div className="review-marquee">
                        <div className="review-marquee-track">
                            {[...reviews, ...reviews].map((review, idx) => (
                                <article className="review-card" key={`${review.name}-${idx}`}>
                                    <div className="review-quote-icon" aria-hidden="true">
                                        <i className="ri-double-quotes-l"></i>
                                    </div>
                                    <div className="review-stars" aria-label={`${review.stars} out of 5 stars`}>
                                        {Array.from({ length: review.stars }).map((_, i) => (
                                            <i className="ri-star-fill" key={i}></i>
                                        ))}
                                    </div>
                                    <p className="review-text">{review.quote}</p>
                                    <div className="review-author">
                                        <span className="review-avatar" aria-hidden="true">
                                            {review.name.split(" ").map(n => n[0]).join("")}
                                        </span>
                                        <div>
                                            <strong>{review.name}</strong>
                                            <span>{review.role}</span>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="transformations" id="transformations">
                    <div className="section-heading transformations-heading">
                        <div>
                            <p className="eyebrow">Before & After</p>
                            <h2>Transformations</h2>
                            <p>
                                Real client transformations across hair, skin,
                                makeup, and wigs.
                            </p>
                        </div>
                        <div className="carousel-controls">
                            <button
                                type="button"
                                className="carousel-button"
                                onClick={() => scrollTrack(carouselRef, -1)}
                                aria-label="Previous slide"
                            >
                                <i
                                    className="ri-arrow-left-s-line"
                                    aria-hidden="true"
                                />
                            </button>
                            <button
                                type="button"
                                className="carousel-button"
                                onClick={() => scrollTrack(carouselRef, 1)}
                                aria-label="Next slide"
                            >
                                <i
                                    className="ri-arrow-right-s-line"
                                    aria-hidden="true"
                                />
                            </button>
                        </div>
                    </div>
                    <div className="transformation-carousel">
                        <div
                            className="carousel-track"
                            ref={carouselRef}
                            aria-label="Transformation image slider"
                        >
                            {transformations.map((item, index) => (
                                <article className="carousel-slide" key={index}>
                                    <div className="transformation-image">
                                        <img src={item.url} alt={item.title} loading="lazy" />
                                        <div className="transformation-overlay" />
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="book" id="book">
                    <div>
                        <p className="eyebrow">Reserve your spot</p>
                        <h2>Book your session at Innovative Cure.</h2>
                        <p>
                            Visit the Hazratganj or Gomti Nagar branch in
                            Lucknow. Walk-ins are welcome, and appointments are
                            preferred for bridal, skin, hair, and wig
                            consultations.
                        </p>
                        <div className="booking-actions">
                            <a
                                className="button button-primary"
                                href="tel:+919335249050"
                                aria-label="Call +91 93352 49050"
                            >
                                <i
                                    className="ri-phone-line"
                                    aria-hidden="true"
                                />
                                Call +91 93352 49050
                            </a>
                            <a
                                className="button button-secondary"
                                href="https://wa.me/919335249050"
                                target="_blank"
                                rel="noreferrer noopener"
                                aria-label="Chat on WhatsApp"
                            >
                                <i
                                    className="ri-whatsapp-line"
                                    aria-hidden="true"
                                />
                                WhatsApp
                            </a>
                        </div>
                    </div>
                    <form
                        className="booking-form"
                        onSubmit={(event) => event.preventDefault()}
                    >
                        <label>
                            Name
                            <input type="text" placeholder="Full name" />
                        </label>
                        <label>
                            Phone
                            <input type="tel" placeholder="+91 XXXXX XXXXX" />
                        </label>
                        <label>
                            Service
                            <select defaultValue="">
                                <option value="" disabled>
                                    Choose a service
                                </option>
                                <option>Bridal Makeup</option>
                                <option>Hair Smoothening</option>
                                <option>Skin and Facials</option>
                                <option>Self-Care Sunday</option>
                                <option>Wig Consultation</option>
                            </select>
                        </label>
                        <label>
                            Branch
                            <select defaultValue="Hazratganj">
                                <option>Hazratganj</option>
                                <option>Gomti Nagar</option>
                            </select>
                        </label>
                        <button type="submit">Request Appointment</button>
                    </form>
                </section>
            </main>

            <footer className="site-footer">
                <div className="footer-main">
                    <div className="footer-brand-panel">
                        <a
                            className="footer-brand"
                            href="#top"
                            aria-label="Innovative Cure home"
                        >
                            <img
                                src={brandLogo}
                                alt="Innovative Cure since 2010"
                            />
                        </a>
                        <p>
                            A professional hair, skin, makeup, wellness, and wig
                            consultation clinic in Lucknow led by Dr. Priti
                            Kharbanda.
                        </p>
                        <div
                            className="footer-badges"
                            aria-label="Clinic highlights"
                        >
                            <span>Hair and Skin Clinic</span>
                            <span>Men and Women</span>
                            <span>Open 7 Days</span>
                        </div>
                        <div className="footer-socials" aria-label="Social media profiles">
                            <a
                                href="https://www.instagram.com/innovativecure/"
                                target="_blank"
                                rel="noreferrer noopener"
                                className="footer-social-link"
                                aria-label="Instagram"
                            >
                                <i className="ri-instagram-line" aria-hidden="true" />
                            </a>
                            <a
                                href="https://www.facebook.com/innovativecure/"
                                target="_blank"
                                rel="noreferrer noopener"
                                className="footer-social-link"
                                aria-label="Facebook"
                            >
                                <i className="ri-facebook-box-line" aria-hidden="true" />
                            </a>
                            <a
                                href="https://wa.me/919335249050"
                                target="_blank"
                                rel="noreferrer noopener"
                                className="footer-social-link"
                                aria-label="WhatsApp"
                            >
                                <i className="ri-whatsapp-line" aria-hidden="true" />
                            </a>
                            <a
                                href="https://www.youtube.com/"
                                target="_blank"
                                rel="noreferrer noopener"
                                className="footer-social-link"
                                aria-label="YouTube"
                            >
                                <i className="ri-youtube-line" aria-hidden="true" />
                            </a>
                        </div>
                    </div>

                    <div className="footer-map-card">
                        <iframe
                            title="Innovative Cure location on Google Maps"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7119.227698329914!2d80.94846799999999!3d26.8522317!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfd1c498ef22f%3A0x85c0bf5d60eeae74!2sInnovative%20Cure!5e0!3m2!1sen!2sin!4v1779694064845!5m2!1sen!2sin"
                            width="600"
                            height="450"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </div>

                <div className="footer-grid">
                    <div className="footer-column">
                        <h3>Visit Us</h3>
                        <p>Innovative Cure, Lucknow</p>
                        <p>Hazratganj and Gomti Nagar branches</p>
                        <a href="https://www.google.com/maps/search/?api=1&query=Innovative%20Cure%20Lucknow">
                            Open in Google Maps
                        </a>
                    </div>

                    <div className="footer-column">
                        <h3>Clinic Hours</h3>
                        <p>Monday to Sunday</p>
                        <p>Appointments preferred</p>
                        <p>Walk-ins welcome based on availability</p>
                    </div>

                    <div className="footer-column">
                        <h3>Services</h3>
                        <a href="#services">Makeup Artistry</a>
                        <a href="#services">Hair Treatments</a>
                        <a href="#treatments">Skin and Laser Care</a>
                        <a href="#selfcare">Self-Care Sunday</a>
                        <a href="#book">Wig Consultation</a>
                    </div>

                    <div className="footer-column">
                        <h3>Book a Visit</h3>
                        <p>
                            Share your preferred service, branch, and timing so
                            the team can guide you.
                        </p>
                        <a className="footer-cta" href="#book">
                            Request Appointment
                        </a>
                    </div>
                </div>

                <div className="footer-bottom">
                    <span>© 2026 Innovative Cure. All rights reserved.</span>
                    <span>Hair and Skin Clinic for Men and Women, Lucknow</span>
                </div>
            </footer>
        </>
    );
}

createRoot(document.getElementById("root")).render(<App />);
