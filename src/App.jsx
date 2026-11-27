import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import GalleryPage from './pages/GalleryPage';
import BlogPage from './pages/BlogPage';
import PostDetailPage from './pages/PostDetailPage';
import ContactPage from './pages/ContactPage';
import TestimonyFormPage from './pages/TestimonyFormPage';
import EventsPage from './pages/EventsPage';
import EventDetailPage from './pages/EventDetailPage';
import {
  MeditationFacilitatorPage,
  OshoPage,
  CentersPage,
  CenterDetailPage,
  InfoPage,
} from './pages/StaticContentPages';

function ScrollToTopOnRoute() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTopOnRoute />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/gallery/" element={<GalleryPage />} />
        <Route path="/namans-blog/" element={<BlogPage mode="blog" />} />
        <Route path="/osho-says/" element={<BlogPage mode="osho-says" />} />
        <Route path="/category/:slug/" element={<BlogPage mode="category" />} />
        <Route path="/tag/:slug/" element={<BlogPage mode="tag" />} />
        <Route path="/contact-us/" element={<ContactPage />} />
        <Route path="/testimony-form/" element={<TestimonyFormPage />} />
        <Route path="/events/" element={<EventsPage />} />
        <Route path="/event/:slug/" element={<EventDetailPage />} />
        <Route path="/meditation-facilitator/" element={<MeditationFacilitatorPage />} />
        <Route path="/osho/" element={<OshoPage />} />
        <Route path="/osho-meditation-centers-in-india/" element={<CentersPage />} />

        {/* Individual Osho Center Pages */}
        <Route path="/osho-nisarga/" element={<CenterDetailPage />} />
        <Route path="/osho-dham/" element={<CenterDetailPage />} />
        <Route path="/osho-sanzen-meditation-center/" element={<CenterDetailPage />} />
        <Route path="/osho-mandakini-meditation-centre/" element={<CenterDetailPage />} />
        <Route path="/oshogram/" element={<CenterDetailPage />} />
        <Route path="/osho-om-bodhisatva-commune/" element={<CenterDetailPage />} />
        <Route path="/osho-vatika-rajkot/" element={<CenterDetailPage />} />
        <Route path="/osho-ganga-dham-rishikesh/" element={<CenterDetailPage />} />
        <Route path="/osho-silence-valley-hoshiarpur/" element={<CenterDetailPage />} />
        <Route path="/om-m-oshomeru-mystica/" element={<CenterDetailPage />} />
        <Route path="/osho-divine-doors-nepal/" element={<CenterDetailPage />} />
        <Route path="/osho-tapoban-nepal/" element={<CenterDetailPage />} />

        {/* Static Info Pages */}
        <Route
          path="/meditation/"
          element={
            <InfoPage
              title="Meditation"
              subtitle="What meditation is and how active meditation brings stillness into daily life"
              paragraphs={[
                'Meditation is not concentration or forcing the mind to be quiet. It is a state of relaxed, loving witnessing — bringing awareness to whatever you are doing.',
                'Osho active meditations such as Dynamic, Kundalini, Nadabrahma, and Mystic Rose help release repressed tension in the body and mind so silence can happen effortlessly.',
              ]}
            />
          }
        />
        <Route
          path="/kuch-meri-kalam-se/"
          element={
            <InfoPage
              title="Kuch Meri Kalam Se"
              subtitle="Reflections and poetry by Swami Deva Naman"
              paragraphs={[
                'Personal reflections, short poems, and heartfelt insights written along the inner journey of meditation, friendship, and silence.',
                'When words emerge from stillness, they become a reminder of our own natural joy and gratitude.',
              ]}
            />
          }
        />
        <Route
          path="/cookie-policy-uk/"
          element={
            <InfoPage
              title="Cookie Policy (UK)"
              subtitle="Information about cookies and site preferences"
              paragraphs={[
                'This website uses minimal functional preferences (such as language selection and session state) to provide a smooth browsing experience.',
                'No personal information is sold or shared with third-party advertisers.',
              ]}
            />
          }
        />

        {/* Single Blog Posts & Fallback */}
        <Route path="/the-way-of-the-heart/" element={<PostDetailPage />} />
        <Route path="/mystic-rose/" element={<PostDetailPage />} />
        <Route path="/osho-mystic-rose/" element={<PostDetailPage />} />
        <Route path="/mystery-of-love-2026/" element={<PostDetailPage />} />
        <Route path="/osho-born-again-meditative-therapy-group/" element={<PostDetailPage />} />
        <Route path="/guru-purnima-osho-nisarga/" element={<PostDetailPage />} />
        <Route path="/we-start-feeling-at-home-with-existence/" element={<PostDetailPage />} />
        <Route
          path="/meditation-is-a-way-of-settling-in-oneself-at-the-innermost-core-of-your-being-2/"
          element={<PostDetailPage />}
        />
        <Route path="/the-body-is-your-friend-it-is-not-your-enemy/" element={<PostDetailPage />} />
        <Route path="/a-religious-mind-is-a-nonphilosophical-mind/" element={<PostDetailPage />} />
        <Route path="/the-master-functions-as-a-friend-3/" element={<PostDetailPage />} />
        <Route path="/meditation-is-not-an-effort-against-the-mind-2/" element={<PostDetailPage />} />
        <Route path="/let-sannyas-be-the-turning-point-3/" element={<PostDetailPage />} />
        <Route path="/unless-you-know-yourself/" element={<PostDetailPage />} />
        <Route
          path="/one-falls-in-love-with-god-there-is-infinite-splendour/"
          element={<PostDetailPage />}
        />
        <Route path="*" element={<HomePage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
