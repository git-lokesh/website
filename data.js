/**
 * PORTFOLIO DATA
 * -----------------------------------------------------------------------------
 * Edit this file to add, update, or remove items on your site.
 *
 * 1. EXPERIENCE: Add objects to the `experience` array below.
 *    When `experience` is empty ([]), the Experience section and nav link stay hidden.
 *
 *    Example entry to copy & paste inside `experience: [ ... ]`:
 *    {
 *      role: "Data Analyst Intern",
 *      organization: "Company Name",
 *      period: "May 2026 - Aug 2026",
 *      location: "Remote",
 *      points: [
 *        "Built automated Python and SQL reporting pipelines.",
 *        "Created dashboards to track operational KPIs."
 *      ]
 *    },
 *
 * 2. PROJECTS: Add or remove objects in the `projects` array.
 *    `tech` can be an array of strings or a single string.
 *
 * 3. CONTACTS: Add, edit, or remove links in the `contacts` array.
 */

window.PORTFOLIO_DATA = {
  experience: [
    // Paste experience entries here.
  ],

  projects: [
    {
      title: "Local PDF RAG Chat",
      tech: ["Python", "Streamlit", "Ollama", "FAISS", "Llama 3.1"],
      points: [
        "Offline Retrieval-Augmented Generation system to chat with PDF documents.",
        "Uses FAISS embeddings and local Llama 3.1 (8B) with a chat-style Streamlit interface."
      ],
      url: "https://github.com/git-lokesh/RAG_pdf.git",
      linkLabel: "View on GitHub"
    },
    {
      title: "WikiScraper",
      tech: ["Python", "BeautifulSoup", "Requests", "Pandas"],
      points: [
        "Scraper for links, paragraphs, and tables from Wikipedia.",
        "Exports cleaned data to CSV & JSON using pandas."
      ],
      url: "https://github.com/git-lokesh/WikiScraper.git",
      linkLabel: "View on GitHub"
    },
    {
      title: "Support Management Dashboard",
      tech: ["Python", "Pandas", "Matplotlib", "Streamlit"],
      points: [
        "Real-time analytics for 2,000+ support tickets.",
        "Visualized trends, categories & SLA compliance."
      ],
      url: "https://github.com/git-lokesh/support-management.git",
      linkLabel: "View on GitHub"
    },
    {
      title: "Stock Price Time Series Analysis & Forecasting",
      tech: ["Python", "Streamlit", "Pandas", "Statsmodels", "pmdarima", "Matplotlib"],
      points: [
        "Streamlit dashboard for analyzing and forecasting stock prices using classical time series techniques.",
        "Includes stationarity testing (ADF), decomposition, and forecasting with Moving Average, ARIMA, and SARIMA models."
      ],
      url: "https://github.com/git-lokesh/stock_app.git",
      linkLabel: "View on GitHub"
    }
  ],

  contacts: [
    {
      label: "Email",
      value: "lokeshofficial2212@gmail.com",
      href: "mailto:lokeshofficial2212@gmail.com"
    },
    {
      label: "GitHub",
      value: "@git-lokesh",
      href: "https://github.com/git-lokesh"
    },
    {
      label: "X",
      value: "@_L0KESH",
      href: "https://x.com/_L0KESH"
    },
    {
      label: "LinkedIn",
      value: "Lokesh D",
      href: "https://www.linkedin.com/in/lokesh-d-191266258"
    }
  ]
};
