import './gymPage.css';
import { useState } from "react";

export const GymProject = () => {
    return (
        <>
            <NavBar />
            <section id="home"><HomePage /></section>
            <section id="program"><Program /></section>
            <section id="services"><Services /></section>
            <section id="review"><Reviews /></section>
            <section id="contactUs"><ContactUs /></section>
        </>
    );
};

const NavBar = () => {

    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div className="navbar">
            <div className="nav-logo">
                <img src="./Images/Logo.png" alt="LOGO" />
            </div>

            <div className={`hamburger ${menuOpen ? 'active' : ''}`}
                onClick={() => setMenuOpen(!menuOpen)}>
                <span></span>
                <span></span>
                <span></span>
            </div>

            <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
                <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
                <a href="#program" onClick={() => setMenuOpen(false)}>Program</a>
                <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
                <a href="#review" onClick={() => setMenuOpen(false)}>Review</a>
                <a href="#contactUs" onClick={() => setMenuOpen(false)}>Contact Us</a>
            </div>
        </div>
    );
};

const HomePage = () => {
    return (
        <div className="home">
            <div className="home-text">
                <p className="tagline">BEST FITNESS IN THE TOWN</p>
                <h1>MAKE YOUR BODY SHAPE</h1>
                <p className="description">
                    Unleash your potential and embark on a journey towards a stronger,
                    fitter, and more confident you. <br />
                    Sign up for <b>"Make Your Body Shape"</b> now and witness the
                    incredible transformation your body is capable of!
                </p>
            </div>
            <div className="home-image">
                <img src="./Images/gym_1.png" alt="gym" />
            </div>
        </div>
    );
};

const Program = () => {
    return (
        <div className="program">
            {[
                { title: "Strength", text: "Embrace the essence of strength as we delve into its various dimensions — physical, mental, and emotional." },
                { title: "Physical Fitness", text: "It encompasses activities that improve health, strength, flexibility, and overall well-being." },
                { title: "Fat Lose", text: "Through workouts and expert guidance, we'll empower you to reach your goals." },
                { title: "Weight Gain", text: "Our program offers an effective approach to gaining weight sustainably." }
            ].map((item, index) => (
                <fieldset key={index}>
                    <legend>{item.title}</legend>
                    <p>{item.text}</p>
                </fieldset>
            ))}
        </div>
    );
};

const Services = () => {
    const plans = [
        {
            name: "Basic Plan",
            price: "$10",
            features: ["Smart workout plan", "At home Workout"],
        },
        {
            name: "Weekly Plan",
            price: "$15",
            features: ["PRO Gyms", "Smart workout plan", "At home Workouts"],
        },
        {
            name: "Monthly Plan",
            price: "$25",
            features: [
                "ELITE Gyms & Classes",
                "PRO Gyms",
                "Smart workout plan",
                "At home Workout",
                "Personal Training",
                "Regular Online sessions",
                "24x7 Trainer Access",
            ],
        },
    ];

    return (
        <div className="services">
            <h2>OUR PRICING PLAN</h2>
            <p>
                Our pricing plan comes with various membership tiers, each tailored to
                different preferences and fitness aspirations.
            </p>
            <div className="plan-container">
                {plans.map((plan, index) => (
                    <fieldset key={index} className="plan">
                        <h3>{plan.name}</h3>
                        <p className="price">{plan.price}</p>
                        <hr />
                        <ul>
                            {plan.features.map((feature, i) => (
                                <li key={i}>{feature}</li>
                            ))}
                        </ul>
                        <button>Join Now</button>
                    </fieldset>
                ))}
            </div>
        </div>
    );
};

const Reviews = () => {
    const feedback = [
        {
            text: "What truly sets this gym apart is their expert team of trainers — knowledgeable, approachable, and genuinely invested in helping members achieve their fitness goals.",
            author: "John Doe",
        },
        {
            text: "MyGym’s coaches are motivating and invest time to understand each athlete's strengths. They tailor workouts that push members to their personal best while maintaining safety.",
            author: "Sophia Roy",
        },
        {
            text: "The trainers here are encouraging and always available to offer guidance. They create customized workout plans that align with your personal goals.",
            author: "Jonathan Beth",
        },
    ];

    return (
        <div className="reviews">
            {feedback.map((review, index) => (
                <div key={index} className="review-card">
                    <p>{review.text}</p>
                    <span>~ {review.author}</span>
                </div>
            ))}
        </div>
    );
};

const ContactUs = () => {
    const contacts = [
        { name: "Facebook", img: "./Images/facebook.png", href: "https://www.facebook.com/share/17ECmW98yc/"},
        { name: "WhatsApp", img: "./Images/whatsapp.png", href: "https://wa.me/918866421921/"},
        { name: "Instagram", img: "./Images/Instagram.png", href: "https://www.instagram.com/_.vicky.25_"},
        { name: "Email", img: "./Images/gmail.png", href: "mailto:iamdon8898@gmail.com"},
    ];

    return (
        <div className="contact">
            {contacts.map((c, i) => (
                <a key={i} className="contact-item" href={c.href} target='_blank' rel='noreferrer'>
                    <img src={c.img} alt={c.name} />
                    <p>{c.name}</p>
                </a>
            ))}
        </div>
    );
};
