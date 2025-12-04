import { useEffect, useRef, useState } from "react";
import "./index.css";

export default function App() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [remainingCount, setRemainingCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [backendStatus, setBackendStatus] = useState("checking");
  const [showBackendPopup, setShowBackendPopup] = useState(false);
  const [backendStatusMessage, setBackendStatusMessage] = useState("Checking backend status...");
  const hidePopupTimerRef = useRef(null);
  const backendStatusRef = useRef("checking");
 
  // const PING_URL = "https://YOUR_BACKEND_URL/api/ping";
  const API_URL = import.meta.env.VITE_API_URL?.trim() || "";

  useEffect(() => {
    
    let intervalId;

    const buildUrl = (path) => (API_URL ? `${API_URL}${path}` : path);

    const clearHideTimer = () => {
      if (hidePopupTimerRef.current) {
        clearTimeout(hidePopupTimerRef.current);
        hidePopupTimerRef.current = null;
      }
    };

    const updatePopup = (status, message, autoHide = false) => {
      backendStatusRef.current = status;
      setBackendStatus(status);
      setBackendStatusMessage(message);
      setShowBackendPopup(true);

      if (autoHide) {
        clearHideTimer();
        hidePopupTimerRef.current = setTimeout(() => {
          setShowBackendPopup(false);
          hidePopupTimerRef.current = null;
        }, 2000);
      } else {
        clearHideTimer();
      }
    };

    const checkBackendHealth = async () => {
      // Skip health check if API_URL is not configured
      if (!API_URL) {
        // In production, API_URL should be set, but don't show error popup
        // Just silently skip the health check
        backendStatusRef.current = "offline";
        setBackendStatus("offline");
        setShowBackendPopup(false);
        return;
      }

      const previousStatus = backendStatusRef.current;
      const url = `${API_URL}/api/health`;
      
      try {
        // Create timeout controller for fetch
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000);
        
        const res = await fetch(url, { 
          method: "GET", 
          cache: "no-store",
          signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        
        if (!res.ok) {
          throw new Error(`Health check failed: ${res.status}`);
        }

        // Verify response is valid JSON
        const data = await res.json();
        if (!data || (data.status !== "ok" && data.status !== "OK")) {
          throw new Error("Invalid health check response");
        }
        
        // Server is online
        if (previousStatus !== "online") {
          // Server just came online - show success message and auto-hide
          updatePopup("online", "Backend is live and ready! ✅", true);
        } else {
          // Server was already online - update status silently and ensure popup is hidden
          backendStatusRef.current = "online";
          setBackendStatus("online");
          // Force hide popup if it's showing
          clearHideTimer();
          setShowBackendPopup(false);
        }
      } catch (error) {
        // Server is offline or unreachable
        if (previousStatus === "online") {
          // Server just went offline - show error
          updatePopup(
            "offline",
            "Backend is sleeping or unreachable. Auto-retrying every 5 seconds...",
            false
          );
        } else if (previousStatus === "checking") {
          // First check failed - show error
          updatePopup(
            "offline",
            "Backend is sleeping or unreachable. Auto-retrying every 5 seconds...",
            false
          );
        } else {
          // Already showing offline - keep showing the popup
          backendStatusRef.current = "offline";
          setBackendStatus("offline");
          setBackendStatusMessage("Backend is sleeping or unreachable. Auto-retrying every 5 seconds...");
          setShowBackendPopup(true);
        }
      }
    };

    checkBackendHealth();
    intervalId = setInterval(checkBackendHealth, 5000);

    return () => {
      clearInterval(intervalId);
      clearHideTimer();
    };
  }, [API_URL]);

  useEffect(() => {
    const fetchFeedbacks = async () => {
      setLoading(true);

      // Skip if API_URL is not configured
      if (!API_URL) {
        console.warn("API_URL not configured. Using LocalStorage.");
        const stored = localStorage.getItem("feedbacks");
        if (stored) {
          const parsed = JSON.parse(stored);
          const limited = parsed.slice(0, 9);
          setFeedbacks(limited);
          setTotalCount(parsed.length);
          setRemainingCount(Math.max(0, parsed.length - limited.length));
        }
        setLoading(false);
        return;
      }

      try {
        console.log("Fetching from:", `${API_URL}/api/feedbacks`);

        const res = await fetch(`${API_URL}/api/feedbacks`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });

        const data = await res.json();
        console.log("API response:", data);

        const allFeedbacks =
          (Array.isArray(data) && data) ||
          data.feedbacks ||
          data.data ||
          [];

        // Show top 9 feedbacks, but keep total count for summary
        const limitedFeedbacks = allFeedbacks.slice(0, 9);

        setFeedbacks(limitedFeedbacks);
        setTotalCount(allFeedbacks.length);
        setRemainingCount(Math.max(0, allFeedbacks.length - limitedFeedbacks.length));

        localStorage.setItem("feedbacks", JSON.stringify(allFeedbacks));
      } catch (err) {
        console.warn("Fetch failed. Using LocalStorage");

        const stored = localStorage.getItem("feedbacks");
        if (stored) {
          const parsed = JSON.parse(stored);
          const limited = parsed.slice(0, 9);
          setFeedbacks(limited);
          setTotalCount(parsed.length);
          setRemainingCount(Math.max(0, parsed.length - limited.length));
        }
      }

      setLoading(false);
    };

    fetchFeedbacks();
  }, [API_URL]);

  return (
    <>

      {/* NAV */}
      <header className="nav-wrap">
        <nav className="navbar container">
          <div className="brand">
            <div className="logo-mark">
              🍔
            </div>
            <div className="brand-text">
              <span className="brand-name">foodDash</span>
              <small className="brand-tag">Food Delivery & Growth Solutions</small>
            </div>
          </div>

          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#demos">Demo Websites</a></li>
            <li><a href="#growth">Growth</a></li>
            <li><a href="#features">Features</a></li>
            <li><a href="#works">How It Works</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>

          <a className="btn btn-cta" href="#contact">Get Started</a>
        </nav>
      </header>

      {/* HERO */}
      <section id="home" className="hero container fade-in">
        <div className="hero-left">
          <h1>Boost Your Restaurant's Growth with foodDash</h1>
          <p className="lead">
            Transform your food business with our comprehensive delivery platform. Increase orders, expand reach, and grow your revenue with cutting-edge technology and seamless customer experience.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-primary" href="#growth">See Growth Results</a>
            <a className="btn btn-outline" href="#pricing">View Pricing</a>
          </div>

          <div className="stats">
            <div className="stat"><strong>500+</strong><span>Restaurants</span></div>
            <div className="stat"><strong>250%</strong><span>Avg Growth</span></div>
            <div className="stat"><strong>24/7</strong><span>Support</span></div>
            <div className="stat"><strong>50K+</strong><span>Orders/Month</span></div>
          </div>
        </div>

        <div className="hero-right">
          <div className="mockup-card">
            <div className="growth-visual">
              <div className="growth-chart">
                <div className="chart-bar" style={{height: '60%'}}></div>
                <div className="chart-bar" style={{height: '75%'}}></div>
                <div className="chart-bar" style={{height: '90%'}}></div>
                <div className="chart-bar" style={{height: '100%'}}></div>
              </div>
              <p className="growth-label">Revenue Growth</p>
            </div>
          </div>
        </div>
      </section>

      {/* DEMO WEBSITES */}
      <section id="demos" className="demos container fade-in">
        <h2 className="section-title">Explore Live Demo Websites</h2>
        <p className="section-sub">
          See how your digital menu can look in action. These live demos showcase static menu websites with WhatsApp ordering flow.
        </p>

        <div className="demo-cards">
          <div className="demo-card">
            <div className="demo-icon">📱</div>
            <h3>QR Ordering Demo</h3>
            <p>
              A modern QR-based ordering experience where customers scan, browse the menu, and place orders directly via WhatsApp.
            </p>
            <a
              href="https://qr-ordering-eta.vercel.app/"
              className="btn btn-demo"
              target="_blank"
              rel="noopener noreferrer"
            >
              View QR Ordering Demo
            </a>
          </div>

          <div className="demo-card">
            <div className="demo-icon">🍽️</div>
            <h3>Menu Card Demo</h3>
            <p>
              A clean, elegant digital menu card experience that lets customers explore dishes and checkout through WhatsApp.
            </p>
            <a
              href="https://menu-card-gray.vercel.app/"
              className="btn btn-demo"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Menu Card Demo
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="about container fade-in">
        <h2 className="section-title">About foodDash</h2>
        <p className="section-sub">Empowering restaurants to reach new heights in the digital food delivery era</p>

        <div className="about-grid">
          <div className="about-left">
            <h3>Our Story</h3>
            <p>foodDash was born from a vision to help local restaurants thrive in the competitive food delivery market. We understand that great food deserves great technology.</p>
            <p>Today, foodDash powers hundreds of restaurants, cafes, and food businesses, helping them increase orders, streamline operations, and achieve sustainable growth.</p>

            <div className="mission">
              <h4>Our Mission</h4>
              <p>Democratize food delivery technology and make it accessible for restaurants of all sizes, from small family kitchens to large chains.</p>
            </div>
          </div>

          <div className="about-right">
            <h3>Why Choose foodDash?</h3>
            <ul className="why-list">
              <li><strong>Growth-Focused</strong><span>We measure success by your revenue growth and customer satisfaction.</span></li>
              <li><strong>Technology-Driven</strong><span>Simple yet powerful static menu website with WhatsApp integration for seamless ordering.</span></li>
              <li><strong>Customer-Centric</strong><span>Dedicated support team that understands your business needs.</span></li>
              <li><strong>Scalable Solutions</strong><span>Grow from startup to enterprise without changing platforms.</span></li>
            </ul>

            <div className="values">
              <span className="pill">Innovation</span>
              <span className="pill">Growth</span>
              <span className="pill">Reliability</span>
              <span className="pill">Partnership</span>
              <span className="pill">Success</span>
            </div>
          </div>
        </div>
      </section>

      {/* GROWTH METRICS */}
      <section id="growth" className="growth container fade-in">
        <h2 className="section-title">Real Growth, Real Results</h2>
        <p className="section-sub">See how foodDash has transformed restaurants and boosted their business</p>

        <div className="growth-showcase">
          <div className="growth-card">
            <div className="growth-image">
              <div className="growth-stat-large">
                <span className="stat-number">250%</span>
                <span className="stat-label">Average Revenue Increase</span>
              </div>
            </div>
            <h3>Revenue Growth</h3>
            <p>Restaurants using foodDash see an average revenue increase of 250% within 6 months. Our platform helps you reach more customers and increase order frequency.</p>
          </div>

          <div className="growth-card">
            <div className="growth-image">
              <div className="growth-stat-large">
                <span className="stat-number">3x</span>
                <span className="stat-label">Customer Reach Expansion</span>
              </div>
            </div>
            <h3>Market Expansion</h3>
            <p>Reach 3x more customers with your online menu. Customers can browse your menu anytime and order directly through WhatsApp messages.</p>
          </div>

          <div className="growth-card">
            <div className="growth-image">
              <div className="growth-stat-large">
                <span className="stat-number">40%</span>
                <span className="stat-label">Operational Efficiency</span>
              </div>
            </div>
            <h3>Efficiency Gains</h3>
            <p>Reduce operational costs by 40% with streamlined order management through WhatsApp. Simple, direct communication with customers.</p>
          </div>
        </div>

        <div className="growth-metrics">
          <div className="metric-item">
            <div className="metric-icon">📈</div>
            <div className="metric-content">
              <h4>Order Volume Growth</h4>
              <p className="metric-value">+180%</p>
              <p className="metric-desc">Average increase in monthly orders</p>
            </div>
          </div>
          <div className="metric-item">
            <div className="metric-icon">👥</div>
            <div className="metric-content">
              <h4>Customer Base</h4>
              <p className="metric-value">+320%</p>
              <p className="metric-desc">Growth in active customers</p>
            </div>
          </div>
          <div className="metric-item">
            <div className="metric-icon">⭐</div>
            <div className="metric-content">
              <h4>Customer Rating</h4>
              <p className="metric-value">4.8/5</p>
              <p className="metric-desc">Average customer satisfaction</p>
            </div>
          </div>
          <div className="metric-item">
            <div className="metric-icon">💼</div>
            <div className="metric-content">
              <h4>Business Expansion</h4>
              <p className="metric-value">65%</p>
              <p className="metric-desc">Clients opened new locations</p>
            </div>
          </div>
        </div>

        <div className="growth-timeline">
          <h3>Growth Journey Timeline</h3>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-marker">1</div>
              <div className="timeline-content">
                <h4>Week 1: Setup & Launch</h4>
                <p>Static menu website setup, menu integration, and WhatsApp checkout configuration. Your restaurant goes live with online menu access.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker">2</div>
              <div className="timeline-content">
                <h4>Week 2-4: Customer Discovery</h4>
                <p>Customers discover your menu online and place orders via WhatsApp messages. Initial order flow begins.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker">3</div>
              <div className="timeline-content">
                <h4>Month 2-3: Growth Phase</h4>
                <p>Word-of-mouth spreads, more customers browse your static menu and order through WhatsApp. Revenue starts increasing.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker">4</div>
              <div className="timeline-content">
                <h4>Month 4+: Sustained Growth</h4>
                <p>Steady growth with regular customers ordering through WhatsApp. Your static menu website becomes a key sales channel.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="features container fade-in">
        <h2 className="section-title">Powerful Features for Growth</h2>
        <p className="section-sub">Everything you need to scale your food delivery business</p>

        <div className="features-grid">
          <div className="feature"><div className="feature-icon">🤖</div><h4>Automated Operations</h4><p>Smart order management and streamlined operations.</p></div>
          <div className="feature"><div className="feature-icon">💳</div><h4>Payment Integration</h4><p>Multiple payment options for seamless checkout experience.</p></div>
          <div className="feature"><div className="feature-icon">🎯</div><h4>Marketing Tools</h4><p>Built-in promotions, loyalty programs, and customer engagement tools.</p></div>
          <div className="feature"><div className="feature-icon">🔔</div><h4>Smart Notifications</h4><p>Automated order updates and customer communication.</p></div>
          <div className="feature"><div className="feature-icon">🌐</div><h4>Static Menu Website</h4><p>Beautiful, customizable menu website for your brand.</p></div>
          <div className="feature"><div className="feature-icon">💬</div><h4>WhatsApp Integration</h4><p>Seamless food checkout through WhatsApp messages.</p></div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="works" className="works container fade-in">
        <h2 className="section-title">How It Works</h2>
        <p className="section-sub">Simple steps to accelerate your restaurant's growth</p>

        <div className="steps">
          <div className="step"><div className="step-num">1</div><h4>Sign Up & Setup</h4><p>Create your account and complete your restaurant profile.</p></div>
          <div className="step"><div className="step-num">2</div><h4>Menu Integration</h4><p>Add your menu items, prices, and high-quality food images.</p></div>
          <div className="step"><div className="step-num">3</div><h4>Go Live</h4><p>Launch your online ordering and start accepting orders.</p></div>
          <div className="step"><div className="step-num">4</div><h4>Grow & Scale</h4><p>Monitor your menu performance and use marketing tools to grow your business.</p></div>
        </div>

        <div className="center-cta">
          <a href="#contact" className="btn btn-primary large">Start Your Growth Journey Today</a>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="pricing container fade-in">
        <h2 className="section-title">Flexible Pricing Plans</h2>
        <p className="section-sub">Choose the plan that fits your business needs</p>

        <div className="pricing-cards">
          <div className="price-card">
            <h3>Starter</h3>
            <p className="price">₹1,999 <span>/month</span></p>
            <ul>
              <li>Online Menu Showcase Website</li>
              <li>Up to 50 Menu Items</li>
              <li>Professional & Responsive Design</li>
              <li>Email & Basic Support</li>
              <li>Menu Category Listing (Starters / Main Course / Beverages / etc.)</li>
              <li>Food Images & Description Support</li>
              <li>Business Hours & Contact Info Display</li>
              <li>Google Maps Location Embed</li>
            </ul>
            <a className="btn btn-outline" href="#contact">Get Started</a>
          </div>

          <div className="price-card highlight">
            <h3>Growth</h3>
            <p className="price">₹2,999 <span>/month</span></p>
            <ul>
              <li>Everything in Starter</li>
              <li>Unlimited Menu Items</li>
              <li>Enhanced WhatsApp Integration</li>
              <li>Loyalty Program</li>
              <li>Priority Support</li>
            </ul>
            <a className="btn btn-primary" href="#contact">Get Started</a>
          </div>

          <div className="price-card">
            <h3>Enterprise</h3>
            <p className="price">Custom <span>/month</span></p>
            <ul>
              <li>Everything in Growth</li>
              <li>Multi-Location Support</li>
              <li>Custom Integrations</li>
              <li>Dedicated Account Manager</li>
              <li>24/7 Priority Support</li>
              <li>Custom Features</li>
            </ul>
            <a className="btn btn-outline" href="#contact">Contact Sales</a>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS / SUCCESS STORIES */}
      <section className="testimonials container fade-in">
        <h2 className="section-title">Success Stories</h2>
        <p className="section-sub">
          {feedbacks.length > 0 
            ? `Hear from ${totalCount} customers who transformed their business with foodDash`
            : "Hear from restaurants that transformed their business with foodDash"
          }
        </p>
        
        {feedbacks.length > 0 ? (
          <>
            <div className="test-grid">
              {feedbacks.map((feedback) => (
                <div key={feedback._id || feedback.id} className="test-card">
                  <h4>{feedback.name}</h4>
                  <p>"{feedback.message}"</p>
                  <div className="test-rating">
                    {Array(parseInt(feedback.rating)).fill('⭐').join('')}
                  </div>
                  <small style={{color: 'var(--muted)', fontSize: '0.85rem', display: 'block', marginTop: '0.5rem'}}>
                    {feedback.date || new Date(feedback.createdAt || feedback.date).toLocaleDateString()}
                  </small>
                </div>
              ))}
            </div>
            
            {remainingCount > 0 && (
              <div style={{
                textAlign: 'center',
                marginTop: '2rem',
                padding: '1.5rem',
                background: 'linear-gradient(145deg, var(--card), var(--bg-dark))',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid rgba(255,255,255,0.08)'
              }}>
                <p style={{
                  color: 'var(--muted-light)',
                  fontSize: '1.1rem',
                  margin: 0
                }}>
                  <strong style={{color: 'var(--primary)'}}>+{remainingCount}</strong> more {remainingCount === 1 ? 'feedback' : 'feedbacks'} from our customers
                </p>
              </div>
            )}
          </>
        ) : (
        <div className="test-grid">
          <div className="test-card">
            <h4>Spice Kitchen</h4>
            <p>"foodDash helped us increase our orders by 300% in just 4 months. The platform is intuitive and the support team is incredible!"</p>
            <div className="test-rating">⭐⭐⭐⭐⭐</div>
          </div>
          <div className="test-card">
            <h4>Burger Junction</h4>
              <p>"Our revenue has doubled since joining foodDash. The WhatsApp ordering feature made it so easy for customers to place orders. Highly recommended!"</p>
            <div className="test-rating">⭐⭐⭐⭐⭐</div>
          </div>
          <div className="test-card">
            <h4>Pizza Paradise</h4>
              <p>"The static menu website and WhatsApp ordering helped us reach more customers. We've expanded to 3 new locations thanks to foodDash!"</p>
            <div className="test-rating">⭐⭐⭐⭐⭐</div>
          </div>
        </div>
        )}
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact container fade-in">
        <h2 className="section-title">Get Started Today</h2>
        <p className="section-sub">Ready to grow your restaurant business? Let's talk!</p>

        <div className="contact-box">
          <div className="contact-info">
            <div className="info-row"><strong>Call us at</strong><span>+91 7769987067</span></div>
            <div className="info-row"><strong>Email</strong><span>khanadnanpathan186@gmail.com</span></div>
            <div className="info-row"><strong>Office</strong><span>Nande, Maharashtra, India</span></div>
            <a className="btn btn-whatsapp" href="https://wa.me/917769987067" target="_blank">Chat on WhatsApp</a>
          </div>

          <form
            className="contact-form"
            onSubmit={(e) => {
              e.preventDefault();
              window.open("https://wa.me/917769987067", "_blank");
            }}
          >
            <input type="text" placeholder="Your name" required />
            <input type="text" placeholder="Restaurant name" required />
            <input type="tel" placeholder="Phone / WhatsApp number" required />
            <input type="email" placeholder="Email address" required />
            <textarea rows="4" placeholder="Tell us about your business (optional)"></textarea>
            <button type="submit" className="btn btn-primary">Request Demo</button>
          </form>
        </div>
      </section>

      {/* FEEDBACK */}
      <section id="feedback" className="feedback container fade-in">
        <h2 className="section-title">Share Your Feedback</h2>
        <p className="section-sub">We'd love to hear from you! Your feedback helps us improve.</p>

        <div className="feedback-container">
          <form
            className="feedback-form"
            onSubmit={async (e) => {
              e.preventDefault();
              setLoading(true);
              
              const formData = new FormData(e.target);
              const feedbackData = {
                name: formData.get('name'),
                email: formData.get('email'),
                message: formData.get('message'),
                rating: formData.get('rating')
              };

              if (!API_URL) {
                alert('Backend URL not configured. Please set VITE_API_URL environment variable.');
                setLoading(false);
                return;
              }

              try {
                const url = `${API_URL}/api/feedbacks`;
                console.log('Submitting feedback to:', url);
                console.log('Feedback data:', feedbackData);
                
                const response = await fetch(url, {
                  method: 'POST',
                  headers: {
                    'Content-Type': 'application/json',
                  },
                  body: JSON.stringify(feedbackData),
                });

                console.log('Response status:', response.status);
                console.log('Response ok:', response.ok);

                if (response.ok) {
                  const savedFeedback = await response.json();
                  console.log('Feedback saved:', savedFeedback);
                  // Format the feedback to match display format
                  const formattedFeedback = {
                    ...savedFeedback,
                    date: new Date(savedFeedback.date || savedFeedback.createdAt).toLocaleDateString()
                  };
                  // Update feedbacks and counts
                  const updatedFeedbacks = [formattedFeedback, ...feedbacks].slice(0, 9);
                  setFeedbacks(updatedFeedbacks);
                  setTotalCount(totalCount + 1);
                  setRemainingCount(Math.max(0, totalCount + 1 - updatedFeedbacks.length));
                  e.target.reset();
                  alert("Thank you for your feedback!");
                } else {
                  const errorText = await response.text();
                  console.error('Error response:', errorText);
                  let errorMessage = 'Unknown error';
                  try {
                    const error = JSON.parse(errorText);
                    errorMessage = error.error || errorMessage;
                  } catch (e) {
                    errorMessage = errorText || `Server error: ${response.status}`;
                  }
                  alert(`Failed to submit feedback: ${errorMessage}`);
                }
              } catch (error) {
                console.error('Error submitting feedback:', error);
                console.error('Error details:', error.message);
                alert(`Failed to submit feedback: ${error.message || 'Please make sure the backend server is running on port 5000'}`);
              } finally {
                setLoading(false);
              }
            }}
          >
            <input type="text" name="name" placeholder="Your name" required />
            <input type="email" name="email" placeholder="Your email" required />
            <select name="rating" required className="rating-select">
              <option value="">Select rating</option>
              <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
              <option value="4">⭐⭐⭐⭐ Very Good</option>
              <option value="3">⭐⭐⭐ Good</option>
              <option value="2">⭐⭐ Fair</option>
              <option value="1">⭐ Poor</option>
            </select>
            <textarea name="message" rows="4" placeholder="Your feedback..." required></textarea>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit Feedback'}
            </button>
          </form>

        </div>
      </section>




      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="f-left">
            <div className="brand small">
              <div className="logo-mark">🍔</div>
              <div className="brand-text">
                <span className="brand-name">foodDash</span>
                <small className="brand-tag">Food Delivery & Growth Solutions</small>
              </div>
            </div>
          </div>
          <div className="f-right">
            <p>© 2025 foodDash. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {showBackendPopup && (
        <div className={`backend-status-popup ${backendStatus}`}>
          <span className="status-dot" aria-hidden="true" />
          <div className="status-text">
            <span className="status-title">
              {backendStatus === "online"
                ? "Backend Live"
                : backendStatus === "offline"
                ? "Backend Sleeping"
                : "Waking Backend"}
            </span>
            <span className="status-message">{backendStatusMessage}</span>
          </div>
        </div>
      )}

    </>
  );
}
