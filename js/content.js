/* All the text and pictures behind the menus.
   Facts come from ungdomskulturhuset.com, godsbanen.dk and aakb.dk / dokk1.dk (checked 14 Dec 2026).

   slides   = the slideshow on the chapter page (one picture = no slideshow)
   label    = the word in the menu
   image    = file in /images
   heading  = big line above the text
   text     = one string per paragraph (can be left out)                     */

const PLACES = {

  ukh: {
    slides: [
      { image: "ukh-hero.jpg",    alt: "Wall of photos from life at UKH" },
      { image: "ukh-slide-2.jpg", alt: "Colourful screen prints on a tiled wall" },
      { image: "ukh-slide-3.jpg", alt: "Large photo collage in the hallway" },
      { image: "ukh-slide-4.jpg", alt: "Hands shaping clay on the wheel" }
    ],
    items: {
      about: {
        label: "About UKH", image: "ukh-about.jpg", alt: "Crowd in front of the UKH neon sign at night",
        heading: "A COMMUNITY<br>A CULTURAL PLATFORM",
        text: [
          "A non-profit culture house only for people aged 15–30, founded by Aarhus Kommune in 2015.",
          "Aim: the shortest possible path from idea to action. Any young person can walk in and use the house as they wish.",
          "Permanent staff support young people and their projects."
        ]
      },
      darkroom: {
        label: "Darkroom and Art", image: "ukh-darkroom.jpg", alt: "Enlargers in the darkroom",
        heading: "DEVELOP YOUR<br>OWN FILM",
        text: [
          "Develop analogue film, make paper prints, and hang the results on UKH's walls.",
          "60 kr for 4 hours, or 100 kr for 6 hours over two days. Chemicals and paper are included.",
          "Know your way around? Book on the darkroom door. New to it? Join a workshop first."
        ]
      },
      music: {
        label: "Music and sound", image: "ukh-music.jpg", alt: "Guitars, mixer and keyboard in the rehearsal room",
        heading: "NO BAND ROOM YET?<br>BORROW THIS ONE",
        text: [
          "Guitar, bass, keys and electronic drums are ready in the rehearsal room. There is a recording studio too.",
          "Book 3-hour slots, max two a week, on +45&nbsp;41&nbsp;87&nbsp;45&nbsp;44.",
          "Get a short equipment intro before you use the rooms on your own."
        ]
      },
      ceramics: {
        label: "Ceramics", image: "ukh-ceramics.jpg", alt: "Hands shaping a small clay bowl",
        heading: "A WHOLE DAY<br>FOR 45 KR",
        text: [
          "Drop in during opening hours. Clay is 20 kr per kilo, and most tools are there.",
          "Wheels are booked in 3-hour blocks, by phone or on the list in the workshop.",
          "The workshop is self-help, so start with a course if you are completely new."
        ]
      },
      screenprinting: {
        label: "Screenprinting", image: "ukh-screenprinting.jpg", alt: "Colourful screen prints on a tiled wall",
        heading: "SHIRTS, POSTERS,<br>TOTE BAGS",
        text: [
          "Free with your own frame and products.",
          "Or rent a frame for a month for 150 kr, with emulsion and cleaning included.",
          "No booking. You get an intro on your first visit."
        ]
      },
      sewing: {
        label: "Sewing", image: "ukh-sewing.jpg", alt: "Sewing machine by the window",
        heading: "PATCH IT, REWORK IT,<br>MAKE IT",
        text: [
          "Ten sewing machines, one of them an overlocker.",
          "Fabric, thread and yarn that you are welcome to use.",
          "Open whenever UKH is open: Mon–Thu 9–21, Fri 12–17."
        ]
      },
      "3dprint": {
        label: "3D Printing", image: "ukh-3dprint.jpg", alt: "A 3D model being prepared on a laptop",
        heading: "TAKE THE COURSE,<br>THEN PRINT",
        text: [
          "The access course is 200 kr and includes one free print.",
          "After that you print on your own, at 5 kr per 10 grams.",
          "Need help? There is an open workshop on Tuesdays 18–20."
        ]
      },
      rooms: {
        label: "Room rentals", image: "ukh-rooms.jpg", alt: "Handwritten sign: knock before you enter",
        heading: "A SPACE<br>OF YOUR OWN",
        text: [
          "16 project rooms for rehearsing, studios and offices, rented six months at a time.",
          "700 kr per m² per year, the same rate for every room.",
          "Applications open in December and June."
        ]
      },
      practical: {
        label: "Practical Info", image: "ukh-practical.jpg", alt: "The entrance to UKH",
        heading: "COME BY<br>FOR A COFFEE",
        text: [
          "Grethe Scheuers Allé 5B, 8000 Aarhus C",
          "Mon–Thu 9–21, Fri 12–17. Closed at weekends. Ages 15–30.",
          "+45 41 87 45 44<br>ukh@mkb.aarhus.dk",
          "<a class=\"credits-link\" href=\"credits.html\">Photo credits</a>"
        ]
      }
    }
  },

  godsbanen: {
    slides: [
      { image: "god-hero.jpg",    alt: "Welder at work in the metal workshop" },
      { image: "god-slide-2.jpg", alt: "Roller with orange ink on a printing plate" },
      { image: "god-slide-3.jpg", alt: "Hands and tools around a wooden block" },
      { image: "god-slide-4.jpg", alt: "A silver ring being sawn at the bench" }
    ],
    items: {
      about: {
        label: "ABOUT", image: "god-about.jpg", alt: "Three people walking towards Godsbanen",
        heading: "10,500 m² OF CULTURE",
        text: [
          "An old freight station turned into 10,500 m² of culture, with eight open workshops anyone can walk into.",
          "Open to everyone, from beginners to professional artists, entrepreneurs making prototypes and people doing hobby projects or repairs.",
          "\"Help to self-help\": you do the work, and staff give advice and guidance. Laser jobs are the exception."
        ]
      },
      wood: {
        label: "WOOD", image: "god-wood.jpg", alt: "Two people at a table saw",
        heading: "FROM CHAIR LEG TO SHED",
        text: [
          "Fix a chair leg, or build a bench, a guitar or a garden shed. The machines and the know-how are here.",
          "60 kr per hour, max 240 kr a day when you buy your wood in the workshop.",
          "No booking: first come, first served. Always talk to staff before you start."
        ]
      },
      metal: {
        label: "METAL", image: "god-hero.jpg", alt: "Welder at work in the metal workshop",
        heading: "WELD YOUR OWN",
        text: [
          "Bench legs, railings, an outdoor kitchen or your own furniture design.",
          "60 kr per hour, max 240 kr a day when you buy your materials there. Small MAG welding jobs are included.",
          "You do the work, and staff guide you."
        ]
      },
      ceramics: {
        label: "CERAMICS", image: "god-ceramics.jpg", alt: "Two pairs of hands at a pottery wheel",
        heading: "SIX WHEELS, FOUR KILNS",
        text: [
          "Clay and tools are ready, so you don't need to bring anything. A staff member is always there.",
          "60 kr entry, plus materials and firing.",
          "Book your spot up to a month ahead at bookkeramik.godsbanen.dk."
        ]
      },
      textile: {
        label: "TEXTILE", image: "god-textile.jpg", alt: "Hands working at a craft table",
        heading: "PRINT IT, DYE IT, STITCH IT",
        text: [
          "Screen printing, linocut, dyeing, leather and sewing.",
          "40 kr per hour or 120 kr for a full day, plus materials.",
          "Mon–Tue 14–19, Wed–Thu 10–16, first Saturday of the month 10–15."
        ]
      },
      jewellery: {
        label: "JEWELLERY", image: "god-jewellery.jpg", alt: "A silver ring being sawn at the bench",
        heading: "CAST YOUR OWN RING",
        text: [
          "Five goldsmith benches, shared tools, and sand casting in copper, bronze and silver.",
          "40 kr per hour, max 120 kr a day, plus materials.",
          "You need at least a beginner jewellery course first."
        ]
      },
      graphics: {
        label: "GRAPHICS", image: "god-graphics.jpg", alt: "Hands rolling ink onto a plate",
        heading: "FROM ZINE TO GALLERY PRINT",
        text: [
          "Lay it out, print it and bind it in the same room.",
          "20 kr to start, then 20 kr per 20 minutes, plus your prints.",
          "Art prints up to 110 cm wide can be ordered by email: kunstprint@godsbanen.dk."
        ]
      },
      courses: {
        label: "COURSES", image: "god-courses.jpg", alt: "People around the tables at a course",
        heading: "NEVER TOUCHED A WELDER?",
        text: [
          "Start with a course. They run all year, outside normal opening hours.",
          "Clay, linocut, screen printing, metal, wood, jewellery, dyeing and leather.",
          "Dates and prices are in the calendar at godsbanen.dk."
        ]
      },
      practical: {
        label: "PRACTICAL INFO", image: "god-practical.jpg", alt: "The glass entrance to Godsbanen",
        heading: "HOW TO GET IN",
        text: [
          "Workshop entrance: Kjeld Tolstrups Gade 5, 8000 Aarhus C.",
          "Most workshops: Mon–Tue 14–21, Wed–Thu 10–16, first Saturday of the month 10–15.",
          "Closed for Christmas 21 Dec 2026 – 3 Jan 2027.",
          "<a class=\"credits-link\" href=\"credits.html\">Photo credits</a>"
        ]
      }
    }
  },

  makerlab: {
    slides: [
      { image: "maker-hero.jpg", alt: "People working at the tables in MakerLab" }
    ],
    items: {
      about: {
        label: "About", image: "maker-about.jpg", mobileImage: "maker-about-mobile.jpg", alt: "Evening session in MakerLab",
        heading: "A makerspace to experiment",
        text: [
          "Run by Aarhus Bibliotekerne on level 2.2 of Dokk1.",
          "Open most Wednesdays and some Saturdays (see Open Lab). Entry is free; you pay only for materials.",
          "Staff help you at the machines, but you decide what you make."
        ]
      },
      laser: {
        label: "Laser Cutting", image: "maker-laser.jpg", alt: "Laser head over red acrylic",
        heading: "Draw it, send it, cut it",
        text: [
          "An 80-watt laser that cuts and engraves cardboard, acrylic, MDF and plywood.",
          "Bring an .svg or .dxf file. Work area about 70 × 50 cm.",
          "Sheets from 10 kr, bought in the lab."
        ]
      },
      "3dprint": {
        label: "3D Printing", image: "maker-3dprint.jpg", alt: "3D printer making a blue object",
        heading: "30 øre a gram",
        text: [
          "Prusa, Bambu and resin printers. Build size about 20 × 20 × 20 cm.",
          "Bring an .stl or .obj file on your laptop, or email it ahead.",
          "Staff introduce you to the printers."
        ]
      },
      machines: {
        label: "Small machines", image: "maker-machines.jpg", alt: "Visitors around small machines",
        heading: "Stickers, moulds and robots",
        text: [
          "Vinyl cutter, heat press, vacuum former, acrylic bender, soldering irons and a drawing robot.",
          "Make stickers, T-shirt prints, chocolate moulds, or repair your electronics."
        ]
      },
      materials: {
        label: "Materials and prices", image: "maker-materials.jpg", alt: "A case of small bottles with blue caps on a table",
        heading: "Only pay for what you use",
        text: [
          "3D print: 0.30 kr per gram<br>Vinyl: 1 kr per cm",
          "Cardboard 10 kr<br>MDF 23 kr<br>Birch plywood 55 kr<br>Clear acrylic 70 kr"
        ]
      },
      openlab: {
        label: "Open Lab", image: "maker-openlab.jpg", alt: "People with laptops around a table",
        heading: "Wednesdays, the doors open",
        text: [
          "Usually Wednesdays 15–18, plus some Saturdays. Free drop-in, from age 12.",
          "It's not a class. Bring your own project, and staff show you the machines.",
          "See the next date at aakb.dk."
        ]
      },
      practical: {
        label: "Practical info", image: "maker-practical.jpg", alt: "MakerLab seen from the entrance",
        heading: "Finding the lab",
        text: [
          "Level 2.2, Dokk1, Hack Kampmanns Plads 2, 8000 Aarhus C.",
          "The light rail stops right at the building.",
          "dokk1-makerlab@mkb.aarhus.dk",
          "<a class=\"credits-link\" href=\"credits.html\">Photo credits</a>"
        ]
      }
    }
  }
};
