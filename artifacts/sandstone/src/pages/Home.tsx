import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    gsap: any;
  }
}

const PRODUCTS = [
  {
    id: "01",
    category: "FINE AGGREGATE",
    name: "PLAYGROUND SAND",
    aka: "Fine Sand, Play Sand, Golden Sand, River Sand",
    uses: ["Schools", "Parks", "Gardens", "Construction"],
    gradient: "radial-gradient(ellipse at 30% 70%, #C8A96E22 0%, #1A1814 60%), linear-gradient(135deg, #2A2520 0%, #1A1814 100%)",
  },
  {
    id: "02",
    category: "NATURAL STONE",
    name: "RIVER PEBBLES",
    aka: "Riverbed stone, water pebbles",
    uses: ["Landscaping", "Pathways", "Water features"],
    gradient: "radial-gradient(ellipse at 70% 30%, #8C7B6522 0%, #1A1814 60%), linear-gradient(225deg, #2A2520 0%, #0A0A08 100%)",
  },
  {
    id: "03",
    category: "DECORATIVE STONE",
    name: "POLISHED PEBBLES",
    aka: "Glossy pebbles, mirror stones",
    uses: ["Interiors", "Aquariums", "Zen gardens"],
    gradient: "radial-gradient(ellipse at 50% 50%, #C8A96E18 0%, #1A1814 55%), linear-gradient(180deg, #1A1814 0%, #2A2520 100%)",
  },
  {
    id: "04",
    category: "CRUSHED AGGREGATE",
    name: "GRAVELS & MARBLE CHIPS",
    aka: "Stone chips, marble gravel",
    uses: ["Driveways", "Garden mulch", "Terraces"],
    gradient: "radial-gradient(ellipse at 20% 80%, #8B451322 0%, #1A1814 60%), linear-gradient(315deg, #2A2520 0%, #0A0A08 100%)",
  },
  {
    id: "05",
    category: "ARCHITECTURAL ELEMENT",
    name: "TERRACOTA JALIS",
    aka: "Clay lattice, terracotta screens",
    uses: ["Walls", "Balconies", "Facades", "Privacy screens"],
    gradient: "radial-gradient(ellipse at 80% 20%, #8B451328 0%, #1A1814 60%), linear-gradient(45deg, #1A1814 0%, #2A2520 100%)",
  },
  {
    id: "06",
    category: "NATURAL TILE",
    name: "LATERITE TILES",
    aka: "Laterite stone, red stone tiles",
    uses: ["Exterior flooring", "Garden paths", "Feature walls"],
    gradient: "radial-gradient(ellipse at 40% 60%, #C8A96E1A 0%, #1A1814 60%), linear-gradient(270deg, #2A2520 0%, #0A0A08 100%)",
  },
];

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroBgRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const productsTrackRef = useRef<HTMLDivElement>(null);
  const productsStickyRef = useRef<HTMLDivElement>(null);
  const productsContainerRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const footerWordRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const [navScrolled, setNavScrolled] = useState(false);
  const cursorPos = useRef({ x: 0, y: 0 });
  const cursorRingPos = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    // Cursor
    const dot = cursorDotRef.current;
    const ring = cursorRingRef.current;
    if (!dot || !ring) return;

    const onMouseMove = (e: MouseEvent) => {
      cursorPos.current = { x: e.clientX, y: e.clientY };
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
    };

    const animateRing = () => {
      const lerp = 0.12;
      cursorRingPos.current.x += (cursorPos.current.x - cursorRingPos.current.x) * lerp;
      cursorRingPos.current.y += (cursorPos.current.y - cursorRingPos.current.y) * lerp;
      ring.style.left = `${cursorRingPos.current.x}px`;
      ring.style.top = `${cursorRingPos.current.y}px`;
      rafRef.current = requestAnimationFrame(animateRing);
    };

    animateRing();
    document.addEventListener("mousemove", onMouseMove);

    // Cursor expand on interactive elements
    const interactiveEls = document.querySelectorAll("a, button, .product-card");
    interactiveEls.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        ring.classList.add("expanded");
      });
      el.addEventListener("mouseleave", () => {
        ring.classList.remove("expanded");
      });
    });

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    // Scroll progress bar
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${progress}%`;
      }
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  useEffect(() => {
    // Nav morph on scroll
    const handleScroll = () => {
      setNavScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Hero parallax
    const handleHeroParallax = () => {
      const scrollY = window.scrollY;
      if (heroBgRef.current) {
        heroBgRef.current.style.transform = `translateY(${scrollY * 0.4}px)`;
      }
      if (heroTextRef.current) {
        heroTextRef.current.style.transform = `translateY(${scrollY * 0.8}px)`;
      }
    };
    window.addEventListener("scroll", handleHeroParallax, { passive: true });
    return () => window.removeEventListener("scroll", handleHeroParallax);
  }, []);

  useEffect(() => {
    // Horizontal scroll products
    const container = productsContainerRef.current;
    const track = productsTrackRef.current;
    const sticky = productsStickyRef.current;
    const progressLine = progressLineRef.current;
    if (!container || !track || !sticky || !progressLine) return;

    const handleHorizScroll = () => {
      const rect = container.getBoundingClientRect();
      const containerTop = container.offsetTop;
      const scrollY = window.scrollY;
      const containerHeight = container.offsetHeight;
      const viewportHeight = window.innerHeight;

      if (scrollY < containerTop) return;
      if (scrollY > containerTop + containerHeight - viewportHeight) return;

      const scrolled = scrollY - containerTop;
      const maxScroll = containerHeight - viewportHeight;
      const progress = Math.min(Math.max(scrolled / maxScroll, 0), 1);

      const trackWidth = track.scrollWidth - viewportHeight;
      track.style.transform = `translateX(-${progress * trackWidth}px)`;
      progressLine.style.width = `${progress * 100}%`;
    };

    window.addEventListener("scroll", handleHorizScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleHorizScroll);
  }, []);

  useEffect(() => {
    // IntersectionObserver for text reveals
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".reveal-on-scroll").forEach((el) => {
      observer.observe(el);
    });

    // Word-by-word reveals
    const wordObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const words = entry.target.querySelectorAll(".word");
            words.forEach((word) => {
              (word as HTMLElement).style.opacity = "1";
              (word as HTMLElement).style.transform = "translateY(0)";
            });
            wordObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    document.querySelectorAll(".word-reveal").forEach((el) => {
      wordObserver.observe(el);
    });

    // Image clip reveals
    const clipObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.clipPath = "inset(0% 0 0 0)";
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".clip-reveal").forEach((el) => {
      clipObserver.observe(el);
    });

    // Counter animation
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const target = parseInt(el.dataset.target || "0");
            const isYear = el.dataset.year === "true";
            if (isYear) {
              el.textContent = "2021";
              return;
            }
            let current = 0;
            const step = target / 40;
            const interval = setInterval(() => {
              current = Math.min(current + step, target);
              el.textContent = Math.floor(current) + (el.dataset.suffix || "");
              if (current >= target) clearInterval(interval);
            }, 30);
          }
        });
      },
      { threshold: 0.5 }
    );

    document.querySelectorAll(".count-up").forEach((el) => {
      counterObserver.observe(el);
    });

    return () => {
      observer.disconnect();
      wordObserver.disconnect();
      clipObserver.disconnect();
      counterObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    // Product card tilt
    const cards = document.querySelectorAll(".product-card");
    cards.forEach((card) => {
      card.addEventListener("mousemove", (e: any) => {
        const rect = (card as HTMLElement).getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const rotateX = ((e.clientY - centerY) / rect.height) * -8;
        const rotateY = ((e.clientX - centerX) / rect.width) * 8;
        (card as HTMLElement).style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02,1.02,1.02)`;
      });
      card.addEventListener("mouseleave", () => {
        (card as HTMLElement).style.transform = "perspective(1000px) rotateX(0) rotateY(0) scale3d(1,1,1)";
      });
    });
  }, []);

  useEffect(() => {
    // Footer parallax word
    const footerWord = footerWordRef.current;
    if (!footerWord) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            footerWord.style.opacity = "1";
            footerWord.style.transform = "translateY(0)";
          }
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(footerWord);
    return () => observer.disconnect();
  }, []);

  const wrapWords = (text: string) => {
    return text.split(" ").map((word, i) => (
      <span
        key={i}
        className="word"
        style={{
          display: "inline-block",
          opacity: 0,
          transform: "translateY(30px)",
          transition: `opacity 0.7s ease ${i * 0.08}s, transform 0.7s cubic-bezier(0.76,0,0.24,1) ${i * 0.08}s`,
          marginRight: "0.25em",
        }}
      >
        {word}
      </span>
    ));
  };

  return (
    <>
      {/* Grain Overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* Scroll Progress Bar */}
      <div
        ref={progressBarRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          height: "3px",
          width: "0%",
          background: "#C8A96E",
          zIndex: 9999,
          transition: "width 0.1s linear",
        }}
      />

      {/* Custom Cursor */}
      <div ref={cursorDotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={cursorRingRef} className="cursor-ring" aria-hidden="true">
        <span className="cursor-explore">EXPLORE</span>
      </div>

      {/* WhatsApp FAB */}
      <a
        href="https://wa.me/919172770574?text=Hi%2C%20I%27d%20like%20to%20enquire%20about%20your%20products."
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-fab"
        aria-label="WhatsApp Us"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>

      {/* NAVIGATION */}
      <nav
        ref={navRef}
        className={`sandstone-nav ${navScrolled ? "scrolled" : ""}`}
      >
        <div className="nav-logo">
          <span className="nav-logo-main">SANDSTONE</span>
          <span className="nav-logo-sub">by Sangram Enterprises</span>
        </div>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#products">Products</a>
          <a href="#why-us">Why Us</a>
          <a href="#contact">Contact</a>
          <a
            href="https://wa.me/919172770574?text=Hi%2C%20I%27d%20like%20to%20enquire%20about%20your%20products."
            target="_blank"
            rel="noopener noreferrer"
            className="nav-cta"
          >
            Enquire
          </a>
        </div>
      </nav>

      {/* SECTION 1 — HERO */}
      <section className="hero-section" ref={heroRef}>
        <div ref={heroBgRef} className="hero-bg" />
        <div ref={heroTextRef} className="hero-content">
          <div className="hero-left">
            <div className="hero-headline">
              <div className="hero-line hero-line-1">STONE.</div>
              <div className="hero-line hero-line-2">SAND.</div>
              <div className="hero-line hero-line-3">PUNE.</div>
            </div>
            <div className="hero-ctas">
              <a
                href="https://wa.me/919172770574?text=Hi%2C%20I%27d%20like%20to%20enquire%20about%20your%20products."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sand"
              >
                ENQUIRE NOW
              </a>
              <a href="#products" className="btn-outline">
                VIEW PRODUCTS
              </a>
            </div>
          </div>
          <div className="hero-right">
            <div className="hero-frame-outer">
              <div className="hero-frame-inner">
                <div className="hero-frame-texture" />
              </div>
            </div>
          </div>
        </div>
        <div className="hero-coords">
          18.4748°N &nbsp;73.8856°E &nbsp;•&nbsp; KONDHWA BUDRUK, PUNE
        </div>
        <div className="hero-scroll-indicator">
          <div className="scroll-line" />
          <span className="scroll-label">SCROLL</span>
        </div>
      </section>

      {/* SECTION 2 — MARQUEE */}
      <section className="marquee-section">
        <div className="marquee-track-wrapper">
          <div className="marquee-track">
            {Array.from({ length: 3 }).map((_, i) => (
              <span key={i} className="marquee-content">
                NATURAL STONE&nbsp;•&nbsp;PUNE'S FINEST&nbsp;•&nbsp;EST. 2021&nbsp;•&nbsp;RIVER PEBBLES&nbsp;•&nbsp;POLISHED STONES&nbsp;•&nbsp;LATERITE TILES&nbsp;•&nbsp;TERRACOTA JALIS&nbsp;•&nbsp;PLAYGROUND SAND&nbsp;•&nbsp;PREMIUM QUALITY&nbsp;•&nbsp;
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — ABOUT */}
      <section className="about-section" id="about">
        <div className="about-inner">
          <div className="about-left">
            <div className="about-deco-num">04</div>
            <div className="about-content">
              <div className="about-label reveal-on-scroll">OUR STORY</div>
              <h2 className="about-headline word-reveal">
                {wrapWords("Born from the earth. Built for Pune.")}
              </h2>
              <p className="about-body reveal-on-scroll">
                Since 2021, SANDSTONE by Sangram Enterprises has supplied
                Pune's builders, landscapers, and homeowners with premium
                natural stones and sands. Every material we carry is chosen for
                quality, durability, and natural beauty.
              </p>
              <div className="about-stats">
                <div className="stat-block reveal-on-scroll">
                  <div className="stat-number">
                    <span className="count-up" data-target="6" data-suffix="+">0+</span>
                  </div>
                  <div className="stat-label">Products</div>
                </div>
                <div className="stat-block reveal-on-scroll">
                  <div className="stat-number">
                    <span className="count-up" data-target="2021" data-year="true">2021</span>
                  </div>
                  <div className="stat-label">Est. Year</div>
                </div>
                <div className="stat-block reveal-on-scroll">
                  <div className="stat-number" style={{ fontFamily: "'Cormorant Garamond', serif", color: "#C8A96E" }}>
                    Pune
                  </div>
                  <div className="stat-label">Based In</div>
                </div>
              </div>
            </div>
          </div>
          <div className="about-right">
            <div className="about-img-1 clip-reveal" />
            <div className="about-img-2 clip-reveal" />
          </div>
        </div>
      </section>

      {/* SECTION 4 — PRODUCTS (Horizontal Scroll) */}
      <section
        id="products"
        ref={productsContainerRef}
        className="products-container"
      >
        <div ref={productsStickyRef} className="products-sticky">
          <div className="products-header">
            <div className="products-label">OUR COLLECTION</div>
            <h2 className="products-headline">Premium Materials</h2>
          </div>
          <div
            ref={productsTrackRef}
            className="products-track"
          >
            {PRODUCTS.map((product) => (
              <div
                key={product.id}
                className="product-card"
                style={{ transition: "transform 0.3s ease" }}
              >
                <div
                  className="product-image"
                  style={{ background: product.gradient }}
                >
                  <div className="product-num">{product.id}</div>
                  <div className="product-texture-lines" />
                </div>
                <div className="product-info">
                  <div className="product-category">{product.category}</div>
                  <div className="product-name">{product.name}</div>
                  <div className="product-aka">
                    Also known as: {product.aka}
                  </div>
                  <div className="product-uses">
                    {product.uses.map((use) => (
                      <span key={use} className="use-tag">
                        {use}
                      </span>
                    ))}
                  </div>
                  <a
                    href="https://wa.me/919172770574?text=Hi%2C%20I%27d%20like%20to%20enquire%20about%20your%20products."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="product-enquire"
                  >
                    ENQUIRE →
                  </a>
                </div>
              </div>
            ))}
          </div>
          <div className="products-progress">
            <div ref={progressLineRef} className="products-progress-line" />
          </div>
        </div>
      </section>

      {/* SECTION 5 — WHY US */}
      <section className="why-section" id="why-us">
        <div className="why-inner">
          <div className="why-label reveal-on-scroll">WHY CHOOSE US</div>
          <h2 className="why-headline word-reveal">
            {wrapWords("The standard for natural stone in Pune.")}
          </h2>
          <div className="why-grid">
            <div className="why-block reveal-on-scroll">
              <div className="why-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="#C8A96E" strokeWidth="1.5">
                  <circle cx="24" cy="24" r="20" />
                  <path d="M16 24l6 6 10-12" />
                </svg>
              </div>
              <div className="why-block-title">QUALITY YOU CAN FEEL</div>
              <p className="why-block-body">
                Every material hand-selected for consistency and natural
                integrity.
              </p>
            </div>
            <div className="why-block reveal-on-scroll">
              <div className="why-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="#C8A96E" strokeWidth="1.5">
                  <rect x="8" y="12" width="32" height="24" rx="2" />
                  <path d="M8 20h32M20 12v24" />
                </svg>
              </div>
              <div className="why-block-title">BULK & RETAIL BOTH</div>
              <p className="why-block-body">
                Whether you need 1 bag or 1000 bags, we supply with the same
                care.
              </p>
            </div>
            <div className="why-block reveal-on-scroll">
              <div className="why-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="#C8A96E" strokeWidth="1.5">
                  <path d="M24 8l4 8h8l-6.5 6 2.5 8L24 26l-8 4 2.5-8L12 16h8z" />
                  <circle cx="24" cy="38" r="3" />
                </svg>
              </div>
              <div className="why-block-title">PUNE-BASED, PUNE-FAST</div>
              <p className="why-block-body">
                Local yard means faster delivery, fresher stock, and real
                accountability.
              </p>
            </div>
            <div className="why-block reveal-on-scroll">
              <div className="why-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="#C8A96E" strokeWidth="1.5">
                  <path d="M12 8h24v32H12z" />
                  <path d="M18 18h12M18 24h12M18 30h8" />
                  <path d="M36 14l4 4-4 4" />
                </svg>
              </div>
              <div className="why-block-title">GST REGISTERED</div>
              <p className="why-block-body">
                Fully compliant invoicing for contractors, builders, and
                businesses.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — CONTACT */}
      <section className="contact-section" id="contact">
        <div className="contact-left">
          <h2 className="contact-headline word-reveal">
            {wrapWords("Let's Talk.")}
          </h2>
          <div className="contact-details">
            <div className="contact-item">
              <span className="contact-icon">📍</span>
              <span>Kondhwa Budruk, Pune – 411048</span>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📞</span>
              <a href="tel:+919172770574">+91 91727 70574</a>
            </div>
            <div className="contact-item">
              <span className="contact-icon">✉</span>
              <a href="mailto:sangramenterprises14@gmail.com">
                sangramenterprises14@gmail.com
              </a>
            </div>
            <div className="contact-item">
              <span className="contact-icon">🕐</span>
              <span>10AM – 7PM</span>
            </div>
          </div>
          <a
            href="https://wa.me/919172770574?text=Hi%2C%20I%27d%20like%20to%20enquire%20about%20your%20products."
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-btn"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="white" style={{ marginRight: "10px" }}>
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WHATSAPP US NOW
          </a>
          <div className="contact-instagram">
            <a
              href="https://www.instagram.com/sandstonepune"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C8A96E" strokeWidth="1.5">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="17.5" cy="6.5" r="1" fill="#C8A96E" />
              </svg>
              &nbsp;@sandstonepune
            </a>
          </div>
        </div>
        <div className="contact-right">
          <iframe
            title="SANDSTONE Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.4637!2d73.8856!3d18.4748!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2eabd!2sKondhwa+Budruk%2C+Pune%2C+Maharashtra+411048!5e0!3m2!1sen!2sin!4v1!5m2!1sen!2sin&style=feature:all|element:geometry|color:0x1a1814&style=feature:water|element:geometry|color:0x0a0a08"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "grayscale(80%) contrast(1.2) brightness(0.7)" }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      {/* SECTION 7 — FOOTER */}
      <footer className="footer-section">
        <div
          ref={footerWordRef}
          className="footer-bg-word"
          style={{
            opacity: 0,
            transform: "translateY(60px)",
            transition: "opacity 1.2s ease, transform 1.2s cubic-bezier(0.76,0,0.24,1)",
          }}
        >
          SANDSTONE
        </div>
        <div className="footer-content">
          <div className="footer-top">
            <div className="footer-logo">
              <span className="footer-logo-main">SANDSTONE</span>
              <span className="footer-logo-sub">by Sangram Enterprises</span>
            </div>
            <div className="footer-nav">
              <a href="#about">About</a>
              <a href="#products">Products</a>
              <a href="#why-us">Why Us</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
          <div className="footer-tagline">
            Natural Materials. Honest Prices. Pune's Own.
          </div>
          <div className="footer-instagram">
            <a
              href="https://www.instagram.com/sandstonepune"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C8A96E" strokeWidth="1.5">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="17.5" cy="6.5" r="1" fill="#C8A96E" />
              </svg>
            </a>
          </div>
          <div className="footer-bottom">
            <span className="footer-gst">GST: 27BUJPJ4194A1ZO</span>
            <span className="footer-copy">© 2025 SANDSTONE by Sangram Enterprises</span>
          </div>
        </div>
      </footer>
    </>
  );
}
