/* ==========================================================================
   BEN MAJEST — SITE CONTENT

   This is the only file that needs editing to change what the site says.
   The first project (the reel) is real. Everything else below is still
   PLACEHOLDER text until the real details go in.

   Rules of thumb:
   - Keep the quote marks and the commas exactly as they are.
   - Leave something as "" (empty quotes) to hide it on the site.
   - Projects appear on the site in the order they are listed here.
   ========================================================================== */

window.SITE = {
  name: "Ben Majest",
  role: "Director",

  /* ------------------------------------------------------------------------
     WORK — one block per project.

     title        The project's name.
     client       Who it was for (brand, artist, studio). Optional.
     category     Kind of work, e.g. "Commercial", "Music video", "Short film".
     year         Year it came out.
     video        The Vimeo or YouTube link, pasted from the browser's address bar.
     still        A picture for the grid, e.g. "images/project-one.jpg"
                  (16:9, around 2000 pixels wide works well). A full web
                  address of a picture works too.
     featured     true makes it the big full-width one. Use it once, or not at all.
     description  A sentence or two. Optional.
     credits      Pairs of ["Role", "Name"]. Optional.
     ------------------------------------------------------------------------ */
  projects: [
    {
      /* Real: Ben's reel. The still is Vimeo's own thumbnail for this video. */
      title: "Director's Reel",
      client: "",
      category: "",
      year: "2026",
      video: "https://vimeo.com/1188234762/ae96863595",
      still: "https://i.vimeocdn.com/video/2152448519-e6020a18342acec3856eff9b2a4bcc5abf50189ad34b13180edf199875118926-d_1920",
      featured: true,
      description: "",
      credits: [],
    },
    {
      title: "Project Two",
      client: "Client name",
      category: "Category",
      year: "2026",
      video: "",
      still: "",
      description: "A line or two about this project goes here.",
      credits: [
        ["Director", "Ben Majest"],
        ["Production company", "Name"],
      ],
    },
    {
      title: "Project Three",
      client: "Client name",
      category: "Category",
      year: "2025",
      video: "",
      still: "",
      description: "A line or two about this project goes here.",
      credits: [
        ["Director", "Ben Majest"],
        ["Production company", "Name"],
      ],
    },
    {
      title: "Project Four",
      client: "Client name",
      category: "Category",
      year: "2025",
      video: "",
      still: "",
      description: "A line or two about this project goes here.",
      credits: [
        ["Director", "Ben Majest"],
        ["Production company", "Name"],
      ],
    },
    {
      title: "Project Five",
      client: "Client name",
      category: "Category",
      year: "2024",
      video: "",
      still: "",
      description: "A line or two about this project goes here.",
      credits: [
        ["Director", "Ben Majest"],
        ["Production company", "Name"],
      ],
    },
    {
      title: "Project Six",
      client: "Client name",
      category: "Category",
      year: "2024",
      video: "",
      still: "",
      description: "A line or two about this project goes here.",
      credits: [
        ["Director", "Ben Majest"],
        ["Production company", "Name"],
      ],
    },
  ],

  /* ------------------------------------------------------------------------
     ABOUT — each pair of quote marks is one paragraph.
     portrait is optional, e.g. "images/ben.jpg"
     ------------------------------------------------------------------------ */
  about: {
    paragraphs: [
      "Ben's bio goes here. Two or three short paragraphs work well: where he is based, the kind of work he directs, and what he cares about in it.",
      "A second paragraph can cover the people and companies he has worked with, and any screenings or awards worth naming.",
    ],
    portrait: "",
  },

  /* ------------------------------------------------------------------------
     CONTACT
     email   Shown as a link that opens the visitor's mail app.
     lines   Anything else: a rep, a production company, a phone number.
             link is optional (a web address, or "mailto:someone@example.com").
     ------------------------------------------------------------------------ */
  contact: {
    email: "name@example.com",
    lines: [
      { label: "Representation", text: "Company name", link: "" },
    ],
  },

  /* ------------------------------------------------------------------------
     LINKS — shown on the contact page and at the bottom of every page.
     Paste the full address, e.g. "https://vimeo.com/username".
     Left empty, a link does not appear.
     ------------------------------------------------------------------------ */
  links: [
    { label: "Vimeo", url: "" },
    { label: "Instagram", url: "" },
  ],
};
