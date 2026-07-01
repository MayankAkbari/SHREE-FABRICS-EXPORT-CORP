'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  FabricProduct, Review, BlogPost, QuoteRequest, FAQItem,
  INITIAL_FABRICS, INITIAL_REVIEWS, INITIAL_BLOGS, INITIAL_FAQS 
} from '@/data/mockData';

interface AppContextType {
  fabrics: FabricProduct[];
  reviews: Review[];
  blogs: BlogPost[];
  faqs: FAQItem[];
  quotes: QuoteRequest[];
  currency: string;
  setCurrency: (currency: string) => void;
  addReview: (review: Omit<Review, 'id' | 'date' | 'status' | 'verifiedBuyer'>) => void;
  updateReviewStatus: (id: string, status: 'approved' | 'pending' | 'highlighted') => void;
  addQuoteRequest: (quote: Omit<QuoteRequest, 'id' | 'date' | 'status'>) => void;
  updateQuoteStatus: (id: string, status: QuoteRequest['status']) => void;
  addFabric: (fabric: FabricProduct) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [fabrics, setFabrics] = useState<FabricProduct[]>(INITIAL_FABRICS);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [blogs] = useState<BlogPost[]>(INITIAL_BLOGS);
  const [faqs] = useState<FAQItem[]>(INITIAL_FAQS);
  const [quotes, setQuotes] = useState<QuoteRequest[]>([
    {
      id: 'QT-2026-891',
      date: 'July 1, 2026',
      name: 'Arthur Pendelton',
      company: 'Savile Row Bespoke Tailors',
      email: 'a.pendelton@savilerow.co.uk',
      phone: '+44 20 7946 0921',
      country: 'United Kingdom',
      fabricCategory: 'Woven Fabrics',
      estimatedVolume: '3,000 Meters',
      targetGSM: '240 GSM',
      targetWidth: '60"',
      destinationPort: 'Southampton Port (CIF)',
      notes: 'Need Super 120s poly-wool blend in custom navy pin stripe.',
      status: 'Quoted'
    },
    {
      id: 'QT-2026-892',
      date: 'July 2, 2026',
      name: 'Sofia Al-Mansoor',
      company: 'Emirates Luxury Home & Hospitality',
      email: 'procurement@emiratesluxury.ae',
      phone: '+971 4 392 8810',
      country: 'United Arab Emirates',
      fabricCategory: 'Linen Fabrics',
      estimatedVolume: '8,500 Meters',
      targetGSM: '185 GSM',
      targetWidth: '56"',
      destinationPort: 'Jebel Ali Port Dubai (DDP)',
      notes: 'Requiring European flax certified linen for 5-star resort drapery.',
      status: 'Reviewing'
    }
  ]);
  const [currency, setCurrency] = useState<string>('USD ($)');

  // Load state from localStorage on client side if available
  useEffect(() => {
    const savedReviews = localStorage.getItem('sf_reviews');
    if (savedReviews) {
      try { setReviews(JSON.parse(savedReviews)); } catch (e) {}
    }
    const savedQuotes = localStorage.getItem('sf_quotes');
    if (savedQuotes) {
      try { setQuotes(JSON.parse(savedQuotes)); } catch (e) {}
    }
  }, []);

  const addReview = (newRevData: Omit<Review, 'id' | 'date' | 'status' | 'verifiedBuyer'>) => {
    const newRev: Review = {
      ...newRevData,
      id: `REV-${Date.now()}`,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      status: 'pending',
      verifiedBuyer: true
    };
    const updated = [newRev, ...reviews];
    setReviews(updated);
    localStorage.setItem('sf_reviews', JSON.stringify(updated));
  };

  const updateReviewStatus = (id: string, status: 'approved' | 'pending' | 'highlighted') => {
    const updated = reviews.map(r => r.id === id ? { ...r, status } : r);
    setReviews(updated);
    localStorage.setItem('sf_reviews', JSON.stringify(updated));
  };

  const addQuoteRequest = (newQuoteData: Omit<QuoteRequest, 'id' | 'date' | 'status'>) => {
    const newQuote: QuoteRequest = {
      ...newQuoteData,
      id: `QT-2026-${Math.floor(100 + Math.random() * 900)}`,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      status: 'New'
    };
    const updated = [newQuote, ...quotes];
    setQuotes(updated);
    localStorage.setItem('sf_quotes', JSON.stringify(updated));
  };

  const updateQuoteStatus = (id: string, status: QuoteRequest['status']) => {
    const updated = quotes.map(q => q.id === id ? { ...q, status } : q);
    setQuotes(updated);
    localStorage.setItem('sf_quotes', JSON.stringify(updated));
  };

  const addFabric = (fabric: FabricProduct) => {
    setFabrics(prev => [fabric, ...prev]);
  };

  return (
    <AppContext.Provider value={{
      fabrics,
      reviews,
      blogs,
      faqs,
      quotes,
      currency,
      setCurrency,
      addReview,
      updateReviewStatus,
      addQuoteRequest,
      updateQuoteStatus,
      addFabric
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
