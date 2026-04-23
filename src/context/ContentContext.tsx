import React, { createContext, useContext, useState, useEffect } from "react";

interface Content {
  hero: {
    title: string;
    subtitle: string;
    ctaMain: string;
    ctaSecondary: string;
  };
  about: {
    title: string;
    description: string;
    mission: string;
    vision: string;
  };
  contact: {
    phone: string;
    email: string;
    hours: string;
  };
}

const defaultContent: Content = {
  hero: {
    title: "We Build Websites That Grow Your Business",
    subtitle: "Elite web design and high-performance solutions engineered for startups and B2B growth. We turn visitors into customers with high-converting, premium architectures.",
    ctaMain: "Get Your Website",
    ctaSecondary: "Contact Us"
  },
  about: {
    title: "Bridging Quality and Business Growth",
    description: "AB Web Studio was born from a simple realization: most websites look good but fail to grow businesses. Basista and Anuj founded this agency to provide high-end, conversion-focused solutions that actually impact the bottom line.",
    mission: "To empower B2B brands with digital platforms that command authority and generate elite leads.",
    vision: "To become the global standard for high-performance web development and business digital strategy."
  },
  contact: {
    phone: "9702622622",
    email: "abwebstudio354@gmail.com",
    hours: "1:00 PM – 10:00 PM"
  }
};

interface ContentContextType {
  content: Content;
  updateContent: (newContent: Partial<Content>) => void;
  isAdmin: boolean;
  login: (user: string, pass: string) => boolean;
  logout: () => void;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export const ContentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [content, setContent] = useState<Content>(() => {
    const saved = localStorage.getItem("ab_studio_content");
    return saved ? JSON.parse(saved) : defaultContent;
  });
  const [isAdmin, setIsAdmin] = useState(() => localStorage.getItem("ab_studio_admin") === "true");

  useEffect(() => {
    localStorage.setItem("ab_studio_content", JSON.stringify(content));
  }, [content]);

  const updateContent = (newContent: Partial<Content>) => {
    setContent(prev => ({ ...prev, ...newContent }));
  };

  const login = (user: string, pass: string) => {
    if (user === "Admin123" && pass === "ABSTUDIO") {
      setIsAdmin(true);
      localStorage.setItem("ab_studio_admin", "true");
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdmin(false);
    localStorage.removeItem("ab_studio_admin");
  };

  return (
    <ContentContext.Provider value={{ content, updateContent, isAdmin, login, logout }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => {
  const context = useContext(ContentContext);
  if (!context) throw new Error("useContent must be used within ContentProvider");
  return context;
};
