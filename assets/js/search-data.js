// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "Home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "news-two-papers-were-accepted-to-iclr-2026-combinatorial-rising-bandits-and-experience-based-knowledge-correction-for-robust-planning-in-minecraft",
          title: 'Two papers were accepted to ICLR 2026: Combinatorial Rising Bandits and Experience-based Knowledge...',
          description: "",
          section: "News",},{id: "news-pat-planning-after-trial-for-efficient-test-time-code-generation-was-accepted-to-acl-2026",
          title: 'PaT: Planning-after-Trial for Efficient Test-Time Code Generation was accepted to ACL 2026.',
          description: "",
          section: "News",},{id: "news-confidence-gated-transductive-test-generation-for-code-reranking-was-accepted-to-findings-of-emnlp-2026",
          title: 'Confidence-Gated Transductive Test Generation for Code Reranking was accepted to Findings of EMNLP...',
          description: "",
          section: "News",},{id: "news-recognized-as-a-top-reviewer-for-neurips-2026",
          title: 'Recognized as a Top Reviewer for NeurIPS 2026.',
          description: "",
          section: "News",},{id: "news-rising-multi-armed-bandits-with-known-horizons-was-accepted-to-iclr-2027",
          title: 'Rising Multi-Armed Bandits with Known Horizons was accepted to ICLR 2027.',
          description: "",
          section: "News",},{id: "news-successfully-defended-my-ph-d-thesis",
          title: 'Successfully defended my Ph.D. thesis.',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%79%73%79%6F%6F%6E%39%37@%70%6F%73%74%65%63%68.%61%63.%6B%72", "_blank");
        },
      },{
        id: 'social-inspire',
        title: 'Inspire HEP',
        section: 'Socials',
        handler: () => {
          window.open("https://inspirehep.net/authors/1010907", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/youngsik-yoon", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=s82gfdAAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
