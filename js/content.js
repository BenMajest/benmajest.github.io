/* ==========================================================================
   BEN MAJEST — SITE CONTENT

   This is the only file that needs editing to change what the site says.
   The site is one page: the name, the reel, a line about Ben under the
   reel, and the contact details under that. Further projects are left
   out until the real ones are ready.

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
     featured     true makes it the big one that plays right on the page.
                  Projects without it appear underneath as smaller pictures
                  that each open a page of their own.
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
     BIO — the line about Ben, under the reel.
     ------------------------------------------------------------------------ */
  bio: "Ben Majest is a NYC based film director.",

  /* ------------------------------------------------------------------------
     CONTACT — shown on the page, right under the line about Ben.
     email   Shown as it is, with no heading and no label, as a link that
             opens the visitor's mail app.
     lines   Anything else: a rep, a production company, a phone number.
             Each shows with its label in front, so visitors can tell them
             apart. link is optional (a web address, or
             "mailto:someone@example.com").

     With all of it left empty, no contact section shows.
     ------------------------------------------------------------------------ */
  contact: {
    email: "inquire@benmajest.nyc",
    lines: [
      { label: "Representation", text: "", link: "" },
    ],
  },

  /* ------------------------------------------------------------------------
     LINKS — shown with the contact details, each with its label in front.
     Paste the full address, e.g. "https://vimeo.com/username".
     Left empty, a link does not appear.
     ------------------------------------------------------------------------ */
  links: [
    { label: "Vimeo", url: "" },
    { label: "Instagram", url: "" },
  ],
};
