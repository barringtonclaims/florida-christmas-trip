// The trip itself. Edit this file to change the plan, then run: node build.js
// Times in "m" are minutes after midnight, Eastern time, so the app can mark the current stop.
const RIVERSIDE = "Disney's Port Orleans Resort - Riverside, 1251 Riverside Dr, Lake Buena Vista, FL 32830";

module.exports = {
  id: 'florida2026',
  title: 'Florida',
  tabTitle: 'Florida · December 2026',
  dates: 'December 24 to January 3',
  who: 'Max · Bridget · Hayden · the four girls',
  timeZone: 'America/New_York',
  departs: [2026, 11, 24],          // year, month (0 = January), day
  checked: 'November 26, 2026',
  totalDays: 11,                    // December 24 through January 3

  homes: [
    { label: 'The hotel · Dec 25 to 27', name: 'Port Orleans Riverside', line: '1251 Riverside Dr, Lake Buena Vista, FL 32830 · check-in 3:00 PM', addr: RIVERSIDE, action: 'Drive to the hotel' },
    { label: 'The beach house · Dec 27 to Jan 2', name: 'Marco Island', line: 'Address to add once the host confirms', addr: 'Marco Island, FL', action: 'Drive to Marco Island' }
  ],

  bookingsIntro: 'done. Rooms, park tickets and Lightning Lane come to roughly $3,300 for the seven of you, before food and fuel.',
  bookingsCap: 'Boxes you tap are saved on this phone only. Prices were checked on November 26 and nothing is booked until you book it.',
  bookings: [
    { group: 'Book this week', items: [
      { k: 'Two rooms at Port Orleans Riverside', sub: 'Dec 25 to 27 · room only · two queen beds each', cost: 'about $1,930', url: 'https://disneyworld.disney.go.com/resorts/port-orleans-resort-riverside/rates-rooms/', tix: 'rooms' },
      { k: 'Magic Kingdom tickets', sub: 'Sat Dec 26 · 3 adults + 2 children · the two youngest are free', cost: '$1,129', url: 'https://disneyworld.disney.go.com/admission/tickets/', tix: 'park' },
      { k: 'Call Disney to link the rooms', sub: 'Right after booking · ask for rooms near each other, away from the refurbishment' }
    ] },
    { group: 'By December 18', items: [
      { k: 'Lightning Lane Multi Pass', sub: 'Opens Fri Dec 18, 6:00 AM Central · for 5', cost: 'about $240', tix: 'll' },
      { k: 'My Disney Experience app', sub: 'All three adults · link rooms and tickets, check in online' },
      { k: 'Rental van details', sub: 'Seven seats plus luggage · three car seats and a booster · every driver on the agreement', tix: 'van' }
    ] },
    { group: 'The week before', items: [
      { k: 'Recheck park hours and parade times', sub: 'Week of Dec 21 · Disney often extends hours late' },
      { k: 'Check the Christmas Eve forecast', sub: 'Dec 23 · snow or ice in Indiana and Kentucky is the main risk' },
      { k: 'Message the Airbnb host', sub: 'You arrive Sun Dec 27, a day after the booking starts' }
    ] },
    { group: 'Already booked', items: [
      { k: 'Airbnb on Marco Island', sub: 'Dec 26 to Jan 2', done: true, tix: 'airbnb' }
    ] }
  ],

  days: [
    { date: '2026-12-24', dow: 'Thu', n: 24, word: 'one', long: 'Thursday, December 24', gold: 'Christmas Eve', title: 'Christmas Eve on the road',
      toc: 'Leave Barrington at 6:00 PM · drive through the night', icon: 'taxi', pace: 2, art: 'night',
      lede: 'Dinner at home, kids in pajamas, and out of the driveway by 6:00 PM. Three adults take turns, and the first stop is just before 10:00.',
      facts: [['Leave', '6:00 PM CT'], ['First stop', '9:55 PM ET'], ['To Disney', '1,204 mi'], ['Drivers', '3']],
      stops: [
        { t: '5:15', ap: 'PM CT', m: 1095, kind: 'prep', title: 'Dinner, pajamas, last bags', note: 'Eat at home so nobody needs a food stop for hours. Each girl gets a pillow and a blanket at her seat.' },
        { t: '6:00', ap: 'PM CT', m: 1140, kind: 'go', title: 'Pull out of Barrington', note: 'I-90 east, I-294 south and I-80/94 east to I-65 south at Gary.' },
        { leg: 'Drive', icon: 'taxi', text: '2 hr 55 min · I-65 south · the clock jumps to Eastern in Indiana', to: 'Flying J Travel Center, 520 S State Rd 39, Lebanon, IN 46052' },
        { t: '9:55', ap: 'PM ET', m: 1315, kind: 'stop', title: 'Stop 1: Flying J, Lebanon, Indiana', place: 'I-65 exit 139 · 520 S State Rd 39', addr: 'Flying J Travel Center, 520 S State Rd 39, Lebanon, IN 46052', note: '20 minutes. Top off fuel, bathrooms, teeth brushed, lights out. First driver change.', alt: ['Hours', 'Listed as open 24 hours. I could not confirm Christmas Eve separately.'] },
        { leg: 'Drive', icon: 'taxi', text: '3 hr 40 min · I-65 south through Louisville · back to Central time in Kentucky', to: "Buc-ee's, 4001 Smiths Grove-Scottsville Rd, Smiths Grove, KY 42171" }
      ],
      planb: "If everyone is fading, stop. Nashville and Chattanooga have hotels right off the interstate, and the hotel in Florida does not need you before 3:00 PM. If the forecast shows snow or ice in Indiana or Kentucky, leave earlier in the day." },

    { date: '2026-12-25', dow: 'Fri', n: 25, word: 'two', long: 'Friday, December 25', gold: 'Christmas Day', title: 'Christmas morning in Georgia',
      toc: "Buc-ee's breakfast at 9:20 · hotel by 3:30 · pool · presents", icon: 'spark', pace: 2, art: 'dawn',
      lede: "The girls wake up in Georgia. Stockings and breakfast at Buc-ee's, one more stop in Florida, and the pool by 4:00.",
      facts: [['Breakfast', '9:20 AM'], ['Hotel', '3:30 PM'], ['Check-in', '3:00 PM'], ['Lights out', '8:00 PM']],
      stops: [
        { t: '12:55', ap: 'AM CT', m: 115, kind: 'stop', title: "Stop 2: Buc-ee's, Smiths Grove", place: 'I-65 exit 38, Kentucky', addr: "Buc-ee's, 4001 Smiths Grove-Scottsville Rd, Smiths Grove, KY 42171", note: '25 minutes. Fuel, coffee, driver change. Open all night, every night.' },
        { leg: 'Drive', icon: 'taxi', text: '3 hr 56 min · Nashville, Chattanooga, into Georgia · the longest leg', to: "Buc-ee's, 601 Union Grove Rd SE, Adairsville, GA 30103", how: ['If the driver needs a break', 'Swap at Monteagle, Tennessee, I-24 exit 134, about 3:40 AM Central. The clock goes back to Eastern near Chattanooga.'] },
        { t: '6:25', ap: 'AM', m: 385, kind: 'stop', title: "Stop 3: Buc-ee's, Adairsville", place: 'I-75 exit 310, Georgia', addr: "Buc-ee's, 601 Union Grove Rd SE, Adairsville, GA 30103", note: '25 minutes. Fuel, coffee, driver change.' },
        { leg: 'Drive', icon: 'taxi', text: '2 hr 29 min · through Atlanta on a quiet Christmas morning', to: "Buc-ee's, 7001 Russell Pkwy, Fort Valley, GA 31030" },
        { t: '9:20', ap: 'AM', m: 560, kind: 'meal', label: 'Breakfast', feature: true, title: "Christmas breakfast at Buc-ee's", place: 'I-75 exit 144, Fort Valley, Georgia', addr: "Buc-ee's, 7001 Russell Pkwy, Fort Valley, GA 31030", note: '45 minutes. Stockings in the van, everyone into day clothes, fuel.' },
        { leg: 'Drive', icon: 'taxi', text: 'about 2 hr 50 min · I-75 south into Florida', to: "Love's Travel Stop, 13700 US-441, Lake City, FL 32025" },
        { t: '12:55', ap: 'PM', m: 775, kind: 'stop', title: "Stop 5: Love's, Lake City, Florida", place: 'I-75 exit 414 · 13700 US-441', addr: "Love's Travel Stop, 13700 US-441, Lake City, FL 32025", note: '20 minutes. Fuel, bathrooms, snacks.', alt: ['Hours', 'Listed as open 24 hours. I could not confirm Christmas Day separately.'] },
        { leg: 'Drive', icon: 'taxi', text: "about 2 hr 15 min · I-75, Florida's Turnpike, I-4 west to exit 67", to: RIVERSIDE },
        { t: '3:30', ap: 'PM', m: 930, kind: 'arrive', title: 'Port Orleans Riverside', place: '1251 Riverside Dr, Lake Buena Vista', addr: RIVERSIDE, note: 'Rooms are due at 3:00 PM. Watch the app for the room-ready text.', alt: ['Backup', 'If a room is not ready, Bell Services holds the bags and you go straight to the pool.'] },
        { t: '4:00', ap: 'PM', m: 960, kind: 'do', label: 'Pool', title: "Ol' Man Island pool", note: 'The main pool, with a slide. There are five quieter pools if it is crowded.' },
        { t: '5:30', ap: 'PM', m: 1050, kind: 'meal', label: 'Dinner', title: 'Riverside Mill Food Court', note: 'Quick service in the main building, a short walk from the pool. No booking.', alt: ['Backup', "Boatwright's Dining Hall next door is the sit-down option. Check the app for a table."] },
        { t: '6:30', ap: 'PM', m: 1110, kind: 'show', label: 'Christmas', feature: true, title: 'Presents in the room', alt: ['Or', 'The boat to Disney Springs, 20 to 25 minutes each way, for the Christmas trees and the snowfall. Free, but it makes a late night.'] },
        { t: '8:00', ap: 'PM', m: 1200, kind: 'rest', title: 'Lights out', note: 'Park clothes laid out, park bag packed, phones charging. Alarms at 6:15 AM.' }
      ],
      planb: 'Running late is fine today: nothing is booked. If you arrive after 5:00, skip the pool, eat, do presents and get to bed. Tomorrow starts at 6:15 AM, so protect the bedtime before anything else.' },

    { date: '2026-12-26', dow: 'Sat', n: 26, word: 'three', long: 'Saturday, December 26', gold: 'the big day', title: 'Magic Kingdom',
      toc: 'Gates by 7:45 · break at 1:30 · fireworks at 8:00', icon: 'castle', pace: 3, art: 'fireworks',
      lede: 'Be at the gate by 7:45 and ride Fantasyland while the lines are short. Go back to the hotel after the parade, then return for dinner and the Christmas fireworks. Expect peak crowds all day.',
      facts: [['Early entry', '8:30 AM'], ['Opens', '9:00 AM'], ['Fireworks', '8:00 PM'], ['Closes', '10:00 PM']],
      stops: [
        { t: '6:15', ap: 'AM', m: 375, kind: 'prep', title: 'Up and out', note: 'Breakfast in the rooms, bought at the food court the night before. Be at your bus stop by 7:15.' },
        { leg: 'Bus', icon: 'train', text: 'about 11 min after the last resort stop · free' },
        { t: '7:45', ap: 'AM', m: 465, kind: 'park', title: 'Through the gates', place: 'Magic Kingdom', addr: 'Magic Kingdom Park, Lake Buena Vista, FL', note: 'Bag check and tap in. Strollers rent under the train station: $15 single, $31 double. Take castle photos on Main Street while it is quiet.' },
        { t: '8:30', ap: 'AM', m: 510, kind: 'ride', label: 'Early entry', feature: true, title: 'Fantasyland first', note: "One adult and Audrey ride Seven Dwarfs Mine Train (38 inch minimum) while the others take the little ones on “it's a small world”. Then together: Peter Pan's Flight and Winnie the Pooh with Lightning Lane, Under the Sea, Dumbo and the carousel as the lines allow.", how: ['Heights to know', 'Speedway 32 in, Barnstormer 35, Seven Dwarfs and Big Thunder 38, Tiana 40, Space Mountain 44, TRON 48. With Rider Switch, one adult rides while another waits with the little ones, then they swap without queuing again.'] },
        { t: '10:45', ap: 'AM', m: 645, kind: 'meal', label: 'Lunch', title: 'Pinocchio Village Haus', note: 'Quick service in Fantasyland. Mobile order at 10:30 and eat before the rush.' },
        { t: '12:00', ap: 'PM', m: 720, kind: 'show', label: 'Parade', title: 'Christmas parade', note: 'Claim a curb in Liberty Square or Frontierland by 11:30.', alt: ['Not confirmed', 'Noon is the expected time. Check the app that morning.'] },
        { leg: 'Bus', icon: 'train', text: 'back to Riverside at 1:30 · naps and the pool' },
        { t: '1:30', ap: 'PM', m: 810, kind: 'rest', title: 'Afternoon break at the hotel', note: 'Naps for the little ones, pool for whoever is awake. This is what makes the fireworks possible.' },
        { leg: 'Bus', icon: 'train', text: 'back to the park at 5:15' },
        { t: '6:00', ap: 'PM', m: 1080, kind: 'meal', label: 'Dinner', title: "Cosmic Ray's or Pecos Bill", note: 'Quick service, mobile order. Then use the evening Lightning Lane: Buzz Lightyear or Pirates.' },
        { t: '8:00', ap: 'PM', m: 1200, kind: 'show', label: 'Fireworks', feature: true, title: "Minnie's Wonderful Christmastime Fireworks", note: 'Claim a spot on Main Street by 7:15. The train station end gives the fastest exit.' },
        { leg: 'Bus', icon: 'train', text: 'home after the show · expect a line · in the rooms about 9:15' }
      ],
      planb: 'The easier day: skip the afternoon break, see the second parade at 3:00 (also not confirmed), take the bus back at 3:45 and be at the pool by 4:30. You give up the fireworks and get everyone to bed on time. If a little one melts down at any point, one adult takes the bus back with her and the rest carry on.' },

    { date: '2026-12-27', dow: 'Sun', n: 27, word: 'four', long: 'Sunday, December 27', title: 'To the beach',
      toc: 'Checkout · 3.5-hour drive · Marco Island by mid-afternoon', icon: 'home', pace: 1, art: 'beach',
      lede: 'An easy morning, one lunch stop, and the beach house by mid-afternoon. It is the Sunday after Christmas, so allow up to an hour for traffic.',
      facts: [['Checkout by', '11:00 AM'], ['Leave', '9:45 AM'], ['Drive', '3 hr 30'], ['Arrive', '2:30 PM']],
      stops: [
        { t: '8:15', ap: 'AM', m: 495, kind: 'meal', label: 'Breakfast', title: 'Riverside Mill Food Court', note: 'Then load the van and check out in the app.' },
        { t: '9:45', ap: 'AM', m: 585, kind: 'go', title: 'Leave Riverside' },
        { leg: 'Drive', icon: 'taxi', text: '2 hr 15 min · I-4 west toward Tampa, then I-75 south', to: 'Marco Island, FL' },
        { t: '12:00', ap: 'PM', m: 720, kind: 'meal', label: 'Lunch', title: 'Lunch stop: Port Charlotte', place: 'I-75 exit 170, Kings Highway', addr: '900 Kings Hwy, Port Charlotte, FL 33980', note: '45 minutes for lunch, fuel and bathrooms. There is fuel on both sides of the exit and places to eat.' },
        { leg: 'Drive', icon: 'taxi', text: '1 hr 15 min · I-75 south to exit 101, then Collier Blvd', to: 'Marco Island, FL' },
        { t: '2:00', ap: 'PM', m: 840, kind: 'stop', label: 'Groceries', title: 'Grocery stop', note: '30 minutes on Collier Blvd or on the island.' },
        { t: '2:30', ap: 'PM', m: 870, kind: 'arrive', feature: true, title: 'Marco Island', addr: 'Marco Island, FL', note: 'Between 2:30 and 3:30, depending on traffic. Unload, then the beach.' }
      ] },

    { date: '2026-12-28', dates: ['2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31', '2027-01-01'], strip: ['Marco', '28–1'], short: 'Mon to Fri · Dec 28 to Jan 1', word: 'five', long: 'Monday, December 28 to Friday, January 1', gold: 'no schedule', title: 'Marco Island',
      toc: 'Five beach days · a few ideas, nothing booked', icon: 'home', pace: 1, art: 'shore',
      lede: 'Five days with nothing on the clock. These are ideas for when someone asks what to do today.',
      facts: [['Checked in', 'Sun Dec 27'], ['Check out', 'Sat Jan 2'], ['Nights', '6'], ['Booked', 'Nothing']],
      ideasTitle: 'Ideas, in no order',
      ideas: [
        { name: 'Tigertail Beach', meta: '480 Hernando Dr · $8 parking', note: 'A calm lagoon on one side and the Gulf on the other, with a playground, restrooms and clear tidal pools for the little ones. Good shelling. Go early for a parking spot.', addr: 'Tigertail Beach Park, 480 Hernando Dr, Marco Island, FL 34145' },
        { name: 'Mackle Park', meta: '1361 Andalusia Terrace · free', note: 'A big playground, a fenced toddler area with baby swings, and a spray park. The break from sand.', addr: 'Mackle Park, 1361 Andalusia Terrace, Marco Island, FL 34145' },
        { name: 'Dolphin Explorer boat', meta: 'Rose Marina, 951 Bald Eagle Dr · book ahead', note: 'A dolphin research boat that also stops on a barrier island for shelling. Children under two ride free but still need a ticket.', addr: '951 Bald Eagle Dr, Marco Island, FL 34145' },
        { name: 'Night Lights at Naples Botanical Garden', meta: 'From 6:00 PM · $36 adults, $14 children', note: 'The garden lit up for the holidays, with live music. It runs through January 3 and is closed on December 31. Tickets are timed, so buy ahead.', addr: 'Naples Botanical Garden, 4820 Bayshore Dr, Naples, FL 34112' },
        { name: 'New Year fireworks', meta: 'Not confirmed', note: 'The City of Naples moved its show to January 3 last year, and I found nothing announced for this year. Check the city page before planning around it.' },
        { name: 'South Marco Beach', meta: 'The other public beach', note: 'For a plain beach day and the sunset.', addr: 'South Marco Beach, Marco Island, FL' }
      ],
      planb: 'A rainy day: Mackle Park has a community center, and the island has a movie theater.' },

    { date: '2027-01-02', strip: ['Sat', '2'], short: 'Sat · Jan 2', word: 'six', long: 'Saturday, January 2', title: 'Driving home, day and night',
      toc: 'Leave at 9:00 AM · straight through · four stops before midnight', icon: 'taxi', pace: 3, art: 'road',
      lede: 'Straight through, the way you came down: three adults taking turns and the girls asleep for the long middle. Home is about 23 hours away with stops.',
      facts: [['Leave', '9:00 AM'], ['Driving', '20 hr 27'], ['Miles', '1,394'], ['Home', '7:00 AM CT']],
      stops: [
        { t: '8:00', ap: 'AM', m: 480, kind: 'prep', title: 'Pack up and check out', note: 'Breakfast, load the van, a last look for shells and chargers.', alt: ['Not confirmed', 'The checkout time. Ask the host.'] },
        { t: '9:00', ap: 'AM', m: 540, kind: 'go', title: 'Leave Marco Island', note: 'Collier Blvd to I-75 north, and stay on it to Chattanooga.' },
        { leg: 'Drive', icon: 'taxi', text: '3 hr 35 min · 248 miles · I-75 north past Tampa', to: 'Pilot Travel Center, 493 FL-44, Wildwood, FL 34785' },
        { t: '12:35', ap: 'PM', m: 755, kind: 'meal', label: 'Lunch', title: 'Pilot Travel Center, Wildwood', place: 'I-75 exit 329 · 493 FL-44, Florida', addr: 'Pilot Travel Center, 493 FL-44, Wildwood, FL 34785', note: '45 minutes for lunch, fuel and bathrooms. Listed as open 24 hours.' },
        { leg: 'Drive', icon: 'taxi', text: '4 hr · 293 miles · into Georgia', to: "Buc-ee's, 7001 Russell Pkwy, Fort Valley, GA 31030" },
        { t: '5:20', ap: 'PM', m: 1040, kind: 'meal', label: 'Dinner', title: "Buc-ee's, Fort Valley", place: 'I-75 exit 144, Georgia', addr: "Buc-ee's, 7001 Russell Pkwy, Fort Valley, GA 31030", note: '45 minutes. The same one as Christmas breakfast. Pajamas on before you leave.' },
        { leg: 'Drive', icon: 'taxi', text: '2 hr 29 min · 161 miles · through Atlanta after dark', to: "Buc-ee's, 601 Union Grove Rd SE, Adairsville, GA 30103" },
        { t: '8:35', ap: 'PM', m: 1235, kind: 'stop', title: "Buc-ee's, Adairsville", place: 'I-75 exit 310, Georgia', addr: "Buc-ee's, 601 Union Grove Rd SE, Adairsville, GA 30103", note: '20 minutes. Fuel and a driver change while the girls sleep.' },
        { leg: 'Drive', icon: 'taxi', text: '3 hr 56 min · 258 miles · Chattanooga, Nashville, and back to Central time', to: "Buc-ee's, 4001 Smiths Grove-Scottsville Rd, Smiths Grove, KY 42171" },
        { t: '11:50', ap: 'PM CT', m: 1439, kind: 'stop', title: "Buc-ee's, Smiths Grove", place: 'I-65 exit 38, Kentucky', addr: "Buc-ee's, 4001 Smiths Grove-Scottsville Rd, Smiths Grove, KY 42171", note: '25 minutes. Fuel, coffee, driver change. It is 12:50 AM Eastern.' }
      ],
      planb: "If the drivers are fading, stop. Chattanooga is about 45 minutes past Adairsville, where Bridget's family may be home, and there are hotels off the interstate. The other way to do this is the way you came down: leave Friday evening after dinner, drive through the night, and be home Saturday afternoon. That costs the last night on the island." },

    { date: '2027-01-03', strip: ['Sun', '3'], short: 'Sun · Jan 3', word: 'seven', long: 'Sunday, January 3', title: 'Home by breakfast',
      toc: 'Lebanon at 4:50 AM · Barrington about 7:00 AM', icon: 'home', pace: 2, art: 'home',
      lede: 'The last two legs, in the dark. Whoever slept through Georgia drives now.',
      facts: [['Last stop', '4:50 AM ET'], ['Home', '7:00 AM CT'], ['Left to drive', '6 hr 27'], ['Miles left', '434']],
      stops: [
        { leg: 'Drive', icon: 'taxi', text: 'about 3 hr 30 min · I-65 north through Louisville and Indianapolis', to: 'Flying J Travel Center, 520 S State Rd 39, Lebanon, IN 46052' },
        { t: '4:50', ap: 'AM ET', m: 290, kind: 'stop', title: 'Flying J, Lebanon, Indiana', place: 'I-65 exit 139 · 520 S State Rd 39', addr: 'Flying J Travel Center, 520 S State Rd 39, Lebanon, IN 46052', note: '20 minutes. The last fuel and driver change. Listed as open 24 hours.' },
        { leg: 'Drive', icon: 'taxi', text: '2 hr 55 min · I-65 to Gary, then I-80/94 and I-294', to: 'Barrington, IL' },
        { t: '7:00', ap: 'AM CT', m: 480, kind: 'arrive', feature: true, title: 'Home', note: 'Barrington, about 7:00 AM Central. Carry the girls in and leave the van for later.' }
      ],
      planb: 'This is the stretch where drivers get drowsy. Swap at any exit rather than push to the next stop.' }
  ],

  route: {
    intro: '1,204 miles to Disney, then about 237 more to the beach.',
    home: {
      title: 'The drive home',
      intro: '1,384 miles and 20 hr 23 min straight through. With five stops, about 23 hours door to door.',
      nodes: [
        { when: 'Sat Jan 2, 9:00 AM', name: 'Marco Island', sub: 'Mile 0 going home' },
        { road: '75', text: '3 hr 35 min · 248 miles' },
        { when: 'Sat 12:35 PM', name: 'Pilot, Wildwood, Florida', sub: 'Lunch · 45 min', addr: 'Pilot Travel Center, 493 FL-44, Wildwood, FL 34785' },
        { road: '75', text: '4 hr · 293 miles' },
        { when: 'Sat 5:20 PM', name: "Buc-ee's, Fort Valley, Georgia", sub: 'Dinner · 45 min · mile 541', addr: "Buc-ee's, 7001 Russell Pkwy, Fort Valley, GA 31030" },
        { road: '75', text: '2 hr 29 min · 161 miles' },
        { when: 'Sat 8:35 PM', name: "Buc-ee's, Adairsville, Georgia", sub: 'Stop · 20 min · mile 702', addr: "Buc-ee's, 601 Union Grove Rd SE, Adairsville, GA 30103" },
        { road: '24', text: '3 hr 56 min · 258 miles', zone: 'Central time starts in Tennessee' },
        { when: 'Sat 11:50 PM CT', name: "Buc-ee's, Smiths Grove, Kentucky", sub: 'Stop · 25 min · mile 960', addr: "Buc-ee's, 4001 Smiths Grove-Scottsville Rd, Smiths Grove, KY 42171" },
        { road: '65', text: 'about 3 hr 30 min', zone: 'Eastern time again in Indiana' },
        { when: 'Sun 4:50 AM ET', name: 'Flying J, Lebanon, Indiana', sub: 'Stop · 20 min', addr: 'Flying J Travel Center, 520 S State Rd 39, Lebanon, IN 46052' },
        { road: '65', text: '2 hr 55 min', zone: 'Central time from Gary on' },
        { when: 'Sun 7:00 AM CT', name: 'Barrington, Illinois', sub: 'Home · mile 1,394', star: true }
      ]
    },
    nodes: [
      { when: 'Thu 6:00 PM CT', name: 'Barrington, Illinois', sub: 'Mile 0' },
      { road: '65', text: '2 hr 55 min', zone: 'Eastern time starts in Indiana' },
      { when: 'Thu 9:55 PM ET', name: 'Flying J, Lebanon, Indiana', sub: 'Stop 1 · 20 min · I-65 exit 139', addr: 'Flying J Travel Center, 520 S State Rd 39, Lebanon, IN 46052' },
      { road: '65', text: '3 hr 40 min', zone: 'Back to Central time in Kentucky' },
      { when: 'Fri 12:55 AM CT', name: "Buc-ee's, Smiths Grove, Kentucky", sub: 'Stop 2 · 25 min · mile 433', addr: "Buc-ee's, 4001 Smiths Grove-Scottsville Rd, Smiths Grove, KY 42171" },
      { road: '24', text: '3 hr 56 min · 258 miles', zone: 'Eastern time again near Chattanooga' },
      { when: 'Fri 6:25 AM ET', name: "Buc-ee's, Adairsville, Georgia", sub: 'Stop 3 · 25 min · mile 691', addr: "Buc-ee's, 601 Union Grove Rd SE, Adairsville, GA 30103" },
      { road: '75', text: '2 hr 29 min · 161 miles' },
      { when: 'Fri 9:20 AM', name: "Buc-ee's, Fort Valley, Georgia", sub: 'Christmas breakfast · 45 min · mile 852', addr: "Buc-ee's, 7001 Russell Pkwy, Fort Valley, GA 31030", star: true },
      { road: '75', text: 'about 2 hr 50 min' },
      { when: 'Fri 12:55 PM', name: "Love's, Lake City, Florida", sub: 'Stop 5 · 20 min · I-75 exit 414', addr: "Love's Travel Stop, 13700 US-441, Lake City, FL 32025" },
      { road: '4', text: 'about 2 hr 15 min' },
      { when: 'Fri 3:30 PM', name: 'Port Orleans Riverside', sub: 'Two nights · mile 1,204', addr: RIVERSIDE, star: true },
      { road: 'Bus', text: 'about 11 min' },
      { when: 'Sat Dec 26', name: 'Magic Kingdom', sub: 'Gates by 7:45 AM · fireworks at 8:00 PM', addr: 'Magic Kingdom Park, Lake Buena Vista, FL' },
      { road: '75', text: '3 hr 30 min · about 237 miles' },
      { when: 'Sun Dec 27, 2:30 PM', name: 'Marco Island', sub: 'The beach house, through Jan 2', addr: 'Marco Island, FL', star: true }
    ],
    cap: 'Miles and drive times are from Google Maps on November 26. Stop times are estimates built around them. Tolls: the Illinois Tollway, the I-65 bridge at Louisville, and the Florida Turnpike.'
  },

  tickets: {
    intro: 'Nothing to scan yet. Confirmations go on this page as you book.',
    cap: 'This page will hold the real confirmations, so share it only with the family. Send me each confirmation and I will add it here.',
    items: [
      { id: 'rooms', name: 'Port Orleans Riverside', sub: 'Fri Dec 25 to Sun Dec 27 · two rooms · not booked yet', notes: ['Rate on November 26: $429 a night per room, about $1,930 for both with tax.', 'Check-in 3:00 PM, checkout 11:00 AM. Room-only bookings are refundable until 8 days before check-in.', 'One room for two adults and the three little ones, one for one adult and Audrey.'] },
      { id: 'park', name: 'Magic Kingdom', sub: 'Sat Dec 26 · 5 tickets · not bought yet', notes: ['3 adults at $214 and 2 children at $209: $1,129 with tax.', 'The two youngest are free under 3. A child who is 3 on December 26 needs a ticket, about $223.', 'Tickets live in the My Disney Experience app. Link all five to one account.'] },
      { id: 'll', name: 'Lightning Lane Multi Pass', sub: 'Sat Dec 26 · buy Fri Dec 18 at 6:00 AM Central', notes: ["Pick Peter Pan's Flight for 9:00 to 10:00 AM, Winnie the Pooh for mid-morning, and Buzz Lightyear or Pirates for the evening.", 'You can book three ahead and only one from the top tier. After the first ride, book another from any tier and try for an evening Jungle Cruise.', 'About $240 for five at the $45 cap.'] },
      { id: 'airbnb', name: 'Airbnb, Marco Island', sub: 'Dec 26 to Jan 2 · booked', notes: ['Address, door code and host contact to add. Send me the listing and I will fill this in.'] },
      { id: 'van', name: 'Rental van', sub: 'Pick up before Thu Dec 24', notes: ['Confirmation to add. Ask how tolls are billed.'] }
    ]
  },

  info: {
    drive: [
      { eyebrow: 'Down · Thursday, December 24', from: 'Barrington', at: '6:00 PM CT', to: 'Port Orleans Riverside', arr: '3:30 PM ET Friday', note: '1,204 miles and 18 hours of driving, about 20.5 hours with five stops. I-65 to Nashville, I-24 to Chattanooga, I-75 through Georgia, the Florida Turnpike, I-4.' },
      { eyebrow: 'On · Sunday, December 27', from: 'Port Orleans Riverside', at: '9:45 AM', to: 'Marco Island', arr: 'about 2:30 PM', note: 'About 3 hr 30 min. 237 miles by I-4 and I-75, or 204 miles on the toll route.' },
      { eyebrow: 'Home · Saturday, January 2', from: 'Marco Island', at: '9:00 AM', to: 'Barrington', arr: 'about 7:00 AM CT Sunday', note: '1,384 miles and 20 hr 23 min straight through, about 23 hours with five stops. I-75 to Chattanooga, I-24 to Nashville, I-65 home.' }
    ],
    driveCap: 'On the way down, leaving at 5:00 PM instead of 6:00 moves everything up an hour and gets you to the hotel by 2:30.',
    know: [
      ['The hotel', "Disney's Port Orleans Resort - Riverside, 1251 Riverside Dr, Lake Buena Vista. Check-in 3:00 PM Friday, checkout Sunday by 11:00 AM. Disney lists refurbishment work on rooms and some public areas through mid-2027."],
      ['Driver shifts', 'Each adult drives a leg, stays awake in the front seat for the next, then sleeps for the third. Nobody drives more than about four hours at a stretch.'],
      ['Time zones', 'Central to Eastern in northern Indiana, back to Central in southern Kentucky, Eastern again near Chattanooga. Phones switch on their own. Times in the plan are marked CT until the last change.'],
      ["Buc-ee's", 'Stops 2, 3 and 4. Open 24 hours a day, 365 days a year, Christmas included.'],
      ['Magic Kingdom hours', 'Posted as 9:00 AM to 10:00 PM, with early entry at 8:30 for hotel guests. Early entry covers Fantasyland and Tomorrowland only. If opening moves to 8:00, early entry moves to 7:30.'],
      ['Mobile order', 'Order 20 to 30 minutes before you want to eat. Pickup windows fill on peak days.'],
      ['Baby Care Center', 'Next to The Crystal Palace, at the castle end of Main Street.'],
      ['Closed', 'Carousel of Progress, until 2027.'],
      ['Weather', 'Snow or ice in Indiana and Kentucky on Christmas Eve is the main risk to the drive. Check the forecast on the 23rd.']
    ],
    confirm: [
      ['Departure time', 'Every drive time on the way down assumes 6:00 PM.'],
      ['Driving home straight through', 'Chattanooga is the place to stop if the drivers are tired.'],
      ['Airbnb checkout time', 'The plan has you leaving at 9:00 AM on January 2.'],
      ['New Year fireworks', 'Nothing announced for Naples that I could find.'],
      ['Parade times', 'Noon and 3:00 PM on the 26th are expected, not posted.'],
      ['Park hours', 'Check again the week before.'],
      ['Christmas hours', "The Flying J in Lebanon and the Love's in Lake City are listed as open 24 hours. I could not confirm their holiday hours."],
      ['Boat to Disney Springs', 'Confirm the last boat back before you go.'],
      ["Your 2-year-old's birthday", 'A child who is 3 on December 26 needs a ticket.']
    ],
    van: [
      ['One overnight bag within reach', 'Diapers, wipes, a change of clothes for each girl, toothbrushes.'],
      ['A cooler', 'Water, milk and snacks.'],
      ['A Christmas-morning bag', 'Stockings or one small gift each.'],
      ['Presents packed last', 'So they come out first at the hotel.'],
      ['Swimsuits on top', 'And the park bag ready to go.']
    ],
    costs: [
      ['Two rooms, two nights', 'about $1,930 with tax'],
      ['Five park tickets', '$1,129 with tax'],
      ['Lightning Lane for five', 'about $240'],
      ['Fuel, both ways', 'roughly $500'],
      ['Strollers at the park', '$46 if you rent a single and a double']
    ]
  }
};
