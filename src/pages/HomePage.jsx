import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import HeroSlider from '../components/HeroSlider';
import TestimonialCarousel from '../components/TestimonialCarousel';
import { HeartOutlineSvg, HeartSolidSvg } from '../components/Icons';
import { SITE_INFO, HOME_BLOG_POSTS, EVENTS } from '../data/siteData';

export default function HomePage() {
  const [likedIds, setLikedIds] = useState({});

  const toggleLike = (id) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const upcomingEvent = EVENTS[0];

  return (
    <main>
      <HeroSlider />

      {/* Welcome Header */}
      <section className="content-container">
        <div className="welcome-header-block">
          <h3 className="swami-subtitle">Swami Deva Naman</h3>
          <h2 className="welcome-title">Welcome to my website</h2>
          <p className="welcome-tagline">Its my pleasure to share my work with you !</p>
        </div>

        {/* Two-column Meditation Facilitator Intro */}
        <div className="two-col-section">
          <div>
            <img
              src={SITE_INFO.welcomePhotoUrl}
              alt="Deva Naman"
              style={{ width: '100%', height: 'auto', borderRadius: 2 }}
            />
          </div>

          <div className="rich-copy">
            <h1 className="coral-h1">Meditation facilitator</h1>
            <p>
              <strong>D</strong>eepening &amp; enjoying life by facilitating meditation camps and
              meditative therapy groups all over India for years.
            </p>
            <p>
              As a{' '}
              <Link to="/meditation/" className="inline-link">
                meditation
              </Link>{' '}
              facilitator, I offer meditative therapy groups like
            </p>
            <ul>
              <li>
                <Link to="/osho-mystic-rose/" className="inline-link">
                  <strong>Osho Mystic Rose</strong>
                </Link>
              </li>
              <li>
                <Link to="/osho-born-again-meditative-therapy-group/" className="inline-link">
                  <strong>Osho Born Again</strong>
                </Link>
              </li>
              <li>
                <strong>Osho No Mind</strong>
              </li>
            </ul>
            <p>
              and meditation camps on various themes like{' '}
              <strong>&ldquo;Love &amp; Prayer&ldquo;</strong>,{' '}
              <Link to="/the-way-of-the-heart/" className="inline-link">
                <strong>&ldquo;The way of the Heart&ldquo;</strong>
              </Link>
              ,{' '}
              <Link to="/guru-purnima-osho-nisarga/" className="inline-link">
                <strong>&ldquo;Bhakti&ldquo;</strong>
              </Link>
              ,{' '}
              <Link to="/guru-purnima-osho-nisarga/" className="inline-link">
                <strong>&ldquo;Guru Purnima&ldquo;</strong>
              </Link>
              , <strong>&ldquo;Sufism&ldquo;</strong>.
            </p>
          </div>
        </div>

        {/* Full-width Meditation Facilitator & Importance of Meditation */}
        <div className="rich-copy" style={{ marginTop: 22 }}>
          <p>
            I am known by many different titles like life coach, meditation teacher, Meditation
            facilitator and therapist, and am often invited to facilitate Osho meditation camps
            &amp; meditative therapy groups at various meditation centers and{' '}
            <Link to="/osho-meditation-centers-in-india/" className="inline-link">
              ashrams in India
            </Link>{' '}
            and Nepal. My expertise in both fields allows me to guide individuals towards a deeper
            understanding of themselves and their inner peace through the practice of meditation.
          </p>

          <h4 className="coral-h4">What is Meditation Facilitator ?</h4>
          <p>
            A meditation facilitator is someone who guides and supports people in their meditation
            practice. A meditation facilitator does not teach meditation, but rather creates a
            conducive environment for people to meditate and explore their own inner experience. A
            meditation facilitator may use various tools and techniques, such as music, sound,
            breath, movement, visualization, or mindfulness, to help people relax and focus their
            attention.
          </p>
          <p>
            A meditation facilitator may also offer feedback, encouragement, or suggestions to help
            people deepen their meditation and overcome any challenges or difficulties they may
            encounter. A meditation facilitator may work with individuals or groups, in person or
            online, in various settings, such as wellness centers, schools, workplaces, or retreats.
          </p>
          <p>
            A meditation facilitator should have a personal meditation practice and a good
            understanding of the benefits and principles of meditation. A meditation facilitator
            should also have good communication skills, empathy, patience, and respect for the
            diversity and uniqueness of each person&rsquo;s meditation journey.
          </p>

          <h4 className="coral-h4">Importance of meditation</h4>
          <p>
            In today&rsquo;s lifestyle mostly everyone feel stress and anxiety also many suffered
            with depression &amp; low energy, Meditation is a practice that can benefit your
            physical, emotional, and mental health in various ways. Some of the benefits of
            meditation are:
          </p>
          <ul>
            <li>
              It can help you improve your self-awareness, self-image, positive thoughts, and outlook
              on life.
            </li>
            <li>
              It can stabilize your blood circulation, blood pressure, heartbeat, metabolism, sleep
              quality, and immune function.
            </li>
            <li>
              It can lower your stress, slow your mental aging, and enhance your ability to make
              quick decisions in stressful situations.
            </li>
            <li>It can take many forms and can be combined with many spiritual practices.</li>
            <li>It can also be used to refocus your attention on something calming.</li>
            <li>It can help to reduce stress and anxiety.</li>
          </ul>

          <div className="more-btn-wrap">
            <Link to="/meditation-facilitator/" className="more-btn">
              More
            </Link>
          </div>

          <p>
            <strong>Osho about Meditation &ndash;</strong> &ldquo;Meditation is a quality of being
            that you bring to the act. It is not a particular act, it is not that you do this then
            it is meditation &ndash; that you sit in a certain posture, <em>siddhasana</em>, and you
            keep your spine erect, and you keep your eyes closed or you look at the tip of your nose
            or you watch your breath, then it is meditation &ndash; no, these are just devices for
            the beginners&hellip;
          </p>
          <p>
            &ldquo;Do you know that the words meditation and medicine come from the same root?
            Meditation is a kind of medicine; its use is only for the time being. Once you have
            learned the quality, then you need not do any particular meditation, then the meditation
            has to spread all over your life. Only when you are meditative twenty-four hours a day
            then can you attain, then you have attained. Even sleeping is meditation.&rdquo;
          </p>
        </div>

        {/* Hobbyist Photographer */}
        <div className="two-col-section" style={{ marginTop: 48, alignItems: 'center' }}>
          <div className="rich-copy">
            <h2 className="coral-h2">Hobbyist Photographer</h2>
            <p>
              Photography is not only my hobby it is my passion too, as a nature lover I love to be
              with my camera most of the time and trying to click pictures.
            </p>
            <p>
              To me, photography is not about cameras, gadgets or tricks. Its about capturing those
              moments that make life meaningful.
            </p>
            <p>
              Check my{' '}
              <Link to="/gallery/" className="inline-link">
                gallery
              </Link>
            </p>
          </div>

          <div>
            <img
              src={SITE_INFO.photographerPhotoUrl}
              alt="Deva Naman Photographer"
              style={{ width: '100%', height: 'auto', borderRadius: 2 }}
            />
          </div>
        </div>

        <hr className="solid-divider" />

        {/* A Wanderer */}
        <section style={{ paddingBottom: 16 }}>
          <h2 className="coral-h2">A Wanderer</h2>
          <img
            src={SITE_INFO.wandererPhotoUrl}
            alt="Deva Naman at Khardung La"
            className="wanderer-img"
          />
          <div className="wanderer-caption">
            <p style={{ margin: '0 0 10px' }}>
              I consider my self as a <strong>wanderer</strong>, not only of inner path but outer
              world too.
            </p>
            <p style={{ margin: 0 }}>
              This whole world is full of <strong>adventures</strong> &amp; <strong>beauty</strong>{' '}
              to explore, So I am keep <strong>wandering</strong>.
            </p>
          </div>
        </section>

        <hr className="dotted-divider" />

        {/* From My Blog */}
        <section>
          <h3 className="coral-h3">
            <Link to="/namans-blog/">From my blog</Link>
          </h3>

          <div className="blog-cards-grid">
            {HOME_BLOG_POSTS.map((post) => {
              const isLiked = !!likedIds[post.id];
              const count = post.likes + (isLiked ? 1 : 0);
              return (
                <article key={post.id} className="home-blog-card">
                  <Link to={post.slug} className="home-blog-thumb">
                    <img src={post.image} alt={post.title} />
                  </Link>
                  <div className="home-blog-body">
                    <h3 className="home-blog-title">
                      <Link to={post.slug}>{post.title}</Link>
                    </h3>
                    <p className="home-blog-excerpt">{post.excerpt}</p>

                    <button
                      type="button"
                      className={`ulike-pill-btn${isLiked ? ' liked' : ''}`}
                      onClick={() => toggleLike(post.id)}
                      aria-label={`Like ${post.title}`}
                    >
                      <HeartSolidSvg size={14} color={isLiked ? '#c43e3e' : '#555555'} />
                      <span>+{count}</span>
                    </button>

                    <Link to={post.slug} className="home-blog-readmore">
                      READ MORE &raquo;
                    </Link>
                  </div>
                  <div className="home-blog-footer">
                    {post.date} &nbsp;&bull;&nbsp; {post.commentsLabel}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Heart Dotted Divider */}
        <div className="heart-divider">
          <div className="heart-divider-line" />
          <div className="heart-divider-icon">
            <HeartOutlineSvg size={18} />
          </div>
          <div className="heart-divider-line" />
        </div>

        {/* Love of friends */}
        <section>
          <h3 className="coral-h3">Love of friends</h3>
          <TestimonialCarousel />
        </section>
      </section>

      {/* Upcoming Meditation Camps & Therapy Groups */}
      <section className="upcoming-banner" aria-label="Upcoming Meditation Camps & Therapy Groups">
        <div className="upcoming-card">
          <h3 className="upcoming-heading">Upcoming Meditation Camps &amp; Therapy Groups</h3>

          <div className="upcoming-event-row">
            <div className="upcoming-date-col">
              <div className="upcoming-month">{upcomingEvent.monthShort}</div>
              <div className="upcoming-day">{upcomingEvent.dayNum}</div>
            </div>
            <div>
              <div className="upcoming-meta">{upcomingEvent.dateRange}</div>
              <h4 className="upcoming-title">
                <Link to={upcomingEvent.slug}>{upcomingEvent.title}</Link>
              </h4>
            </div>
          </div>

          <Link to="/events/" className="view-calendar-link">
            View Calendar
          </Link>
        </div>
      </section>
    </main>
  );
}
