"""Viswik Chatbot Knowledge Base & Intent Matcher."""

KB_ENTRIES = [
    {
        "keywords": ["price", "cost", "rate", "charge", "fee", "2000", "1000", "inr", "rupees", "cheap", "budget", "hosting"],
        "answer": "Viswik builds custom websites and software starting from INR 2,000 + hosting charges only. Larger web apps, mobile apps, or custom integrations are quoted clearly upfront based on features.",
    },
    {
        "keywords": ["service", "build", "make", "offer", "provide", "do you do", "software", "website", "app"],
        "answer": "We provide Business Suggestion & Planning, Website Development (from INR 2,000 + hosting), Custom Software & Web Apps, Mobile/Client Apps, Patent-Ready PoC Builds, and Ongoing Maintenance Support.",
    },
    {
        "keywords": ["patent", "ip", "intellectual", "research", "poc", "prototype", "nda", "confidential", "novel"],
        "answer": "Yes! We build Patent-Ready Proof-of-Concept (PoC) software and systems with architecture diagrams, technical documentation, and NDA/IP-safe workflows.",
    },
    {
        "keywords": ["student", "college", "final year", "academic", "project", "thesis", "assignment", "internship"],
        "answer": "We help students with final-year software, web, and research projects—including clean source code, documentation, and a step-by-step walkthrough so you can present confidently.",
    },
    {
        "keywords": ["maintenance", "support", "update", "bug", "fix", "backup", "after", "deploy", "host"],
        "answer": "Yes, we provide ongoing maintenance support: bug fixes, feature updates, database backups, security checks, and hosting assistance after your project goes live.",
    },
    {
        "keywords": ["industry", "sector", "field", "education", "healthcare", "ecommerce", "e-commerce", "manufacturing", "telecom", "government", "robotics", "automation"],
        "answer": "We work across Education, Business, IT, E-Commerce, Manufacturing, Healthcare, Telecom, Government & Semi-Government, Robotics, Automation, and Research.",
    },
    {
        "keywords": ["how long", "take to build", "timeline", "duration", "time", "days", "week", "deadline", "fast", "delivery", "static", "dynamic"],
        "answer": (
            "Delivery time depends on website or app complexity: "
            "Static Website: 2–5 days | Dynamic Website / Admin Panel: 1–2 weeks | "
            "Custom Web App / E-Commerce: 2–4 weeks | Complex or Patent-Ready R&D Systems: 4+ weeks."
        ),
    },
    {
        "keywords": ["contact", "phone", "call", "email", "whatsapp", "reach", "talk", "meet", "anytime"],
        "answer": "You can contact Viswik anytime! Email: viswiksoftware@gmail.com | Phone/WhatsApp: +91 99318 22789, +91 99054 98038 | Or submit your requirement on the Contact page.",
    },
    {
        "keywords": ["security", "secure", "safe", "attack", "hack", "csrf", "xss", "sql", "login"],
        "answer": "Security is built into every Viswik project: CSRF protection, parameterized database queries, input sanitization, secure session cookies, and rate limiting.",
    },
    {
        "keywords": ["tech", "stack", "django", "python", "html", "css", "javascript", "database", "sqlite", "postgres"],
        "answer": "We build with modern, reliable technologies including Python, Django, HTML5, CSS3, JavaScript, SQLite/PostgreSQL, and REST APIs.",
    },
    {
        "keywords": ["hello", "hi", "hey", "namaste", "good morning", "good evening"],
        "answer": "Hello! Welcome to Viswik. How can we help you today? You can ask about pricing (starting INR 2,000 + hosting), services, or patent-ready projects.",
    },
]


def get_chatbot_reply(query: str) -> str:
    text = (query or "").strip().lower()
    if not text:
        return "Please type a question, or click FAQ / Contact above."

    best_score = 0
    best_answer = None

    for entry in KB_ENTRIES:
        score = sum(len(kw.split()) * 2 if " " in kw else 1 for kw in entry["keywords"] if kw in text)
        if score > best_score:
            best_score = score
            best_answer = entry["answer"]

    if best_answer and best_score > 0:
        return best_answer

    return (
        "Thanks for asking! Viswik builds custom software and websites starting from INR 2,000 + hosting charges. "
        "For your specific requirement, please click 'Contact' above, email viswiksoftware@gmail.com, or call/WhatsApp +91 99318 22789 / +91 99054 98038 anytime."
    )
