/* ==========================================================================
   Shaikh Mohd Shams — Portfolio Interactions
   ========================================================================== */

(() => {
    const html = document.documentElement;
    const themeToggle = document.getElementById('theme-toggle');
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    const toast = document.getElementById('toast');

    // Theme Persistence
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
        html.setAttribute('data-theme', savedTheme);
    }

    themeToggle.addEventListener('click', () => {
        const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-theme', next);
        localStorage.setItem('portfolio-theme', next);
    });

    // Mobile Menu
    menuToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
        });
    });

    // Terminal Tabs
    document.querySelectorAll('.tab-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-tab');
            document.querySelectorAll('.tab-btn').forEach((b) => {
                b.classList.toggle('active', b === btn);
                b.setAttribute('aria-selected', String(b === btn));
            });
            document.querySelectorAll('.code-block').forEach((block) => {
                block.classList.toggle('active', block.id === `tab-${target}`);
            });
        });
    });

    // Project Filters
    document.querySelectorAll('.filter-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            document.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('active', b === btn));
            document.querySelectorAll('.project-card').forEach((card) => {
                const match = filter === 'all' || card.getAttribute('data-category') === filter;
                card.classList.toggle('hidden', !match);
            });
        });
    });

    // Toast Helper
    let toastTimer;
    function showToast(message) {
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
    }

    // Copy to Clipboard
    document.querySelectorAll('.copy-btn').forEach((btn) => {
        btn.addEventListener('click', async () => {
            const value = btn.getAttribute('data-copy');
            try {
                await navigator.clipboard.writeText(value);
                showToast(`Copied: ${value}`);
            } catch {
                showToast(value);
            }
        });
    });

    // Project Architecture Modal
    const modal = document.getElementById('project-modal');
    const modalKicker = document.getElementById('modal-kicker');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const modalClose = document.getElementById('modal-close');

    const projectDetails = {
        orizon: {
            kicker: 'Independent Full-Stack Build · FinTech',
            title: 'Orizon Merchant Portal',
            body: `
                <p>Built independently to power merchant onboarding, payment operations, and real-time administrative synchronization.</p>
                <h4>Frontend &amp; Real-Time UX</h4>
                <ul>
                    <li>Multi-step merchant onboarding with section-based correction routing for rejected steps.</li>
                    <li>Invoicing, QR-based payment links, refunds, disputes, and SME payroll workflows in React/Next.js.</li>
                    <li>Native WebSockets, Server-Sent Events (SSE), and automatic polling fallback for live status updates.</li>
                </ul>
                <h4>Backend, Core Banking &amp; Security</h4>
                <ul>
                    <li>Extended a TypeScript API Gateway &amp; microservices architecture with request proxying, CORS, Yup schema validation, and Kafka event workflows.</li>
                    <li>Integrated Apache Fineract APIs for payment intents, transaction captures, refunds/reversals, outlet/terminal provisioning, and ledger/settlement sync.</li>
                    <li>Enforced JWT authentication, RBAC/PBAC middleware, multi-tenant (<code>organization_id</code>) isolation, centralized audit logging, and Jest/Supertest cross-tenant tests.</li>
                </ul>
            `
        },
        erp: {
            kicker: '2-Developer Co-Engineering · Manufacturing ERP',
            title: 'Fine Engineering ERP Platform',
            body: `
                <p>Co-engineered a production manufacturing ERP in a two-developer team using Node.js, TypeScript, Express.js, and PostgreSQL/Sequelize.</p>
                <h4>Production &amp; Inventory Workflows</h4>
                <ul>
                    <li>Purchase Order services, job scheduling, category synchronization, and worker assignment modules with transaction-safe CRUD and automated serial-number lifecycle hooks.</li>
                    <li>Multi-unit inventory inward/outward tracking, material transfers, partial QC approval tracking, and Approval Challan generation &amp; quantity reconciliation.</li>
                </ul>
                <h4>Notifications, Auditing &amp; Cloud Storage</h4>
                <ul>
                    <li>Integrated Firebase Cloud Messaging (FCM) push notifications for automated worker-to-reviewer handoffs.</li>
                    <li>Centralized activity logging and secure AWS S3 document storage using restricted bucket policies and time-bound presigned URLs.</li>
                </ul>
            `
        },
        gymmate: {
            kicker: 'Codebase Takeover (30% → 100%) · SaaS CRM',
            title: 'Gymmate CRM Backend',
            body: `
                <p>Took ownership of an approximately 30%-completed SaaS CRM project and delivered the remaining backend functionality.</p>
                <h4>Database, Auth &amp; Reporting</h4>
                <ul>
                    <li>Designed and completed Sequelize/PostgreSQL relational models and queries for member registration, subscription plans, and role-permission mapping.</li>
                    <li>Implemented JWT authentication and RBAC middleware to secure administrative and operational endpoints.</li>
                    <li>Built attendance and revenue analytics APIs with Excel/CSV export functionality.</li>
                </ul>
            `
        }
    };

    function closeModal() {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
    }

    document.querySelectorAll('.open-modal').forEach((btn) => {
        btn.addEventListener('click', () => {
            const key = btn.getAttribute('data-project');
            const data = projectDetails[key];
            if (!data) return;
            modalKicker.textContent = data.kicker;
            modalTitle.textContent = data.title;
            modalBody.innerHTML = data.body;
            modal.classList.add('open');
            modal.setAttribute('aria-hidden', 'false');
        });
    });

    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (modal.classList.contains('open')) closeModal();
            if (resumeModal.classList.contains('open')) closeResumeModal();
        }
    });

    // In-Page Resume Modal
    const resumeModal = document.getElementById('resume-modal');
    const openResumeBtn = document.getElementById('open-resume-modal');
    const closeResumeBtn = document.getElementById('resume-modal-close');
    const resumePrintBtn = document.getElementById('resume-print-btn');
    const resumeFrame = document.getElementById('resume-frame');

    function closeResumeModal() {
        resumeModal.classList.remove('open');
        resumeModal.setAttribute('aria-hidden', 'true');
    }

    openResumeBtn.addEventListener('click', () => {
        if (!resumeFrame.getAttribute('src')) {
            resumeFrame.setAttribute('src', 'resume/index.html');
        }
        resumeModal.classList.add('open');
        resumeModal.setAttribute('aria-hidden', 'false');
    });

    closeResumeBtn.addEventListener('click', closeResumeModal);
    resumeModal.addEventListener('click', (e) => {
        if (e.target === resumeModal) closeResumeModal();
    });

    resumePrintBtn.addEventListener('click', () => {
        if (resumeFrame.contentWindow) {
            resumeFrame.contentWindow.focus();
            resumeFrame.contentWindow.print();
        }
    });

    // Contact Form (direct email submission via Web3Forms)
    const WEB3FORMS_ACCESS_KEY = '6fcceef5-a1f5-43f3-9ea0-9fe42406a89c';
    const contactForm = document.getElementById('contact-form');
    const contactSubmit = document.getElementById('contact-submit');
    const formStatus = document.getElementById('form-status');

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('sender-name').value.trim();
        const email = document.getElementById('sender-email').value.trim();
        const message = document.getElementById('sender-message').value.trim();

        if (WEB3FORMS_ACCESS_KEY === 'YOUR_WEB3FORMS_ACCESS_KEY') {
            formStatus.textContent = 'Add your free Web3Forms access key in script.js (get one at web3forms.com).';
            formStatus.classList.add('error');
            showToast('Web3Forms access key not configured yet.');
            return;
        }

        contactSubmit.disabled = true;
        contactSubmit.textContent = 'Sending...';
        formStatus.textContent = '';
        formStatus.className = 'form-status';

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    access_key: WEB3FORMS_ACCESS_KEY,
                    name,
                    email,
                    message,
                    subject: `Portfolio Inquiry from ${name}`,
                    from_name: 'Shams Portfolio'
                })
            });

            const data = await response.json().catch(() => ({}));
            if (!response.ok || !data.success) {
                throw new Error(data.message || 'Failed to send message');
            }

            formStatus.textContent = 'Message sent! I will get back to you soon.';
            formStatus.classList.add('success');
            showToast('Message sent successfully!');
            contactForm.reset();
        } catch (err) {
            formStatus.textContent = err.message || 'Could not send right now. Please email shaikhshams292@gmail.com directly.';
            formStatus.classList.add('error');
            showToast('Failed to send message. Please try again.');
        } finally {
            contactSubmit.disabled = false;
            contactSubmit.textContent = 'Send Message';
        }
    });
    // Subtle Scroll-Reveal Animations
    const revealTargets = document.querySelectorAll(
        '.pillar-card, .project-card, .skill-card, .timeline-item, .edu-card, .contact-box'
    );
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );
        revealTargets.forEach((el) => {
            el.classList.add('reveal');
            observer.observe(el);
        });
    }
})();
