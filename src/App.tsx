import { FormEvent, ReactNode, useMemo, useState } from "react";
import LicPlanCalculator from "./LicPlanCalculator";

const AGENT_PHOTO = "/agent-photo.jpeg";

const navItems = ["About", "Plans", "Calculator", "Services", "FAQs"];

type IconName =
  | "shield"
  | "phone"
  | "message"
  | "user"
  | "map"
  | "badge"
  | "clock"
  | "users"
  | "umbrella"
  | "wallet"
  | "baby"
  | "sunset"
  | "heart"
  | "check"
  | "chevron"
  | "arrow"
  | "file"
  | "card"
  | "mail"
  | "menu"
  | "x"
  | "quote";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    shield: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    phone: (
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.33 1.84.56 2.8.69A2 2 0 0 1 22 16.92Z" />
    ),
    message: (
      <>
        <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z" />
        <path d="M8 9h8M8 13h5" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 22a8 8 0 0 1 16 0" />
      </>
    ),
    map: (
      <>
        <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Z" />
        <path d="M9 3v15m6-12v15" />
      </>
    ),
    badge: (
      <>
        <circle cx="12" cy="8" r="6" />
        <path d="m8.5 13-1 9 4.5-2 4.5 2-1-9" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    umbrella: (
      <>
        <path d="M22 12a10 10 0 0 0-20 0h20Z" />
        <path d="M12 12v7a3 3 0 0 0 6 0" />
      </>
    ),
    wallet: (
      <>
        <path d="M20 7V5a2 2 0 0 0-2-2H5a3 3 0 0 0 0 6h15v12H5a3 3 0 0 1-3-3V6" />
        <path d="M16 14h.01" />
      </>
    ),
    baby: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3a4 4 0 0 1-4 4M8 14s1.5 2 4 2 4-2 4-2M9 11h.01M15 11h.01" />
      </>
    ),
    sunset: (
      <>
        <path d="M17 18a5 5 0 0 0-10 0M12 2v4M4.2 10.2 7 13M19.8 10.2 17 13M1 22h22" />
      </>
    ),
    heart: (
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
    ),
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m6 9 6 6 6-6" />,
    arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
    file: (
      <>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
        <path d="M14 2v6h6M8 13h8M8 17h5" />
      </>
    ),
    card: (
      <>
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="M2 10h20" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    x: <path d="m6 6 12 12M18 6 6 18" />,
    quote: (
      <path d="M3 21c3 0 7-1 7-8V5c0-1.3-.8-2-2-2H4c-1.2 0-2 .7-2 2v6c0 1.2.8 2 2 2h3c0 4-1 5-4 6v2Zm12 0c3 0 7-1 7-8V5c0-1.3-.8-2-2-2h-4c-1.2 0-2 .7-2 2v6c0 1.2.8 2 2 2h3c0 4-1 5-4 6v2Z" />
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function Button({
  children,
  href,
  variant = "primary",
  type = "button",
  onClick,
  className = "",
}: {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "outline" | "whatsapp" | "light";
  type?: "button" | "submit";
  onClick?: () => void;
  className?: string;
}) {
  const cn = `button button-${variant} ${className}`;
  return href ? (
    <a className={cn} href={href}>
      {children}
    </a>
  ) : (
    <button className={cn} type={type} onClick={onClick}>
      {children}
    </button>
  );
}

function SectionTitle({
  eyebrow,
  title,
  body,
  centered = false,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  centered?: boolean;
}) {
  return (
    <div className={`section-heading ${centered ? "centered" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {body && <p>{body}</p>}
    </div>
  );
}

function InfoCard({ icon, label, value }: { icon: IconName; label: string; value: string }) {
  return (
    <div className="info-card">
      <span className="icon-box">
        <Icon name={icon} />
      </span>
      <div>
        <small>{label}</small>
        <strong>{value}</strong>
      </div>
    </div>
  );
}

function AdvisorPortrait({ alt }: { alt: string }) {
  const [unavailable, setUnavailable] = useState(false);

  return unavailable ? (
    <div className="portrait-fallback" role="img" aria-label="Advisor portrait unavailable">
      <svg viewBox="0 0 400 420" fill="none" aria-hidden="true">
        <ellipse cx="200" cy="196" rx="130" ry="158" transform="rotate(30 200 196)" />
        <ellipse cx="200" cy="196" rx="130" ry="158" transform="rotate(-30 200 196)" />
        <circle cx="200" cy="196" r="112" />
        <path d="M200 119c25 18 48 24 68 27v55c0 40-28 68-68 86-40-18-68-46-68-86v-55c20-3 43-9 68-27Z" />
        <path d="m174 201 18 18 34-37" />
      </svg>
      <span>Akhileshwar Nand Choudhary · LIC Advisor</span>
    </div>
  ) : (
    <img src={AGENT_PHOTO} alt={alt} onError={() => setUnavailable(true)} />
  );
}

const plans = [
  {
    icon: "umbrella" as IconName,
    title: "Term Insurance",
    desc: "High life cover at an affordable premium.",
    examples: "Jeevan Amar · Tech Term",
  },
  {
    icon: "wallet" as IconName,
    title: "Endowment & Savings",
    desc: "Build savings while keeping your family protected.",
    examples: "Jeevan Labh · Jeevan Umang",
  },
  {
    icon: "baby" as IconName,
    title: "Child Plans",
    desc: "Plan confidently for education and marriage goals.",
    examples: "Jeevan Tarun · Children's Money Back",
  },
  {
    icon: "sunset" as IconName,
    title: "Pension / Retirement",
    desc: "Create a dependable income for your retirement.",
    examples: "Jeevan Shanti · Jeevan Akshay",
  },
  {
    icon: "heart" as IconName,
    title: "ULIP & Health Plans",
    desc: "Market-linked growth and medical protection options.",
    examples: "SIIP · Arogya Rakshak",
  },
];

const faqs = [
  [
    "Why should I take a life insurance policy?",
    "Life insurance creates financial protection for your family if something happens to you. Depending on the plan, it may also support savings, retirement, or a child’s future goals.",
  ],
  [
    "Can LIC premiums help me save tax under Section 80C?",
    "Eligible life insurance premiums may qualify for deductions under Section 80C, subject to prevailing tax laws, limits, and conditions. Please consult your tax advisor for personal guidance.",
  ],
  [
    "Is the maturity amount tax-free under Section 10(10D)?",
    "Maturity proceeds may be exempt under Section 10(10D) when applicable conditions are met. Tax treatment can change, so verify current rules with a qualified tax professional.",
  ],
  [
    "Which documents are required to buy a policy?",
    "Usually PAN, Aadhaar or other KYC, age proof, address proof, photographs, bank details, and income proof are required. Medical tests may apply based on age and cover.",
  ],
  [
    "How does a claim settlement work?",
    "The nominee submits the claim form and required documents to the servicing branch. I help organize documents, coordinate with the branch, and keep the family informed throughout.",
  ],
  [
    "What happens if I miss a premium?",
    "LIC generally offers a grace period. If the policy lapses, it may be revived subject to plan rules, payment of dues, and health requirements. Reach out early so I can guide you.",
  ],
  [
    "Can I change my nominee later?",
    "Yes. A nomination can generally be updated during the policy term by submitting the prescribed form and documents to LIC.",
  ],
  [
    "How do I choose the right LIC plan?",
    "Start with your goal, required life cover, time horizon, and comfortable budget. I compare suitable options clearly—without pressure—before you decide.",
  ],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [age, setAge] = useState(32);
  const [gender, setGender] = useState("Male");
  const [planType, setPlanType] = useState("Term Insurance");
  const [sumAssured, setSumAssured] = useState(50);
  const [term, setTerm] = useState(20);
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");
  const [calculatorMode, setCalculatorMode] = useState<"premium" | "pension" | "licPlans">(
    "premium",
  );
  const [openFaq, setOpenFaq] = useState(0);
  const [docsOpen, setDocsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const monthlyPremium = useMemo(() => {
    const base =
      {
        "Term Insurance": 16,
        "Savings / Endowment": 72,
        "Child Plan": 58,
        "Pension Plan": 64,
        "Health Plan": 42,
      }[planType] || 40;
    const ageFactor = 0.65 + age / 70;
    const termFactor = 0.8 + term / 80;
    const genderFactor = gender === "Female" ? 0.94 : 1;
    return Math.round((sumAssured * base * ageFactor * termFactor * genderFactor) / 10) * 10;
  }, [age, gender, planType, sumAssured, term]);

  const displayPremium = billing === "monthly" ? monthlyPremium : monthlyPremium * 12;

  function submitQuote(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="site-shell">
      <header className="navbar">
        <div className="container nav-inner">
          <a href="#top" className="brand" aria-label="Akhileshwar Nand Choudhary LIC Advisor home">
            <span className="brand-mark">
              <Icon name="shield" size={24} />
            </span>
            <span>
              <strong>Akhileshwar Nand Choudhary</strong>
              <small>LIC Advisor</small>
            </span>
          </a>
          <nav
            id="main-navigation"
            className={`nav-links ${menuOpen ? "open" : ""}`}
            aria-label="Main navigation"
          >
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
                {item}
              </a>
            ))}
            <a
              href="#quote"
              className="button button-primary nav-cta"
              onClick={() => setMenuOpen(false)}
            >
              Get Free Quote
            </a>
          </nav>
          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
          >
            <Icon name={menuOpen ? "x" : "menu"} size={25} />
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-glow" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="pill">
                <Icon name="badge" size={16} /> Authorized LIC Agent
              </span>
              <h1>
                Secure Your Family’s Future with <em>Trusted LIC Guidance</em>
              </h1>
              <p className="hero-lead">
                Personal advice to choose the right policy, with claim and service support at every
                step.
              </p>
              <p className="hinglish">
                Apne parivaar ko surakshit banayein—with clarity and confidence.
              </p>
              <div className="hero-actions">
                <Button href="#quote">
                  Get a Free Quote <Icon name="arrow" size={18} />
                </Button>
                <Button href="https://wa.me/919810759879" variant="whatsapp">
                  <Icon name="message" size={18} /> Chat on WhatsApp
                </Button>
              </div>
              <div className="trust-strip">
                <div>
                  <strong>24+</strong>
                  <span>Years Experience</span>
                </div>
                <i />
                <div>
                  <strong>500+</strong>
                  <span>Families Secured</span>
                </div>
                
                
              </div>
            </div>
            <div className="hero-visual">
              <div className="photo-shape" />
              <div className="hero-photo-wrap">
                <AdvisorPortrait alt="Akhileshwar Nand Choudhary, authorized LIC advisor" />
              </div>
              <div className="agent-code-card">
                <span className="icon-box small">
                  <Icon name="shield" size={18} />
                </span>
                <span>
                  <small>VERIFIED ADVISOR</small>
                  <strong>Agency Code: 00759-12F</strong>
                </span>
                <span className="verified">
                  <Icon name="check" size={14} />
                </span>
              </div>
              <div className="experience-chip">
                <strong>24</strong>
                <span>
                  Years of
                  <br />
                  trusted service
                </span>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section about-section">
          <div className="container">
            <div className="about-grid">
              <div className="about-photo">
                <AdvisorPortrait alt="LIC advisor Akhileshwar Nand Choudhary in his office" />
                <div className="photo-caption">
                  <Icon name="quote" size={22} />
                  <p>
                    “My job is to make insurance simple, suitable, and dependable for every family.”
                  </p>
                </div>
              </div>
              <div>
                <SectionTitle
                  eyebrow="Your trusted advisor"
                  title="Advice built around your family, not a sales target."
                  body="I’m Akhileshwar Nand Choudhary, an authorized LIC advisor serving families and business owners across Delhi since 2002. From selecting the right cover to claim assistance, I stay personally available at every step."
                />
                <div className="info-grid">
                  <InfoCard icon="user" label="AGENT NAME" value="Akhileshwar Nand Choudhary" />
                  <InfoCard icon="shield" label="LIC AGENCY CODE" value="00759-12F" />
                  <InfoCard icon="map" label="BRANCH OFFICE" value="LIC Branch 12f, Mayur Vihar" />
                  <InfoCard icon="badge" label="IRDAI LICENSE NO." value="IRDAI/LIC/092845" />
                  <InfoCard icon="clock" label="EXPERIENCE" value="24+ Years" />
                  <InfoCard icon="users" label="FAMILIES SECURED" value="500+" />
                </div>
                
              </div>
            </div>
            
          </div>
        </section>

        <section id="plans" className="section plans-section">
          <div className="container">
            <SectionTitle
              eyebrow="LIC plans"
              title="Protection for every stage of life."
              body="Understand your options in plain language. We’ll shortlist a plan based on your goals, life stage, and budget."
              centered
            />
            <div className="plans-grid">
              {plans.map((plan, i) => (
                <article className={`plan-card ${i === 1 ? "featured" : ""}`} key={plan.title}>
                  {i === 1 && <span className="popular">POPULAR CHOICE</span>}
                  <span className="plan-icon">
                    <Icon name={plan.icon} size={27} />
                  </span>
                  <h3>{plan.title}</h3>
                  <p>{plan.desc}</p>
                  <small>EXAMPLE PLANS</small>
                  <strong>{plan.examples}</strong>
                  <a href="#quote">
                    Know More <Icon name="arrow" size={17} />
                  </a>
                </article>
              ))}
            </div>
            <div className="inline-cta">
              <span className="icon-box">
                <Icon name="message" />
              </span>
              <div>
                <strong>Not sure which plan is right?</strong>
                <small>Let’s understand your goals first. No pressure, no jargon.</small>
              </div>
              <Button href="#quote" variant="outline">
                Talk to me
              </Button>
            </div>
          </div>
        </section>

        <section id="calculator" className="section calculator-section">
          <div className="container">
            <div className="calculator-mode-switch" role="tablist" aria-label="Choose a calculator">
              <button
                type="button"
                role="tab"
                aria-selected={calculatorMode === "premium"}
                className={calculatorMode === "premium" ? "active" : ""}
                onClick={() => setCalculatorMode("premium")}
              >
                Premium Calculator
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={calculatorMode === "pension"}
                className={calculatorMode === "pension" ? "active" : ""}
                onClick={() => setCalculatorMode("pension")}
              >
                Smart Pension Calculator
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={calculatorMode === "licPlans"}
                className={calculatorMode === "licPlans" ? "active" : ""}
                onClick={() => setCalculatorMode("licPlans")}
              >
                LIC Plan Calculators
              </button>
            </div>
            <SectionTitle
              eyebrow={
                calculatorMode === "premium"
                  ? "Premium calculator"
                  : calculatorMode === "pension"
                    ? "LIC Smart Pension · Plan 879"
                    : "LIC Plan Calculators"
              }
              title={
                calculatorMode === "premium"
                  ? "Get a quick premium estimate."
                  : calculatorMode === "pension"
                    ? "Estimate your annuity payout."
                    : "Choose a plan to open its calculator."
              }
              body={
                calculatorMode === "premium"
                  ? "Adjust the details below to see an indicative premium. It takes less than a minute."
                  : calculatorMode === "pension"
                    ? "Compare payout options, see projections through age 100, and prepare a proposal."
                    : "Open the original LIC calculator for any of the eight plans."
              }
              centered
            />
            {calculatorMode === "premium" ? (
            <div className="calculator-card">
              <div className="calc-inputs">
                <div className="range-label">
                  <label htmlFor="calc-age">Age</label>
                  <output htmlFor="calc-age">{age} years</output>
                </div>
                <input
                  className="range"
                  id="calc-age"
                  type="range"
                  min="18"
                  max="65"
                  value={age}
                  onChange={(e) => setAge(+e.target.value)}
                  style={{ "--value": `${((age - 18) / 47) * 100}%` } as React.CSSProperties}
                />
                <div className="range-ends">
                  <span>18 years</span>
                  <span>65 years</span>
                </div>
                <div className="field-row">
                  <div className="field">
                    <label id="calc-gender">Gender</label>
                    <div className="segmented" role="group" aria-labelledby="calc-gender">
                      {["Male", "Female"].map((g) => (
                        <button
                          className={gender === g ? "active" : ""}
                          aria-pressed={gender === g}
                          onClick={() => setGender(g)}
                          key={g}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="field">
                    <label htmlFor="planType">Plan type</label>
                    <select
                      id="planType"
                      value={planType}
                      onChange={(e) => setPlanType(e.target.value)}
                    >
                      <option>Term Insurance</option>
                      <option>Savings / Endowment</option>
                      <option>Child Plan</option>
                      <option>Pension Plan</option>
                      <option>Health Plan</option>
                    </select>
                  </div>
                </div>
                <div className="range-label">
                  <label htmlFor="calc-cover">Sum Assured</label>
                  <output htmlFor="calc-cover">
                    ₹{sumAssured < 100 ? `${sumAssured} Lakh` : `${sumAssured / 100} Crore`}
                  </output>
                </div>
                <input
                  className="range"
                  id="calc-cover"
                  type="range"
                  min="5"
                  max="200"
                  step="5"
                  value={sumAssured}
                  onChange={(e) => setSumAssured(+e.target.value)}
                  style={{ "--value": `${((sumAssured - 5) / 195) * 100}%` } as React.CSSProperties}
                />
                <div className="range-ends">
                  <span>₹5 Lakh</span>
                  <span>₹2 Crore</span>
                </div>
                <div className="field">
                  <label htmlFor="term">Policy term</label>
                  <select id="term" value={term} onChange={(e) => setTerm(+e.target.value)}>
                    {[10, 15, 20, 25, 30, 35].map((t) => (
                      <option value={t} key={t}>
                        {t} Years
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <aside className="result-panel">
                <span className="result-icon">
                  <Icon name="wallet" size={27} />
                </span>
                <small>YOUR ESTIMATED PREMIUM</small>
                <h3>
                  ₹{displayPremium.toLocaleString("en-IN")}
                  <span> / {billing === "monthly" ? "month" : "year"}</span>
                </h3>
                <div className="billing-toggle" role="group" aria-label="Premium frequency">
                  <button
                    className={billing === "monthly" ? "active" : ""}
                    aria-pressed={billing === "monthly"}
                    onClick={() => setBilling("monthly")}
                  >
                    Monthly
                  </button>
                  <button
                    className={billing === "yearly" ? "active" : ""}
                    aria-pressed={billing === "yearly"}
                    onClick={() => setBilling("yearly")}
                  >
                    Yearly
                  </button>
                </div>
                <div className="calc-summary">
                  <span>
                    Plan <b>{planType}</b>
                  </span>
                  <span>
                    Life cover{" "}
                    <b>₹{sumAssured < 100 ? `${sumAssured}L` : `${sumAssured / 100}Cr`}</b>
                  </span>
                  <span>
                    Term <b>{term} years</b>
                  </span>
                </div>
                <p>
                  <Icon name="shield" size={15} /> Estimated only. Final premium depends on LIC
                  rules, underwriting, and applicable taxes.
                </p>
                <Button href="#quote" className="full">
                  Get Exact Quote <Icon name="arrow" size={17} />
                </Button>
              </aside>
            </div>
            ) : calculatorMode === "pension" ? (
              <div className="smart-pension-frame">
              <iframe
                src="/smart-pension-calculator.html"
                title="LIC Smart Pension Plan 879 Annuity Calculator"
                loading="lazy"
                onLoad={(event) => {
                  const frame = event.currentTarget;
                  const document = frame.contentDocument;
                  if (!document) return;

                  const theme = document.createElement("style");
                  theme.textContent = `
                    body, body.bg-lic-slateBg { color: #f0ebf8 !important; background: #0c0a10 !important; }
                    .bg-lic-navy { background-color: #17121f !important; }
                    .bg-lic-navyLight { background-color: #21172d !important; }
                    .from-lic-navy { --tw-gradient-from: #17121f var(--tw-gradient-from-position) !important; }
                    .to-lic-navyLight { --tw-gradient-to: #21172d var(--tw-gradient-to-position) !important; }
                    .bg-lic-gold { background-color: #b96cff !important; }
                    .text-lic-navy { color: #d7b4ff !important; }
                    .text-lic-gold { color: #d7b4ff !important; }
                    .border-lic-gold, .border-lic-gold\\/40 { border-color: #9147e8 !important; }
                    .bg-lic-gold\\/20 { background-color: rgb(185 108 255 / 18%) !important; }
                    .bg-lic-goldSoft, .bg-lic-goldSoft\\/70 { background-color: rgb(185 108 255 / 12%) !important; }
                    .bg-white { background-color: #15121b !important; }
                    .bg-slate-50, .bg-slate-100, .bg-slate-50\\/50, .bg-slate-50\\/60, .bg-slate-50\\/70, .bg-slate-50\\/80 { background-color: #1b1722 !important; }
                    .bg-slate-200, .bg-slate-200\\/70 { background-color: #26202e !important; }
                    .text-slate-900, .text-slate-800, .text-slate-700 { color: #f0ebf8 !important; }
                    .text-slate-600, .text-slate-500, .text-slate-400 { color: #d3cadc !important; }
                    .border-slate-300, .border-slate-200, .border-slate-100 { border-color: #362d40 !important; }
                    input, select { background-color: #100d15; color: #f0ebf8; border-color: #463750 !important; }
                    input:focus, select:focus { --tw-ring-color: #b96cff !important; border-color: #b96cff !important; }
                    .accent-lic-navy { accent-color: #b96cff !important; }
                    .text-emerald-700 { color: #4dff32 !important; }
                    .bg-emerald-50 { background-color: rgb(77 255 50 / 8%) !important; }
                    .border-emerald-200 { border-color: rgb(77 255 50 / 25%) !important; }
                    .text-emerald-700 { color: #a4ff91 !important; }
                    body, header, main, footer { background-color: #0c0a10; }
                    .shadow-sm, .shadow-md, .shadow-xl { box-shadow: 0 12px 35px rgb(0 0 0 / 35%) !important; }
                    .hover\\:bg-slate-50:hover { background-color: #211a2a !important; }
                    a { color: #d7b4ff; }
                  `;
                  document.head.append(theme);

                  const resizeFrame = () => {
                    frame.style.height = `${document.documentElement.scrollHeight}px`;
                  };
                  resizeFrame();
                  new ResizeObserver(resizeFrame).observe(document.body);
                  frame.contentWindow?.addEventListener("resize", resizeFrame);
                }}
              />
            </div>
            ) : (
              <LicPlanCalculator />
            )}
          </div>
        </section>

        <section id="quote" className="section quote-section">
          <div className="container quote-grid">
            <div className="quote-copy">
              <span className="eyebrow light">PERSONAL GUIDANCE</span>
              <h2>
                Get a Free Quote
                <br />
                or Call Back.
              </h2>
              <p>
                Share a few details and I’ll personally call you to understand your needs—usually
                within 30 minutes during working hours.
              </p>
              <div className="benefits">
                {[
                  "No obligation or hidden charges",
                  "Clear, unbiased plan comparison",
                  "Quick response from me—not a call centre",
                ].map((x) => (
                  <span key={x}>
                    <i>
                      <Icon name="check" size={15} />
                    </i>
                    {x}
                  </span>
                ))}
              </div>
              <div className="direct-contact">
                <span className="icon-box gold">
                  <Icon name="phone" />
                </span>
                <div>
                  <small>Prefer to speak now?</small>
                  <a href="tel:+919810759879">+91 9810759879</a>
                </div>
              </div>
            </div>
            <div className="form-card">
              {submitted ? (
                <div className="success-state" role="status">
                  <span>
                    <Icon name="check" size={32} />
                  </span>
                  <h3>Thank you!</h3>
                  <p>
                    This preview hasn’t sent your request. To arrange a callback, call or message
                    Rahul on WhatsApp.
                  </p>
                  <button onClick={() => setSubmitted(false)}>Send another request</button>
                </div>
              ) : (
                <form onSubmit={submitQuote}>
                  <div className="form-heading">
                    <div>
                      <h3>Request a call back</h3>
                      <p>All fields marked * are required.</p>
                    </div>
                    <span>
                      <Icon name="shield" size={20} />
                    </span>
                  </div>
                  <div className="field-row">
                    <div className="field">
                      <label htmlFor="name">Full name *</label>
                      <input id="name" placeholder="e.g. Priya Mehta" required />
                    </div>
                    <div className="field">
                      <label htmlFor="formAge">Age *</label>
                      <input
                        id="formAge"
                        type="number"
                        placeholder="e.g. 35"
                        min="18"
                        max="80"
                        required
                      />
                    </div>
                  </div>
                  <div className="field">
                    <label htmlFor="mobile">Mobile number *</label>
                    <div className="phone-input">
                      <span>+91</span>
                      <input
                        id="mobile"
                        inputMode="tel"
                        placeholder="98765 43210"
                        pattern="[0-9 ]{10,12}"
                        required
                      />
                    </div>
                  </div>
                  <div className="field">
                    <label htmlFor="interest">Plan interested in *</label>
                    <select id="interest" required defaultValue="">
                      <option value="" disabled>
                        Select a plan type
                      </option>
                      {plans.map((p) => (
                        <option key={p.title}>{p.title}</option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="callTime">
                      Preferred call time <small>(optional)</small>
                    </label>
                    <select id="callTime">
                      <option>Anytime during working hours</option>
                      <option>9:00 AM – 12:00 PM</option>
                      <option>12:00 PM – 4:00 PM</option>
                      <option>4:00 PM – 7:00 PM</option>
                    </select>
                  </div>
                  <label className="consent">
                    <input type="checkbox" required />
                    <span>I agree to be contacted regarding insurance plans.</span>
                  </label>
                  <Button type="submit" className="full">
                    Request Call Back <Icon name="arrow" size={17} />
                  </Button>
                  <p className="privacy">
                    <Icon name="shield" size={14} /> Preview only. Your details won’t be sent.
                  </p>
                </form>
              )}
            </div>
          </div>
        </section>

        <section id="services" className="section services-section">
          <div className="container">
            <SectionTitle
              eyebrow="Policyholder support"
              title="Service that continues after the sale."
              body="Already have an LIC policy? I’m here to help you manage it smoothly, whether you bought it through me or not."
              centered
            />
            <div className="services-grid">
              {[
                [
                  "card",
                  "Pay Premium",
                  "Online, branch, auto-debit, or authorized collection—choose what works for you.",
                  "Visit LIC official portal",
                ],
                [
                  "file",
                  "Check Policy Status",
                  "Review premium due dates, policy status, bonus details, and more.",
                  "Check policy status",
                ],
                [
                  "heart",
                  "Claim Assistance",
                  "Personal help with forms, documents, branch coordination, and follow-up.",
                  "Talk about a claim",
                ],
                [
                  "shield",
                  "Policy Servicing",
                  "Nominee update, address change, loan, assignment, surrender, or revival.",
                  "Request service",
                ],
              ].map(([icon, title, desc, link], i) => (
                <article className="service-card" key={title}>
                  <span className="plan-icon">
                    <Icon name={icon as IconName} />
                  </span>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                  <a
                    href={i < 2 ? "https://licindia.in/" : "#get-in-touch"}
                    target={i < 2 ? "_blank" : undefined}
                    rel="noreferrer"
                  >
                    {link} <Icon name="arrow" size={16} />
                  </a>
                </article>
              ))}
            </div>
            <div className={`documents ${docsOpen ? "open" : ""}`}>
              <button
                onClick={() => setDocsOpen((open) => !open)}
                aria-expanded={docsOpen}
                aria-controls="documents-panel"
              >
                <span className="icon-box">
                  <Icon name="file" />
                </span>
                <span>
                  <strong>Documents checklist</strong>
                  <small>Keep these ready for faster policy servicing</small>
                </span>
                <Icon name="chevron" size={20} />
              </button>
              <div className="disclosure-panel" id="documents-panel" aria-hidden={!docsOpen}>
                <div className="disclosure-clip">
                  <div className="document-list">
                    {[
                      "Policy bond / number",
                      "PAN & Aadhaar",
                      "Cancelled cheque",
                      "Recent photograph",
                      "Relevant request form",
                    ].map((d) => (
                      <span key={d}>
                        <Icon name="check" size={15} />
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="faqs" className="section faq-section">
          <div className="container faq-grid">
            <div>
              <SectionTitle
                eyebrow="Questions, answered"
                title="Insurance made easier to understand."
                body="Straight answers to the questions families ask most often."
              />
              <div className="faq-help">
                <span className="icon-box gold">
                  <Icon name="message" />
                </span>
                <p>
                  <strong>Still have a question?</strong>
                  <br />
                  I’ll answer it personally, without jargon.
                </p>
                <Button href="https://wa.me/919810759879" variant="whatsapp">
                  Ask on WhatsApp
                </Button>
              </div>
            </div>
            <div className="accordion">
              {faqs.map(([q, a], i) => (
                <div className={`accordion-item ${openFaq === i ? "open" : ""}`} key={q}>
                  <button
                    onClick={() => setOpenFaq((current) => (current === i ? -1 : i))}
                    aria-expanded={openFaq === i}
                    aria-controls={`faq-answer-${i}`}
                  >
                    <span>{q}</span>
                    <i>
                      <Icon name="chevron" size={18} />
                    </i>
                  </button>
                  <div
                    className="disclosure-panel"
                    id={`faq-answer-${i}`}
                    aria-hidden={openFaq !== i}
                  >
                    <div className="disclosure-clip">
                      <p>{a}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="get-in-touch" className="final-cta">
          <div className="container final-cta-inner">
            <div>
              <span className="eyebrow light">START TODAY</span>
              <h2>
                Protect Your Family Today.
                <br />
                Let’s Talk.
              </h2>
            </div>
            <div className="cta-contact">
              <a href="tel:+919810759879">
                <Icon name="phone" /> +91 9810759879
              </a>
              <Button href="https://wa.me/919810759879" variant="whatsapp">
                <Icon name="message" size={18} /> Chat on WhatsApp
              </Button>
            </div>
          </div>
        </section>

      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="grid gap-x-12 gap-y-8 pb-8 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr] lg:pb-10">
            <div className="sm:col-span-2 lg:col-span-1">
              <a href="#top" className="brand w-fit">
                <span className="brand-mark">
                  <Icon name="shield" size={24} />
                </span>
                <span>
                  <strong>Akhileshwar Nand Choudhary</strong>
                  <small>LIC Advisor</small>
                </span>
              </a>
              <p className="mt-4 max-w-[34ch] text-sm leading-relaxed text-[var(--muted)]">
                Personal, transparent guidance for life insurance, savings, retirement, and family
                protection.
              </p>
              <p className="mt-4 flex flex-wrap gap-x-2 gap-y-1 text-sm text-[var(--text)]">
                <span>Agency Code: 00759-12F</span>
                <span className="text-[var(--muted)]">IRDAI/LIC/092845</span>
              </p>
            </div>
            <nav className="min-w-0" aria-labelledby="footer-links">
              <h2 id="footer-links" className="footer-heading">Quick links</h2>
              <ul className="grid grid-cols-2 gap-x-3">
                {navItems.map((item) => (
                  <li key={item}>
                    <a className="footer-link" href={`#${item.toLowerCase()}`}>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="min-w-0">
              <h2 className="footer-heading">Get in touch</h2>
              <ul>
                <li>
                  <a className="footer-link" href="tel:+919810759879">
                    <Icon name="phone" size={16} /> +91 9810759879
                  </a>
                </li>
                <li>
                  <a
                    className="footer-link"
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=nand.1970%40gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="mail" size={16} /> Email Akhileshwar
                  </a>
                </li>
                <li>
                  <a className="footer-link footer-link-whatsapp" href="https://wa.me/919810759879">
                    <Icon name="message" size={16} /> Chat on WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <section className="legal-box footer-notice" aria-labelledby="footer-disclaimer">
            <span className="icon-box small">
              <Icon name="shield" size={18} />
            </span>
            <div className="min-w-0">
              <h2 id="footer-disclaimer" className="footer-heading">Important information</h2>
              <p>
                This is not an official LIC website. This is the personal website of an authorized
                LIC Agent. Insurance is the subject matter of solicitation.
              </p>
              <p>
                Premium figures are indicative. For exact details, refer to the policy document or
                LIC official website. Tax benefits are subject to prevailing tax laws.
              </p>
            </div>
          </section>
          <div className="footer-end flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm">
            <span>© {new Date().getFullYear()} Akhileshwar Nand Choudhary. All rights reserved.</span>
            <a href="#top" className="footer-link">
              Back to top <span className="-rotate-90"><Icon name="arrow" size={16} /></span>
            </a>
          </div>
        </div>
      </footer>

      <a
        className="floating-whatsapp"
        href="https://wa.me/919810759879"
        aria-label="Chat on WhatsApp"
      >
        <Icon name="message" size={25} />
      </a>
      <div className="mobile-callbar">
        <a href="tel:+919810759879">
          <Icon name="phone" size={18} /> Call Now
        </a>
        <a href="https://wa.me/919810759879">
          <Icon name="message" size={18} /> WhatsApp
        </a>
      </div>
    </div>
  );
}

export default App;
