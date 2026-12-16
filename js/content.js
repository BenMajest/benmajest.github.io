/* ==========================================================================
   BEN MAJEST — SITE CONTENT

   This is the only file that needs editing to change what the site says.
   What shows on the site now is real: the reel and the bio. More projects
   and the contact details are left empty until the real ones are ready.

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

    /* MORE PROJECTS GO HERE. Nothing inside this note shows on the site.
       To add a project: copy the block between the two dashed lines, paste
       it just above this note, and fill it in.
       - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
    {
      title: "Project title",
      client: "Client name",
      category: "Commercial",
      year: "2026",
      video: "",
      still: "",
      description: "A line or two about this project.",
      credits: [
        ["Director", "Ben Majest"],
        ["Production company", "Name"],
      ],
    },
       - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
    */
  ],

  /* ------------------------------------------------------------------------
     ABOUT — each pair of quote marks is one paragraph.
     portrait is optional, e.g. "images/ben.jpg"
     ------------------------------------------------------------------------ */
  about: {
    paragraphs: [
      "Ben Majest is a NYC based film director.",
    ],
    portrait: "",
  },

  /* ------------------------------------------------------------------------
     CONTACT
     email   Shown as a link that opens the visitor's mail app.
     lines   Anything else: a rep, a production company, a phone number.
             link is optional (a web address, or "mailto:someone@example.com").

     All left empty, as now, the page says "Contact details coming soon."
     ------------------------------------------------------------------------ */
  contact: {
    email: "",
    lines: [
      { label: "Representation", text: "", link: "" },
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
