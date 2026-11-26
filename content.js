/* ---------- trip content (authored by Claude, 2026-11-26) ---------- */
var HOME = { n: "Port Orleans Riverside", a: "1251 Riverside Dr, Lake Buena Vista, FL 32830", arr: "Disney resort" };
var P = {
  lebanon: { n: "Lebanon, Indiana", a: "Lebanon, IN", arr: "I-65 exit 140" },
  smiths: { n: "Buc-ee's Smiths Grove", a: "4001 Smiths Grove-Scottsville Rd, Smiths Grove, KY 42171", arr: "I-65 exit 38" },
  adairsville: { n: "Buc-ee's Adairsville", a: "601 Union Grove Rd SE, Adairsville, GA 30103", arr: "I-75 exit 310" },
  fortvalley: { n: "Buc-ee's Fort Valley", a: "7001 Russell Pkwy, Fort Valley, GA 31030", arr: "I-75 exit 144" },
  lakecity: { n: "Lake City, Florida", a: "Lake City, FL", arr: "I-75 exit 427" },
  mk: { n: "Magic Kingdom", a: "Magic Kingdom Park, Lake Buena Vista, FL", arr: "Walt Disney World" },
  springs: { n: "Disney Springs", a: "1486 Buena Vista Dr, Lake Buena Vista, FL 32830", arr: "Lake Buena Vista" },
  marco: { n: "Marco Island", a: "Marco Island, FL", arr: "Collier County" }
};

/* ---------- decisions (picks are saved on the device) ---------- */
var DECISIONS = [
  { id: "xmasnight", day: "dec25", dayLabel: "Fri Dec 25", title: "Christmas evening",
    q: "Everyone will have slept in a van, and tomorrow starts at 6:15 AM.",
    rec: "A",
    options: [
      { k: "A", label: "Presents in the room, lights out by 8:00", sub: "Pool, an easy dinner, presents, bed." },
      { k: "B", label: "Boat to Disney Springs first", sub: "A 20 to 25 minute boat ride to see the Christmas trees and the snowfall. It is free, but it makes for a late night." }
    ],
    why: "A protects the park day. Pick B only if everyone napped." },
  { id: "parknight", day: "dec26", dayLabel: "Sat Dec 26", title: "How the park day ends",
    q: "The Christmas fireworks are at 8:00 PM. Getting there with four small kids takes an afternoon break at the hotel.",
    rec: "A",
    options: [
      { k: "A", label: "Afternoon break, back for the fireworks", sub: "Bus to Riverside at 1:30 PM for naps and the pool. Back at 5:15 PM for dinner, a ride and the 8:00 PM show." },
      { k: "B", label: "Stay through the 3:00 PM parade, then done", sub: "No bus rides back and forth. You are at the pool by 4:30 PM and skip the fireworks." }
    ],
    why: "A gets the girls the castle fireworks. B is the easier day." }
];

/* ---------- bookings & to-dos (status is saved on the device) ---------- */
var BOOK_GROUPS = [
  { id: "now", title: "Do this week", sub: "Rooms and tickets for Christmas week can sell out." },
  { id: "dec", title: "Before December 18", sub: "" },
  { id: "week", title: "The week before you leave", sub: "" },
  { id: "done", title: "Already booked", sub: "" }
];
var BOOKINGS = [
  { id: "rooms", group: "now", title: "Two rooms at Port Orleans Riverside", forWhen: "Dec 25 to 27 · room only", deadline: "Now",
    how: "On Nov 26 it was **$429 a night per room**, about $1,930 for both with tax. One room for two adults and the three little ones, one for one adult and your oldest. Refundable until 8 days before check-in. [Disney's rates page](https://disneyworld.disney.go.com/resorts/port-orleans-resort-riverside/rates-rooms/)" },
  { id: "link", group: "now", title: "Call Disney to link the two rooms", forWhen: "Right after booking", deadline: "Now",
    how: "Ask for rooms near each other and away from the refurbishment work. Nearby rooms are a request, not a guarantee." },
  { id: "tickets", group: "now", title: "Five Magic Kingdom tickets", forWhen: "Sat Dec 26 · 3 adults and 2 kids · one day, one park", deadline: "Now",
    how: "**$1,129 with tax**: $214 per adult and $209 per child. The two youngest are free under 3. Skip the room-and-ticket package, which needs a 2-day ticket. [Disney tickets](https://disneyworld.disney.go.com/admission/tickets/)" },
  { id: "app", group: "dec", title: "Set up the My Disney Experience app", forWhen: "All three adults", deadline: "Before Dec 18",
    how: "Sign in, link both rooms and all five tickets, and put everyone on one Family & Friends list. Then do online check-in with a 3:30 PM arrival and turn on room-ready texts." },
  { id: "ll", group: "dec", title: "Lightning Lane Multi Pass", forWhen: "Booking opens Fri Dec 18 at 6:00 AM Central", deadline: "Dec 18",
    how: "About **$240** for five at the $45 cap. Pick **Peter Pan's Flight** for 9:00 to 10:00 AM, **Winnie the Pooh** for mid-morning, and **Buzz Lightyear** or **Pirates** for the evening." },
  { id: "van", group: "dec", title: "Rental van details", forWhen: "Before pickup", deadline: "Before Dec 18",
    how: "Confirm it seats seven with luggage and fits three car seats and a booster. Put every driver on the agreement. Ask how tolls are billed." },
  { id: "hours", group: "week", title: "Recheck park hours and parade times", forWhen: "Week of Dec 21", deadline: "Dec 21",
    how: "Disney often extends hours close to the date. If opening moves to 8:00 AM, early entry moves to 7:30 AM." },
  { id: "weather", group: "week", title: "Check the Christmas Eve forecast", forWhen: "Indiana and Kentucky", deadline: "Dec 23",
    how: "Snow or ice there is the main risk to the overnight drive. If it looks bad, leave earlier or plan a hotel in Nashville." },
  { id: "host", group: "week", title: "Message the Airbnb host", forWhen: "Arriving the afternoon of Dec 27", deadline: "Dec 21",
    how: "Your booking starts the 26th, so tell them you arrive a day late, and get the address into the GPS." },
  { id: "airbnb", group: "done", fixed: "booked", title: "Airbnb on Marco Island", forWhen: "Dec 26 to Jan 2", how: "Yours from the 26th. You arrive on the 27th." }
];

/* ---------- the days ---------- */
var TRIP = { days: [
{ id: "dec24", tab: "Thu 24", fr: "Christmas Eve", en: "Thursday, December 24", tag: "Barrington to Georgia, overnight",
  glance: "**Leave** 6:00 PM · drive through the night",
  summary: "Dinner at home, kids in pajamas, and on the road by 6:00 PM. The night is three legs with a driver change at each stop.",
  items: [
    { t: "5:15", tz: "PM CT", k: "prep", title: "Dinner, pajamas, last bags",
      body: "Eat at home so nobody needs a food stop for hours. Each kid gets a pillow and a blanket at her seat." },
    { t: "6:00", tz: "PM CT", k: "move", title: "Pull out of Barrington",
      go: { mode: "drive", lines: ["90", "294", "65"], from: "Barrington, IL", to: P.lebanon.a, text: "I-90 E, I-294 S and I-80/94 E to I-65 S at Gary." } },
    { t: "9:55", tz: "PM ET", k: "stop", title: "Stop 1: Lebanon, Indiana", place: P.lebanon,
      body: "20 minutes after about 2 hr 55 min. Top off fuel, bathrooms, teeth brushed, lights out. First driver change." },
    { t: "12:55", tz: "AM CT", k: "stop", title: "Stop 2: Buc-ee's, Smiths Grove", place: P.smiths,
      body: "25 minutes after about 3 hr 40 min. Fuel, coffee, driver change. You are back in Central time here." },
    { t: "6:25", tz: "AM ET", k: "stop", title: "Stop 3: Buc-ee's, Adairsville", place: P.adairsville,
      go: { mode: "drive", lines: ["65", "24", "75"], text: "Nashville, Chattanooga, then Georgia. This is the longest leg at 3 hr 56 min, so swap drivers at Monteagle, Tennessee, if you need to." },
      body: "25 minutes. Fuel, coffee, driver change." }
  ],
  notes: [
    "**Time zones:** Central to Eastern in northern Indiana, back to Central in southern Kentucky, Eastern again near Chattanooga. Phones switch on their own.",
    "**If everyone is fading, stop.** Nashville and Chattanooga have hotels right off the interstate, and check-in at Riverside is not until 3:00 PM.",
    "**Tolls:** the Illinois Tollway, the I-65 bridge at Louisville, and Florida's Turnpike."
  ] },

{ id: "dec25", tab: "Fri 25", special: true, fr: "Christmas Day", en: "Friday, December 25", tag: "Georgia to Port Orleans Riverside",
  glance: "**Buc-ee's breakfast** 9:20 · **arrive** 3:30 PM · pool · presents",
  summary: "The girls wake up in Georgia. Breakfast and stockings at Buc-ee's, one more stop in Florida, and the pool by 4:00 PM.",
  items: [
    { t: "9:20", tz: "AM ET", k: "sparkle", title: "Christmas breakfast at Buc-ee's", place: P.fortvalley,
      go: { mode: "drive", lines: ["75"], text: "Through Atlanta on a quiet Christmas morning. 2 hr 29 min from Adairsville." },
      body: "45 minutes. Stockings in the van, everyone into day clothes, fuel." },
    { t: "12:45", tz: "PM ET", k: "stop", title: "Stop 5: Lake City, Florida", place: P.lakecity,
      body: "20 minutes after about 2 hr 40 min. Fuel, bathrooms, snacks." },
    { t: "3:30", tz: "PM ET", k: "home", title: "Arrive at Port Orleans Riverside", place: HOME, book: "rooms",
      go: { mode: "drive", lines: ["75", "4"], text: "I-75 S, Florida's Turnpike, then I-4 W to exit 67." },
      body: "Rooms are due at 3:00 PM. Check the app for the room-ready text. If a room is not ready, Bell Services holds the bags and you go straight to the pool." },
    { t: "4:00", tz: "PM", k: "rest", title: "Pool",
      body: "Ol' Man Island is the main pool, with a slide. There are five quieter pools if it is crowded." },
    { t: "5:30", tz: "PM", k: "meal", title: "Christmas dinner, the easy way",
      meal: {
        pick: { n: "Riverside Mill Food Court", price: "Quick service", book: "No booking", why: "In the main building, a short walk from the pool." },
        alts: [{ n: "Boatwright's Dining Hall", why: "The sit-down option next door. Check the app for a table." }]
      } },
    { t: "6:30", tz: "PM", k: "sparkle", title: "Presents in the room", when: { xmasnight: "A" } },
    { t: "8:00", tz: "PM", k: "rest", title: "Lights out", when: { xmasnight: "A" },
      body: "Park clothes laid out, park bag packed, phones charging. Alarms at 6:15 AM." },
    { t: "6:15", tz: "PM", k: "sparkle", title: "Boat to Disney Springs", place: P.springs, when: { xmasnight: "B" },
      go: { mode: "boat", min: "20–25", text: "From the resort dock. Confirm the last boat back before you leave." },
      body: "The Christmas Tree Stroll and the snowfall in Town Center are both free." },
    { t: "8:30", tz: "PM", k: "rest", title: "Presents, then bed", when: { xmasnight: "B" },
      body: "Keep it short. Alarms at 6:15 AM." }
  ] },

{ id: "dec26", tab: "Sat 26", special: true, fr: "Magic Kingdom", en: "Saturday, December 26", tag: "Open 9:00 AM to 10:00 PM · early entry 8:30 AM",
  glance: "**Magic Kingdom** · rope drop · break · **fireworks** 8:00 PM",
  summary: "Be at the gate by 7:45 AM and ride Fantasyland while the lines are short. Expect peak crowds for the rest of the day.",
  items: [
    { t: "6:15", tz: "AM", k: "prep", title: "Up and out",
      body: "Breakfast in the rooms, bought at the food court the night before. Be at your bus stop by 7:15 AM." },
    { t: "7:15", tz: "AM", k: "move", title: "Bus to Magic Kingdom",
      go: { mode: "bus", min: 11, text: "About 11 minutes after the last resort stop." } },
    { t: "7:45", tz: "AM", k: "disney", title: "Through the gates", place: P.mk, book: "tickets",
      body: "Bag check and tap in. Strollers rent under the train station: $15 single, $31 double. Take castle photos on Main Street while it is quiet." },
    { t: "8:30", tz: "AM", k: "disney", title: "Early entry: Fantasyland", book: "ll",
      steps: [
        "One adult and your oldest ride **Seven Dwarfs Mine Train** (38 inch minimum). The others take the little ones on **“it's a small world”**.",
        "Together: **Peter Pan's Flight**, then **Winnie the Pooh**, both with Lightning Lane.",
        "**Under the Sea**, then **Dumbo** and the carousel as the lines allow."
      ] },
    { t: "10:45", tz: "AM", k: "meal", title: "Early lunch",
      meal: { pick: { n: "Pinocchio Village Haus", price: "Quick service", book: "Mobile order at 10:30", why: "It is in Fantasyland, and eating early beats the rush." } } },
    { t: "12:00", tz: "PM", k: "sparkle", title: "Christmas parade",
      body: "Claim a curb in Liberty Square or Frontierland by 11:30 AM. Noon is expected but not confirmed." },

    { t: "1:30", tz: "PM", k: "move", title: "Bus back for naps and the pool", when: { parknight: "A" } },
    { t: "5:15", tz: "PM", k: "move", title: "Bus back to the park", when: { parknight: "A" } },
    { t: "6:00", tz: "PM", k: "meal", title: "Dinner, then one more ride", when: { parknight: "A" },
      meal: { pick: { n: "Cosmic Ray's or Pecos Bill", price: "Quick service", book: "Mobile order", why: "Then use your evening Lightning Lane." } } },
    { t: "8:00", tz: "PM", k: "sparkle", title: "Christmas fireworks", when: { parknight: "A" },
      body: "Claim a spot on Main Street by 7:15 PM. The train station end gives the fastest exit." },
    { t: "8:20", tz: "PM", k: "move", title: "Bus home", when: { parknight: "A" },
      body: "Expect a line. Back in the rooms about 9:15 PM." },

    { t: "12:30", tz: "PM", k: "disney", title: "Afternoon in Adventureland", when: { parknight: "B" },
      body: "Jungle Cruise, Pirates of the Caribbean and the Magic Carpets. The little ones nap in the strollers." },
    { t: "3:00", tz: "PM", k: "sparkle", title: "Second parade", when: { parknight: "B" },
      body: "Expected at 3:00 PM, not confirmed." },
    { t: "3:45", tz: "PM", k: "move", title: "Bus back to Riverside", when: { parknight: "B" } },
    { t: "4:30", tz: "PM", k: "rest", title: "Pool, dinner and an early night", when: { parknight: "B" },
      body: "You skip the fireworks and get everyone to bed on time." }
  ],
  notes: [
    "**Heights:** Speedway 32 in, Barnstormer 35, Seven Dwarfs and Big Thunder 38, Tiana's 40, Space Mountain 44, TRON 48. Measure your 7-year-old and your 3-year-old first.",
    "**Rider Switch:** on a height-restricted ride, one adult rides while another waits with the little ones, then they swap without queuing again.",
    "**Baby Care Center:** next to The Crystal Palace at the castle end of Main Street."
  ] },

{ id: "dec27", tab: "Sun 27", fr: "To the beach", en: "Sunday, December 27", tag: "Riverside to Marco Island",
  glance: "Checkout · **3.5-hour drive** · beach by mid-afternoon",
  summary: "An easy morning, one lunch stop, and the Airbnb by mid-afternoon. It is the Sunday after Christmas, so allow up to an hour for traffic.",
  items: [
    { t: "8:15", tz: "AM", k: "meal", title: "Breakfast at the food court",
      body: "Then load the van and check out in the app. Checkout is 11:00 AM at the latest." },
    { t: "9:45", tz: "AM", k: "move", title: "Leave Riverside",
      go: { mode: "drive", min: "3 hr 30", lines: ["4", "75"], from: HOME.a, to: P.marco.a, text: "I-4 W toward Tampa, then I-75 S to exit 101 and Collier Blvd." } },
    { t: "12:00", tz: "PM", k: "stop", title: "Lunch stop",
      body: "Around Venice or Port Charlotte, I-75 exits 193 to 170. 45 minutes for lunch, fuel and bathrooms." },
    { t: "2:00", tz: "PM", k: "prep", title: "Groceries",
      body: "30 minutes on Collier Blvd or on the island." },
    { t: "2:30", tz: "PM", k: "sparkle", title: "Marco Island", place: P.marco, book: "host",
      body: "Between 2:30 and 3:30 PM, depending on traffic. Unload, then the beach." }
  ] }
] };

/* ---------- plan overview ---------- */
var PLAN = {
  eyebrow: "Option 2 · built November 26",
  title: "The plan",
  lede: "Drive through the night on Christmas Eve, wake up in Georgia, and reach Port Orleans Riverside by mid-afternoon on Christmas Day. Magic Kingdom is Saturday. Marco Island is Sunday.",
  points: [
    { h: "One overnight drive", x: "1,204 miles and 18 hours of driving, about 20.5 hours with five stops. Three adults rotate, so nobody drives more than about four hours at a stretch." },
    { h: "Buc-ee's is the backbone", x: "Three of the five stops are Buc-ee's, which never closes, Christmas included. Christmas breakfast is at the one in Fort Valley, Georgia." },
    { h: "Two rooms at Riverside", x: "Check-in is 3:00 PM on the 25th and checkout is 11:00 AM on the 27th. Each side gets its own room and bathroom." },
    { h: "One Magic Kingdom day", x: "Early entry at 8:30 AM, Fantasyland first, an afternoon break at the hotel, then the Christmas fireworks at 8:00 PM." },
    { h: "A short last leg", x: "About 3.5 hours to Marco Island on Sunday. The Airbnb is yours from the 26th, so you can arrive any time." }
  ],
  costs: [
    "**Two rooms, two nights:** about $1,930 with tax.",
    "**Five park tickets:** $1,129 with tax. The two youngest are free.",
    "**Lightning Lane for five:** about $240.",
    "**Booked total:** about $3,300. Fuel is roughly $260 more. Food and tolls are extra."
  ],
  decisionsTitle: "Two decisions for you",
  decisionsIntro: "Each one changes that day's timeline. Tap an option to choose it. Your picks are saved on this phone.",
  flags: [
    "**Departure time.** Every drive time assumes 6:00 PM. Leaving at 5:00 PM moves everything up an hour.",
    "**Parade times.** Noon and 3:00 PM on the 26th are expected, not posted.",
    "**Park hours.** 9:00 AM to 10:00 PM is what Disney has posted so far. Check again the week before.",
    "**Stops 1 and 5.** Lebanon and Lake City are ordinary highway exits. I did not check which stations are open on Christmas.",
    "**Riverside refurbishment.** Disney lists work on rooms and some public areas through mid-2027.",
    "**Your 2-year-old's birthday.** A child who is 3 on Dec 26 needs a ticket, about $223."
  ]
};

/* ---------- tips ---------- */
var TIPS = {
  eyebrow: "Keep this open on your phone",
  title: "Good to know",
  lede: "The route leg by leg, the overnight rules, and the Magic Kingdom game plan.",
  sections: [
    { h: "The route", sub: "Miles and drive times are from Google Maps on Nov 26.",
      rows: [
        { k: "Barrington to Smiths Grove", lines: ["65"], v: "433 miles, 6 hr 36 min. Stop 1 at Lebanon, Indiana, splits it." },
        { k: "Smiths Grove to Adairsville", lines: ["65", "24", "75"], v: "258 miles, 3 hr 56 min." },
        { k: "Adairsville to Fort Valley", lines: ["75"], v: "161 miles, 2 hr 29 min." },
        { k: "Fort Valley to Riverside", lines: ["75", "4"], v: "352 miles, 5 hr 6 min. Stop 5 at Lake City, Florida, splits it." },
        { k: "Riverside to Marco Island", lines: ["4", "75"], v: "About 3 hr 30 min. 237 miles by I-4 and I-75, or 204 miles on the toll route." }
      ] },
    { h: "Through the night",
      list: [
        "**Shifts:** each adult drives a leg, stays awake in the front seat for the next, then sleeps for the third.",
        "**Buc-ee's** is open 24 hours a day, 365 days a year. Stops 2, 3 and 4 are all Buc-ee's.",
        "**Leaving at 5:00 PM** instead of 6:00 PM gets you to the resort by 2:30 PM.",
        "**Weather:** snow or ice in Indiana and Kentucky is the main risk. Check the forecast on the 23rd."
      ] },
    { h: "Magic Kingdom game plan",
      list: [
        "**Lightning Lane:** you can pre-book three rides, and only one from the top tier. Peter Pan's Flight is the top-tier pick with no height minimum.",
        "**After your first ride,** you can book another from any tier. Try for an evening Jungle Cruise.",
        "**Early entry** covers Fantasyland and Tomorrowland only. The other lands open at 9:00 AM.",
        "**Mobile order** 20 to 30 minutes before you want to eat. Pickup windows fill on peak days.",
        "**Closed:** Carousel of Progress, until 2027."
      ] },
    { h: "In the van",
      list: [
        "One overnight bag within reach: diapers, wipes, a change of clothes for each kid, toothbrushes.",
        "A cooler with water, milk and snacks.",
        "A small Christmas-morning bag: stockings or one small gift each.",
        "Presents packed last, so they come out first at the hotel.",
        "Swimsuits on top of the hotel bags, and the park bag ready to go."
      ] }
  ]
};
