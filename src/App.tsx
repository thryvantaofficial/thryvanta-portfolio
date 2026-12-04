
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa6";

import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Code2,
  ShoppingBag,
  PanelsTopLeft,
  MonitorSmartphone,
  Layout,
  Layers,
  Sparkles,
  Mail,
  BriefcaseBusiness,
  Check,
  Zap,
} from "lucide-react";
import "./App.css";

const services = [
  {
    number: "01",
    icon: Code2,
    title: "Website Development",
    description:
      "Modern, high-performing websites designed to give your business a strong digital presence.",
  },
  {
    number: "02",
    icon: ShoppingBag,
    title: "E-commerce Solutions",
    description:
      "Online shopping experiences that make browsing, purchasing and managing products simple.",
  },
  {
    number: "03",
    icon: PanelsTopLeft,
    title: "UI/UX Designing",
    description:
      "Clean, thoughtful interfaces that make every digital interaction feel effortless.",
  },
  {
    number: "04",
    icon: MonitorSmartphone,
    title: "Business Websites",
    description:
      "Professional websites that communicate your brand and help customers connect with you.",
  },
  {
    number: "05",
    icon: Layout,
    title: "Portfolio Websites",
    description:
      "Personal and professional portfolios that present your work with clarity and style.",
  },
  {
    number: "06",
    icon: Layers,
    title: "Landing Pages",
    description:
      "Focused, engaging landing pages built around your message and business goals.",
  },
];

const process = [
  {
    number: "01",
    title: "Discover",
    description: "We understand your business, goals and requirements.",
  },
  {
    number: "02",
    title: "Design",
    description: "We plan the structure and create a user-friendly design.",
  },
  {
    number: "03",
    title: "Develop",
    description: "We turn the approved design into a working website.",
  },
  {
    number: "04",
    title: "Deliver",
    description: "We test, launch and hand over your finished website.",
  },
];

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Worked Projects", href: "#projects" },
  { label: "Process", href: "#process" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
};

const servicePricing = [
  {
    title: "Website Development",
    subtitle: "Modern websites built for your business",
    plans: [
      {
        name: "Advanced Website",
        price: "₹9,999 onwards",
        features: [
          "Custom website requirements",
          "Advanced interactive features",
          "Dynamic content where required",
          "Database or backend integration if scoped",
          "Custom forms and functionality",
          "Individual project quotation",
        ],
      },
      {
        name: "Website Maintenance",
        price: "From ₹799/month",
        features: [
          "Basic: ₹799/month – monthly health checks and minor updates",
          "Standard: ₹1,499/month – backups, monitoring and priority email support",
          "Premium: ₹2,499/month – weekly backups and priority technical support",
        ],
      },
    ],
    addons: [
      "Extra webpage – ₹700",
      "Contact form – ₹500",
      "WhatsApp integration – ₹500",
      "Google Maps – ₹300",
      "Image gallery – ₹500",
      "Basic SEO – ₹999",
      "Speed optimization – ₹999",
      "Website deployment – ₹799",
      "Content updates – ₹499 onwards",
      "Website redesign – ₹3,999 onwards",
    ],
  },
  {
    title: "E-commerce Solutions",
    subtitle: "Complete online store solutions",
    plans: [
      {
        name: "E-commerce Website",
        price: "₹12,999 onwards",
        features: [
          "Product catalogue and product pages",
          "Shopping cart and checkout",
          "Basic order flow",
        ],
      },
    ],
    addons: [
      "Product listing (20 products) – ₹999",
      "Shopping cart – ₹1,499",
      "Payment gateway – ₹1,999 onwards",
      "Order management – ₹1,499 onwards",
      "Additional 20 product uploads – ₹499",
    ],
    note: "Payment gateways, inventory systems and advanced integrations are separately estimated.",
  },
  {
    title: "UI/UX Designing",
    subtitle: "Creative designs for digital experiences",
    plans: [
      {
        name: "Design Services",
        price: "Starting at ₹299",
        features: [
          "Basic logo design – ₹999",
          "Website UI design – ₹1,999 onwards",
          "Landing page UI – ₹1,499",
          "Website redesign UI – ₹1,999 onwards",
          "Social media post – ₹299/post",
          "Business banner – ₹499",
          "Digital business card – ₹499",
        ],
      },
    ],
  },
  {
    title: "Business Websites",
    subtitle: "Professional websites for businesses",
    plans: [
      {
        name: "Basic Business Website",
        price: "₹5,000",
        features: [
          "Up to 5 pages",
          "Home, About, Services, Gallery and Contact",
          "Business information and service descriptions",
          "WhatsApp and Google Maps integration",
          "Contact form",
          "Mobile responsive design",
          "Basic SEO setup",
        ],
      },
      {
        name: "Professional Business Website",
        price: "₹7,999",
        features: [
          "Up to 8 pages",
          "Custom UI/UX design",
          "Advanced layouts and animations",
          "Service/product showcase",
          "Forms and integrations",
          "Basic SEO",
          "Responsive design",
        ],
      },
    ],
  },
  {
    title: "Portfolio Websites",
    subtitle: "Showcase your work and personal brand",
    plans: [
      {
        name: "Custom Portfolio",
        price: "Custom Quote",
        features: [
          "Personalised portfolio design",
          "Project showcase",
          "About and contact sections",
          "Responsive layout",
        ],
      },
    ],
  },
  {
    title: "Landing Page Development",
    subtitle: "Focused pages for products and campaigns",
    plans: [
      {
        name: "Landing Page",
        price: "Custom Quote",
        features: [
          "Custom landing page layout",
          "Responsive design",
          "Call-to-action sections",
          "Contact or enquiry integration",
        ],
      },
      {
        name: "Landing Page UI Design",
        price: "₹1,499",
        features: [
          "Single-page website UI layout design",
        ],
      },
    ],
  },
];

function App() {
  const [selectedService, setSelectedService] = useState<
  (typeof servicePricing)[number] | null
>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      {/* NAVBAR */}
      <header className="navbar">
        <a
          href="#home"
          className="brand"
          aria-label="Thryvanta Technologies home"
          onClick={() => setMenuOpen(false)}
        >
          <img src="/thryvanta-logo.jpeg" alt="Thryvanta Technologies logo" />
          <span>
            THRYVANTA
            <small>TECHNOLOGIES</small>
          </span>
        </a>

        <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="nav-contact mobile-contact"
            onClick={() => setMenuOpen(false)}
          >
            Let's Talk <ArrowUpRight size={16} />
          </a>
        </nav>

        <a href="#contact" className="nav-contact desktop-contact">
          Let's Talk <ArrowUpRight size={16} />
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* HERO */}
      <section className="hero section-padding" id="home">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />

        <div className="hero-content">
          <motion.div
            className="eyebrow"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="status-dot" />
            YOUR DIGITAL JOURNEY STARTS HERE
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            We Build Digital
            <br />
            Experiences That
            <br />
            <span className="gradient-text">Drive Growth.</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            We help businesses grow through thoughtful design, modern websites
            and digital solutions built around their goals.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
          >
            <a href="#projects" className="button-primary">
              Explore Our Work <ArrowUpRight size={18} />
            </a>
            <a href="#services" className="button-secondary">
              Discover Services <ArrowRight size={17} />
            </a>
          </motion.div>

          <motion.div
            className="hero-note"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <Sparkles size={16} />
            <span>Creative thinking. Meaningful technology.</span>
          </motion.div>
        </div>

        <motion.div
  className="hero-visual"
  initial={{ opacity: 0, scale: 0.85, x: 30 }}
  animate={{ opacity: 1, scale: 1, x: 0 }}
  transition={{ duration: 1, delay: 0.25 }}
>
  <div className="hero-logo-stage">
    <motion.div
      className="logo-orbit"
      animate={{ rotate: 360 }}
      transition={{
        duration: 25,
        repeat: Infinity,
        ease: "linear",
      }}
    />

    <motion.div
      className="hero-logo-main"
      animate={{
        y: [0, -12, 0],
        scale: [1, 1.025, 1],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <div className="logo-aura" />
      <img
        src="/thryvanta-logo.jpeg"
        alt="Thryvanta Technologies"
      />
    </motion.div>
  </div>
</motion.div>

        <div className="hero-bottom-label">
          <span>DESIGN</span><i />
          <span>DEVELOP</span><i />
          <span>DELIVER</span>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about section-padding" id="about">
        <motion.div
          className="section-heading"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <span className="section-tag">WHO WE ARE</span>
          <h2>
            Technology with a
            <br />
            <span className="gradient-text">purpose behind it.</span>
          </h2>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-copy"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="about-lead">
              We are Thryvanta Technologies — a digital solutions agency
              focused on helping businesses establish and strengthen their
              online presence.
            </p>
            <p>
              From business websites to e-commerce experiences, we combine
              creativity, thoughtful design and modern web technologies to
              create solutions that work for people and businesses.
            </p>
            <a href="#contact" className="text-link">
              Let's build something together <ArrowUpRight size={17} />
            </a>
          </motion.div>

          <motion.div
            className="about-highlight"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="highlight-glow" />
            <span className="highlight-symbol"><Sparkles size={25} /></span>
            <h3>Thrive Through Technology.</h3>
            <p>
              Every idea deserves a digital experience that brings it to life.
            </p>
            <span className="highlight-line" />
            <small>OUR APPROACH</small>
          </motion.div>
        </div>
      </section>
       

<AnimatePresence>
  {selectedService && (
    <motion.div
      className="pricing-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setSelectedService(null)}
    >
      <motion.div
        className="pricing-modal"
        initial={{ opacity: 0, y: 35, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 25, scale: 0.95 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="pricing-close"
          onClick={() => setSelectedService(null)}
          aria-label="Close pricing"
        >
          <X size={22} />
        </button>

        <span className="section-tag">THRYVANTA PRICING</span>
        <h2>{selectedService.title}</h2>
        <p>{selectedService.subtitle}</p>

        <div className="pricing-plans">
          {selectedService.plans.map((plan) => (
            <div className="pricing-plan" key={plan.name}>
              <h3>{plan.name}</h3>
              <h2 className="pricing-amount">{plan.price}</h2>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <Check size={17} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {selectedService.addons && (
          <div className="pricing-addons">
            <h3>Additional Services</h3>
            <ul>
              {selectedService.addons.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {selectedService.note && (
          <p className="pricing-note">{selectedService.note}</p>
        )}

        <a
          className="button-primary pricing-enquire"
          href={`https://wa.me/918489184898?text=${encodeURIComponent(
            `Hi Thryvanta Technologies! I am interested in ${selectedService.title}. Please share more details.`
          )}`}
          target="_blank"
          rel="noreferrer"
        >
          Enquire on WhatsApp <ArrowUpRight size={18} />
        </a>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>


      {/* SERVICES */}
      <section className="services section-padding" id="services">
        <motion.div
          className="section-heading centered-heading"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <span className="section-tag">WHAT WE DO</span>
          <h2>
            Digital services for
            <br />
            <span className="gradient-text">growing ambitions.</span>
          </h2>
          <p>
            Practical digital solutions to help your business move forward.
          </p>
        </motion.div>

        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                className="service-card"
                key={service.number}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: index * 0.07 }}
                whileHover={{ y: -8 }}
                onClick={() => {
  const pricing = servicePricing.find(
    (item) => item.title === service.title
  );
  if (pricing) setSelectedService(pricing);
}}
role="button"
tabIndex={0}
onKeyDown={(e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();

    const pricing = servicePricing.find(
      (item) => item.title === service.title
    );

    if (pricing) setSelectedService(pricing);
  }
}}
              >
                <div className="service-card-top">
                  <span className="service-icon"><Icon size={23} /></span>
                  <span className="service-number">{service.number}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="service-card-line" />
              </motion.article>
            );
          })}
        </div>
      </section>
        {/* SERVICE PRICING POPUP */}
<AnimatePresence>
  {selectedService && (
    <motion.div
      className="pricing-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setSelectedService(null)}
    >
      <motion.div
        className="pricing-modal"
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.95 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="pricing-close"
          onClick={() => setSelectedService(null)}
          aria-label="Close pricing"
        >
          <X size={22} />
        </button>

        <span className="section-tag">OUR PRICING</span>

        <h2>{selectedService.title}</h2>

        <p className="pricing-subtitle">
          Explore our pricing and choose what works best for your business.
        </p>

        <p className="pricing-subtitle">
  {selectedService.subtitle}
</p>

<div className="pricing-list">
  {selectedService.plans.map((plan, index) => (
    <div className="pricing-plan" key={index}>
      <div className="pricing-plan-header">
        <h3>{plan.name}</h3>
        <strong>{plan.price}</strong>
      </div>

      <ul>
        {plan.features.map((feature, featureIndex) => (
          <li key={featureIndex}>
            <Check size={15} />
            {feature}
          </li>
        ))}
      </ul>
    </div>
  ))}
</div>

{selectedService.addons && selectedService.addons.length > 0 && (
  <div className="pricing-addons">
    <h3>Additional Services</h3>
    {selectedService.addons.map((addon, index) => (
      <p key={index}>{addon}</p>
    ))}
  </div>
)}

{selectedService.note && (
  <p className="pricing-note">{selectedService.note}</p>
)}

        <a
          href="#contact"
          className="pricing-contact"
          onClick={() => setSelectedService(null)}
        >
          Enquire Now <ArrowUpRight size={17} />
        </a>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>
      {/* WORKED PROJECTS */}
      <section className="projects section-padding" id="projects">
        <motion.div
          className="projects-heading"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div>
            <span className="section-tag">OUR EXPERIENCE</span>
            <h2>
              Our Worked
              <br />
              <span className="gradient-text">Projects.</span>
            </h2>
          </div>
          <p>
            A look at the work we've done, turning ideas into practical digital
            experiences.
          </p>
        </motion.div>

        <motion.article
          className="project-card"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          whileHover={{ y: -5 }}
        >
          <div className="project-preview">
            <div className="browser-bar">
              <div className="browser-dots"><i /><i /><i /></div>
              <span>aahaafresh.com</span>
              <span className="browser-lock">●</span>
            </div>
            <div className="store-preview">
              <div className="store-nav">
  <img
    src="/logo.png"
    alt="Aahaa Fresh Homecare"
    className="aahaa-project-logo"
  />
  <span>HOME　 PRODUCTS　 ABOUT</span>
</div>
              <div className="store-hero">
                <div className="store-copy">
                  <small>A FRESHER WAY TO CARE</small>
                  <h3>Clean living.<br />Fresh beginnings.</h3>
                  <span className="store-button">EXPLORE PRODUCTS</span>
                </div>
                <div className="product-art">
                  <div className="product-bottle bottle-one"><span>FRESH</span></div>
                  <div className="product-bottle bottle-two"><span>CARE</span></div>
                  <div className="product-bottle bottle-three"><span>CLEAN</span></div>
                  <div className="product-platform" />
                </div>
              </div>
              <div className="store-bottom">
                <span>EVERYDAY HOMECARE</span>
                <span>QUALITY · CARE · FRESHNESS</span>
              </div>
            </div>
            <div className="preview-glow" />
          </div>

          <div className="project-info">
            <div className="project-meta">
              <span className="project-status"><i /> COMPLETED PROJECT</span>
              <span className="project-category">E-COMMERCE WEBSITE</span>
            </div>
            <h3>Aahaa Fresh Homecare</h3>
            <p>
              An online homecare shopping experience with product browsing,
              customer accounts, cart, checkout, order management and an
              administrative dashboard.
            </p>
            <div className="project-tech">
              <span>React</span>
              <span>TypeScript</span>
              <span>Supabase</span>
            </div>
            <a
              className="project-link"
              href="mailto:thryvantaofficial@gmail.com?subject=Aahaa%20Fresh%20Homecare%20Project"
            >
              Discuss a similar project <ArrowUpRight size={17} />
            </a>
          </div>
        </motion.article>
        <p className="project-note">
          Project showcase artwork is a visual preview, not a screenshot of the
          live customer website.
        </p>
      </section>

      {/* PROCESS */}
      <section className="process section-padding" id="process">
        <motion.div
          className="section-heading centered-heading"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <span className="section-tag">HOW WE WORK</span>
          <h2>
            From first idea
            <br />
            <span className="gradient-text">to final launch.</span>
          </h2>
          <p>A clear and collaborative process at every stage.</p>
        </motion.div>

        <div className="process-grid">
          {process.map((step, index) => (
            <motion.div
              className="process-item"
              key={step.number}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
            >
              <div className="process-number">{step.number}</div>
              <div className="process-connector" />
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      
{/* CONTACT */}
<section className="contact section-padding" id="contact">
  <div className="contact-glow" />

  <motion.div
    className="contact-layout"
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
  >
    <div className="contact-copy">
      <span className="section-tag">LET'S CONNECT</span>
      <h2>
        Have an idea?
        <br />
        <span className="gradient-text">Let's make it happen.</span>
      </h2>
      <p>
        Have a project in mind or looking for a digital partner?
        Let's discuss how we can bring your ideas to life.
      </p>
    </div>

    <motion.div
      className="contact-panel"
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <span className="contact-panel-label">START A PROJECT</span>
      <h3>Let's talk about your next big idea.</h3>

      <a
        href="mailto:thryvantaofficial@gmail.com"
        className="contact-panel-link"
      >
        <span className="contact-panel-icon"><Mail size={20} /></span>
        <span>
          <small>EMAIL US</small>
          thryvantaofficial@gmail.com
        </span>
        <ArrowUpRight size={19} />
      </a>

      <div className="contact-panel-divider" />

      <span className="contact-panel-label">FIND US ONLINE</span>
      <div className="contact-panel-socials">
        <a
  href="https://www.instagram.com/thryvvanta.tech/"
  target="_blank"
  rel="noreferrer"
  aria-label="Instagram"
>
  <FaInstagram size={19} />
</a>
        <a href="https://www.linkedin.com/in/thryvanta-technologies-845b43453/" target="_blank" rel="noreferrer">
          LinkedIn <ArrowUpRight size={15} />
        </a>
      </div>
    </motion.div>
  </motion.div>
</section>


      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-main">
          <a href="#home" className="brand footer-brand">
            <img src="/thryvanta-logo.jpeg" alt="Thryvanta Technologies logo" />
            <span>
              THRYVANTA
              <small>TECHNOLOGIES</small>
            </span>
          </a>
          <p>Thrive Through Technology.</p>
          <div className="footer-socials">
  {/* LINKEDIN */}
  <a
    href="https://www.linkedin.com/in/thryvanta-technologies-845b43453/"
    target="_blank"
    rel="noreferrer"
    aria-label="LinkedIn"
  >
    <FaLinkedinIn size={19} />
  </a>

  {/* INSTAGRAM */}
  <a
    href="https://www.instagram.com/thryvvanta.tech/"
    target="_blank"
    rel="noreferrer"
    aria-label="Instagram"
  >
    <FaInstagram size={19} />
  </a>

  {/* EMAIL */}
  <a
    href="mailto:thryvantaofficial@gmail.com"
    aria-label="Email"
  >
    <Mail size={19} />
  </a>
</div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Thryvanta Technologies. All rights reserved.</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>

      {/* MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {menuOpen && (
          <motion.button
            className="menu-backdrop"
            aria-label="Close navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuOpen(false)}
          />
        )}
      </AnimatePresence>
    </main>
  );
}

export default App;
