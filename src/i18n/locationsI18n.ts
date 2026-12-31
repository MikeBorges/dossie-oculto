import { LOCATION_BY_ID } from '../data/locations';
import type {
  LocationScenario,
  RoleAssignment,
  RoleDefinition,
  RoundResult,
  VoteOutcome,
} from '../types/game';
import { TRANSLATIONS, type Language } from './translations';

interface LocalizedLocationEntry {
  name: string;
  shortName: string;
  tagline: string;
  roles: RoleDefinition[];
}

export const LOCATIONS_EN: Record<string, LocalizedLocationEntry> = {
  'museu-de-belas-artes': {
    name: 'Fine Arts Museum',
    shortName: 'Museum',
    tagline: 'Quiet galleries, gilded frames, and priceless masterpieces.',
    roles: [
      { name: 'Chief Curator', description: 'Organizes exhibitions and decides which artworks take center stage.' },
      { name: 'Night Security Guard', description: 'Patrols the galleries to protect the collection from theft and damage.' },
      { name: 'Tour Guide', description: 'Leads groups through the halls explaining the history of each piece.' },
      { name: 'Art Restorer', description: 'Repairs ancient paintings and sculptures with delicate tools.' },
      { name: 'Visitor / Collector', description: 'Admires the collection and evaluates rare pieces out of personal interest.' },
      { name: 'Art Critic', description: 'Examines the displayed works to write reviews and critiques.' },
      { name: 'Authorized Photographer', description: 'Captures galleries and artworks for catalogs and press.' },
      { name: 'Ticket Desk Receptionist', description: 'Manages tickets, visiting hours, and hands out gallery maps.' },
    ],
  },
  'laboratorio-secreto': {
    name: 'Underground Secret Lab',
    shortName: 'Secret Lab',
    tagline: 'Biometric locks, sealed vials, and classified protocols.',
    roles: [
      { name: 'Chief Scientist', description: 'Leads the experiments and holds full clearance to restricted areas.' },
      { name: 'Containment Engineer', description: 'Maintains locks, seals, and emergency containment systems.' },
      { name: 'Cryogenics Technician', description: 'Monitors frozen chambers and equipment temperatures.' },
      { name: 'Medical Researcher', description: 'Analyzes biological samples and tracks test reactions.' },
      { name: 'Biosecurity Agent', description: 'Ensures nobody enters or leaves without decontamination.' },
      { name: 'Intern / Assistant', description: 'Prepares materials, logs data, and follows senior orders.' },
      { name: 'Data Analyst', description: 'Interprets test results and code on computer terminals.' },
      { name: 'Test Subject / Volunteer', description: 'Participates in monitored trials in exchange for pay or a deal.' },
    ],
  },
  'aeroporto-internacional': {
    name: 'International Airport',
    shortName: 'Airport',
    tagline: 'Departure boards, boarding gates, and luggage in transit.',
    roles: [
      { name: 'Commercial Pilot', description: 'Commands the aircraft and checks routes, weather, and flight plans.' },
      { name: 'Flight Attendant', description: 'Guides passengers, oversees cabin safety, and serves onboard.' },
      { name: 'Customs / Immigration Officer', description: 'Checks passports, visas, and luggage at border entry.' },
      { name: 'Air Traffic Controller', description: 'Coordinates takeoffs and landings by radio from the tower.' },
      { name: 'Late Passenger', description: 'Sprints through the terminals trying not to miss boarding.' },
      { name: 'Baggage Handler', description: 'Weighs, tags, and routes suitcases along the conveyor belts.' },
      { name: 'X-Ray Security Officer', description: 'Screens bags and blocks prohibited items from restricted zones.' },
      { name: 'Duty-Free Clerk', description: 'Sells perfumes, spirits, and souvenirs in the departure lounge.' },
    ],
  },
  'prisao-de-alta-seguranca': {
    name: 'Maximum Security Prison',
    shortName: 'Prison',
    tagline: 'Watchtowers, armored cells, and timed patrols.',
    roles: [
      { name: 'Prison Warden', description: 'Oversees daily routines, rules, and discipline across the block.' },
      { name: 'Correctional Officer', description: 'Guards cells, catwalks, and escorts inmates during the day.' },
      { name: 'Veteran Inmate', description: 'Has known the routine and unspoken rules among prisoners for years.' },
      { name: 'New Inmate', description: 'Still adjusting to the environment and strict restrictions.' },
      { name: 'Defense Attorney', description: 'Meets with clients about cases, appeals, and hearings.' },
      { name: 'Infirmary Doctor', description: 'Treats injuries, illnesses, and prescriptions inside the facility.' },
      { name: 'Cafeteria Cook', description: 'Prepares and serves meals on a strict schedule.' },
      { name: 'Visitor in Visiting Room', description: 'Waits in line to speak with someone for a limited time.' },
    ],
  },
  'pronto-socorro-hospital': {
    name: 'Emergency Room / Hospital',
    shortName: 'Hospital',
    tagline: 'Nonstop shifts, rapid triage, and sterile corridors.',
    roles: [
      { name: 'ER Doctor', description: 'Handles urgent cases and decides who needs priority care.' },
      { name: 'Head Nurse', description: 'Coordinates the nursing team, medications, and patient flow.' },
      { name: 'Surgeon', description: 'Performs complex operations and handles critical cases.' },
      { name: 'Emergency Patient', description: 'Waits for treatment while dealing with pain or discomfort.' },
      { name: 'Ambulance Paramedic', description: 'Brings in critical patients straight from the streets.' },
      { name: 'Triage Receptionist', description: 'Logs charts, IDs, and organizes the waiting order.' },
      { name: 'Hospital Pharmacist', description: 'Manages inventory, dosages, and medication release.' },
      { name: 'Worried Relative', description: 'Waits anxiously for updates beside a loved one.' },
    ],
  },
  'restaurante-de-luxo': {
    name: 'Fine Dining Restaurant',
    shortName: 'Restaurant',
    tagline: 'Tasting menus, polished crystal, and a vintage cellar.',
    roles: [
      { name: 'Executive Chef', description: 'Designs the menu and enforces perfection on every plate.' },
      { name: 'Sous-Chef', description: 'The chef’s right hand; runs the fast-paced kitchen line.' },
      { name: 'Sommelier', description: 'Recommends wines and pairs drinks with each course.' },
      { name: "Maître d'", description: 'Greets guests and manages reservations and dining room seating.' },
      { name: 'Waiter', description: 'Takes orders, serves dishes, and tends tables with elegance.' },
      { name: 'VIP Guest', description: 'Dines here for status and expects flawless service.' },
      { name: 'Food Critic', description: 'Discreetly tastes dishes to review the food and service.' },
      { name: 'Bartender', description: 'Crafts signature cocktails and keeps the bar lively.' },
    ],
  },
  supermercado: {
    name: 'Supermarket',
    shortName: 'Supermarket',
    tagline: 'Packed aisles, flash deals, and checkout lines.',
    roles: [
      { name: 'Store Manager', description: 'Supervises sales, staff, and resolves customer issues.' },
      { name: 'Cashier', description: 'Scans groceries, takes payments, and closes the register.' },
      { name: 'Shelf Stocker', description: 'Restocks aisles and checks product expiration dates.' },
      { name: 'Butcher', description: 'Cuts, weighs, and wraps meats behind the chilled counter.' },
      { name: 'Baker', description: 'Bakes fresh bread and keeps the bakery display full.' },
      { name: 'Shopper with Full Cart', description: 'Compares prices and hunts down items on a shopping list.' },
      { name: 'Loss Prevention Officer', description: 'Watches aisles and exits to prevent shoplifting.' },
      { name: 'Delivery Driver / Supplier', description: 'Unloads crates and stock at the rear loading dock.' },
    ],
  },
  'oficina-mecanica': {
    name: 'Auto Repair Shop',
    shortName: 'Auto Shop',
    tagline: 'Hydraulic lifts, motor oil, and open hoods.',
    roles: [
      { name: 'Head Mechanic', description: 'Diagnoses tough mechanical faults and leads car repairs.' },
      { name: 'Auto Electrician', description: 'Fixes battery, wiring, and dashboard electrical issues.' },
      { name: 'Welder / Body Technician', description: 'Repairs dented bodywork and performs welding jobs.' },
      { name: 'Parts Counter Clerk', description: 'Pulls components from stock and prepares repair quotes.' },
      { name: 'Worried Car Owner', description: 'Waits for the diagnosis hoping the bill will not be huge.' },
      { name: 'Mechanic Apprentice', description: 'Hands over tools, cleans parts, and learns the trade.' },
      { name: 'Tow Truck Driver', description: 'Brings broken-down vehicles into the service bay.' },
      { name: 'Safety Inspector', description: 'Tests brakes, lights, and checks roadworthiness.' },
    ],
  },
  'shopping-center': {
    name: 'Shopping Mall',
    shortName: 'Mall',
    tagline: 'Escalators, bright storefronts, and a bustling food court.',
    roles: [
      { name: 'Mall General Manager', description: 'Oversees stores, hours, and the building operations.' },
      { name: 'Patrol Security Guard', description: 'Walks the floors handling incidents and guiding shoppers.' },
      { name: 'Clothing Store Salesperson', description: 'Suggests outfits, sizes, and helps shoppers at fitting rooms.' },
      { name: 'Food Court Attendant', description: 'Takes fast orders and hands out meal trays.' },
      { name: 'Shopper with Bags', description: 'Browses storefronts carrying shopping bags.' },
      { name: 'Escalator Maintenance Tech', description: 'Repairs equipment and cordons off work zones.' },
      { name: 'Janitor / Cleaning Crew', description: 'Keeps floors gleaming, restrooms clean, and hallways tidy.' },
      { name: 'Event Promoter', description: 'Runs promotional booths and draws crowds in the corridors.' },
    ],
  },
  'estadio-de-futebol': {
    name: 'Soccer Stadium',
    shortName: 'Stadium',
    tagline: 'Roaring stands, stadium floodlights, and the opening whistle.',
    roles: [
      { name: 'Team Coach', description: 'Shouts tactics from the sideline and decides substitutions.' },
      { name: 'Starting Player', description: 'On the pitch (or warming up), locked in on the match.' },
      { name: 'Head Referee', description: 'Enforces the rules, calls fouls, and hands out cards.' },
      { name: 'Assistant Referee', description: 'Runs the touchline flagging offsides and throw-ins.' },
      { name: 'Commentator / Pitch Reporter', description: 'Broadcasts the action and interviews players pitchside.' },
      { name: 'Sports Photographer', description: 'Shoots decisive plays from behind the goal.' },
      { name: 'Die-Hard Fan', description: 'Chants, waves flags, and reacts to every play in the stands.' },
      { name: 'Tunnel Security Guard', description: 'Controls locker room access and guards the pitch entrance.' },
    ],
  },
  'parque-de-diversoes': {
    name: 'Amusement Park',
    shortName: 'Theme Park',
    tagline: 'Glowing Ferris wheel, towering coasters, and festive music.',
    roles: [
      { name: 'Roller Coaster Operator', description: 'Checks safety restraints and launches the ride.' },
      { name: 'Ferris Wheel Operator', description: 'Manages boarding, unloading, and cabin rotation.' },
      { name: 'Game Booth Attendant', description: 'Explains carnival challenges and awards plush prizes.' },
      { name: 'Popcorn & Cotton Candy Vendor', description: 'Makes sweet treats and serves endless lines.' },
      { name: 'Clown / Entertainer', description: 'Interacts with guests, jokes around, and poses for photos.' },
      { name: 'Family Visitor', description: 'Hops from ride to ride enjoying the evening.' },
      { name: 'Ride Maintenance Technician', description: 'Performs constant mechanical and electrical safety checks.' },
      { name: 'Park Security Officer', description: 'Guides crowds and stops anyone cutting lines or skipping restraints.' },
    ],
  },
  'show-de-rock': {
    name: 'Rock Concert',
    shortName: 'Rock Show',
    tagline: 'Cranked amplifiers, backstage chaos, and a singing crowd.',
    roles: [
      { name: 'Lead Singer', description: 'Commands the mic and fires up the crowd at center stage.' },
      { name: 'Guitarist / Bassist', description: 'Drives the riffs and carries the live musical punch.' },
      { name: 'Drummer', description: 'Sets the tempo in the back surrounded by cymbals and drums.' },
      { name: 'Sound Engineer', description: 'Balances levels and effects at the mixing board.' },
      { name: 'Lighting Operator', description: 'Syncs spotlights, colors, and fog with every song.' },
      { name: 'Roadie / Stagehand', description: 'Swaps cables, tunes instruments, and hustles backstage.' },
      { name: 'Barricade Security', description: 'Stands between stage and crowd holding back the surge.' },
      { name: 'Front-Row Fan', description: 'Sings every lyric with hands raised high.' },
    ],
  },
  'cinema-classico': {
    name: 'Classic Movie Theater',
    shortName: 'Cinema',
    tagline: 'Red velvet seats, 35mm projector, and a darkened screen.',
    roles: [
      { name: 'Projectionist', description: 'Runs the booth up top to keep the film sharp and glitch-free.' },
      { name: 'Theater Manager', description: 'Manages showtimes, schedules, and lobby issues.' },
      { name: 'Concession Stand Worker', description: 'Serves buckets of popcorn, candy, and sodas.' },
      { name: 'Box Office Clerk', description: 'Sells tickets and tells guests which showings have seats.' },
      { name: 'Usher', description: 'Helps latecomers find their seats in the dark.' },
      { name: 'Movie Buff / Viewer', description: 'Glued to the big screen soaking in the film.' },
      { name: 'Film Critic', description: 'Studies directing, score, and acting for a review.' },
      { name: 'Theater Cleaner', description: 'Rushes in after credits roll to sweep up tubs and trash.' },
    ],
  },
  'academia-urbana': {
    name: 'Urban Gym',
    shortName: 'Gym',
    tagline: 'Iron plates, interval timers, and floor-to-ceiling mirrors.',
    roles: [
      { name: 'Personal Trainer', description: 'Builds workouts, corrects form, and motivates clients.' },
      { name: 'Front Desk Receptionist', description: 'Checks members in, handles sign-ups, and answers questions.' },
      { name: 'Bodybuilder', description: 'Trains heavy with extreme focus on weight and discipline.' },
      { name: 'Beginner Member', description: 'Eyes the machines trying to figure out how to adjust pins.' },
      { name: 'Gym Manager', description: 'Oversees memberships, equipment, and the coaching team.' },
      { name: 'Nutritionist / Consultant', description: 'Advises on meal plans, supplements, and health goals.' },
      { name: 'Equipment Technician', description: 'Adjusts cables, treadmills, and lubricates machines.' },
      { name: 'Cleaner / Sanitizer', description: 'Keeps mats, mirrors, and locker rooms spotless.' },
    ],
  },
  'estudio-de-cinema': {
    name: 'Film Studio / Soundstage',
    shortName: 'Film Studio',
    tagline: 'Clapperboards, hot spotlights, and live sets rolling.',
    roles: [
      { name: 'Film Director', description: 'Leads the set, coaches actors, and approves every take.' },
      { name: 'Director of Photography', description: 'Sets framing, lighting, and the visual look of scenes.' },
      { name: 'Camera / Crane Operator', description: 'Moves heavy camera rigs with smooth precision.' },
      { name: 'Boom Mic Operator', description: 'Holds the overhead mic to capture dialogue out of frame.' },
      { name: 'Lead Actor', description: 'Memorizes lines and plays the star under the spotlights.' },
      { name: 'Stunt Double', description: 'Steps in for risky scenes, falls, and intense action.' },
      { name: 'Background Extra', description: 'Fills out the background to make the scene feel real.' },
      { name: 'Set Producer / Grip', description: 'Builds tracks, sets, and solves shooting logistics.' },
    ],
  },
  'biblioteca-antiga': {
    name: 'Ancient Library',
    shortName: 'Library',
    tagline: 'Mahogany shelves, green lamps, and rare manuscripts.',
    roles: [
      { name: 'Head Librarian', description: 'Knows every shelf and oversees rare book loans.' },
      { name: 'Manuscript Archivist', description: 'Catalogs fragile documents and historical records.' },
      { name: 'Historian / Researcher', description: 'Spends hours buried in old volumes hunting facts.' },
      { name: 'University Student', description: 'Takes notes and reviews essays at the reading table.' },
      { name: 'Book Restorer', description: 'Stitches spines and saves pages worn down by time.' },
      { name: 'Security Guard', description: 'Enforces silence and keeps priceless works from leaving.' },
      { name: 'Ancient Text Translator', description: 'Deciphers dead languages and archaic scripts.' },
      { name: 'Curious Visitor', description: 'Admires the architecture and flips through display books.' },
    ],
  },
  'fazenda-rustica': {
    name: 'Rustic Farm',
    shortName: 'Farm',
    tagline: 'Wooden barn, open pastures, and fresh coffee at dawn.',
    roles: [
      { name: 'Farmer / Owner', description: 'Decides crops, sales, and manages the entire property.' },
      { name: 'Farmhand', description: 'Handles fences, hay bales, and tough daily chores.' },
      { name: 'Veterinarian', description: 'Examines livestock and oversees vaccines and births.' },
      { name: 'Tractor Driver', description: 'Plows the fields and hauls loads across the land.' },
      { name: 'Dairy Worker / Herder', description: 'Feeds the herd and handles daily milking.' },
      { name: 'Grain Buyer', description: 'Negotiates harvest quality, volume, and crop prices.' },
      { name: 'Farm Mechanic', description: 'Keeps tractors, pumps, and farm machinery running.' },
      { name: 'Agronomist', description: 'Tests soil, irrigation, and pests to boost yields.' },
    ],
  },
  'hotel-de-luxo': {
    name: 'Luxury Hotel',
    shortName: 'Hotel',
    tagline: 'Marble lobby, brass room keys, and five-star service.',
    roles: [
      { name: 'General Manager', description: 'Ensures every guest enjoys a flawless stay.' },
      { name: 'Concierge', description: 'Arranges exclusive requests, reservations, and tours.' },
      { name: 'Front Desk Clerk', description: 'Handles check-in, check-out, and hands out room keys.' },
      { name: 'Bellhop', description: 'Wheels luggage carts up to the suites.' },
      { name: 'Housekeeper', description: 'Manages fresh linens, towels, and spotless floors.' },
      { name: 'VIP Guest', description: 'Expects total comfort, privacy, and instant service.' },
      { name: 'Lobby Security', description: 'Monitors entrances and keeps the lounge discreetly calm.' },
      { name: 'Lounge Bartender', description: 'Pours upscale drinks for guests waiting or chatting.' },
    ],
  },
  'estacao-de-trem': {
    name: 'Vintage Train Station',
    shortName: 'Train Station',
    tagline: 'Iron platforms, central clock, and punctual departures.',
    roles: [
      { name: 'Train Engineer', description: 'Drives the locomotive and controls speed, whistle, and stops.' },
      { name: 'Stationmaster', description: 'Clears departures and coordinates rail schedules.' },
      { name: 'Ticket Inspector', description: 'Checks and punches tickets before or during the ride.' },
      { name: 'Luggage Porter', description: 'Helps travelers carry trunks and bags onto the cars.' },
      { name: 'Traveler with Suitcase', description: 'Checks the hanging clock waiting to board.' },
      { name: 'Newspaper / Coffee Vendor', description: 'Walks the platform selling news and hot drinks.' },
      { name: 'Railroad Engineer', description: 'Inspects brakes, tracks, and carriage maintenance.' },
      { name: 'Transit Police Officer', description: 'Patrols the platforms keeping order among passengers.' },
    ],
  },
  'recepcao-de-gala-casamento': {
    name: 'Gala Ball / Wedding',
    shortName: 'Gala / Wedding',
    tagline: 'Champagne flutes, grand decor, and solemn toasts.',
    roles: [
      { name: 'Bride / Hostess', description: 'Center of attention, greeting guests and enjoying the party.' },
      { name: 'Groom / Host', description: 'Welcomes family and raises toasts with friends.' },
      { name: 'Event Planner', description: 'Manages timing, entrances, and every single detail.' },
      { name: 'Event Photographer', description: 'Moves around capturing hugs, dances, and big moments.' },
      { name: 'Band Musician / DJ', description: 'Keeps the dance floor packed with tonight’s setlist.' },
      { name: 'Catering Waiter', description: 'Carries glasses and plates between glowing tables.' },
      { name: 'Guest of Honor', description: 'Sits in a prime spot and joins the main highlights.' },
      { name: 'Entrance Security', description: 'Checks the guest list and protects the event’s privacy.' },
    ],
  },
  'navio-de-cruzeiro': {
    name: 'Cruise Ship',
    shortName: 'Cruise Ship',
    tagline: 'Sunset decks, numbered cabins, and endless ocean.',
    roles: [
      { name: 'Captain', description: 'Commands the entire vessel, route, and crew safety.' },
      { name: 'First Officer', description: 'Assists on the bridge and coordinates maneuvers.' },
      { name: 'Cruise Director', description: 'Hosts entertainment, parties, and onboard activities.' },
      { name: 'Poolside Bartender', description: 'Mixes tropical drinks for guests lounging on deck.' },
      { name: 'Lifeguard', description: 'Watches over pools and hot tubs to keep swimmers safe.' },
      { name: 'Cabin Steward', description: 'Keeps staterooms tidy and fully stocked.' },
      { name: 'Vacationing Passenger', description: 'Enjoys the pools, sunshine, bars, and ocean views.' },
      { name: 'Ship Head Chef', description: 'Oversees hundreds of meals prepared out at sea.' },
    ],
  },
  'templo-perdido': {
    name: 'Lost Temple',
    shortName: 'Lost Temple',
    tagline: 'Stone steps, dense jungle, and forgotten relics.',
    roles: [
      { name: 'Lead Archaeologist', description: 'Heads the expedition and catalogs inscriptions and artifacts.' },
      { name: 'Local Jungle Guide', description: 'Clears trails and knows every shortcut and jungle hazard.' },
      { name: 'Relic Hunter', description: 'Hunts valuable pieces with an eye on private buyers.' },
      { name: 'Expedition Photographer', description: 'Documents every chamber, carving, and discovery.' },
      { name: 'Hieroglyph Translator', description: 'Deciphers ancient symbols carved on walls and altars.' },
      { name: 'Supply Porter', description: 'Carries ropes, lanterns, water, and heavy gear.' },
      { name: 'Field Biologist', description: 'Studies medicinal plants and wildlife around the ruins.' },
      { name: 'Trap Specialist', description: 'Checks loose tiles and ancient mechanisms before moving on.' },
    ],
  },
  'estacao-espacial': {
    name: 'Space Station',
    shortName: 'Space Station',
    tagline: 'Zero gravity, glowing consoles, and Earth outside the window.',
    roles: [
      { name: 'Mission Commander', description: 'Leads the crew and communicates with Mission Control.' },
      { name: 'Systems Engineer', description: 'Monitors oxygen, solar power, and module airlocks.' },
      { name: 'Docking Pilot', description: 'Steers orbital maneuvers and incoming cargo capsules.' },
      { name: 'Astrobiologist', description: 'Runs plant and cell experiments in microgravity.' },
      { name: 'Spacewalk Specialist', description: 'Performs exterior repairs in a pressurized suit.' },
      { name: 'Flight Surgeon', description: 'Tracks crew vitals and zero-gravity health effects.' },
      { name: 'Comms Technician', description: 'Keeps antennas, telemetry, and video links online.' },
      { name: 'Space Tourist', description: 'Paid a fortune to float and gaze at Earth from orbit.' },
    ],
  },
  submarino: {
    name: 'Submarine',
    shortName: 'Submarine',
    tagline: 'Silent depths, active sonar, and steel under pressure.',
    roles: [
      { name: 'Submarine Captain', description: 'Orders dives, depth changes, and silent tactics.' },
      { name: 'Sonar Operator', description: 'Listens to ocean echoes to spot vessels and obstacles.' },
      { name: 'Reactor Engineer', description: 'Controls propulsion, heat, and power beneath the sea.' },
      { name: 'Helmsman', description: 'Holds course and depth stability at the control helm.' },
      { name: 'Torpedo Officer', description: 'Preps and oversees torpedo tubes and defense systems.' },
      { name: 'Galley Cook', description: 'Whips up hot meals for the crew in a tiny kitchen.' },
      { name: 'Crew Medic', description: 'Treats injuries and stress during weeks submerged.' },
      { name: 'Radio / Crypto Tech', description: 'Decodes messages received near periscope depth.' },
    ],
  },
  'delegacia-de-policia': {
    name: 'Police Precinct',
    shortName: 'Police Station',
    tagline: 'Clue boards, typewriters, and holding cells in back.',
    roles: [
      { name: 'Police Chief', description: 'Oversees investigations, warrants, and precinct staff.' },
      { name: 'Homicide Detective', description: 'Connects leads on the board and runs tough interrogations.' },
      { name: 'Desk Clerk', description: 'Logs incident reports and transcribes statements.' },
      { name: 'Patrol Officer', description: 'Brings suspects off the street and escorts them to cells.' },
      { name: 'Forensics Expert', description: 'Examines fingerprints, photos, and sealed evidence.' },
      { name: 'Duty Lawyer', description: 'Visits detained clients demanding access to case files.' },
      { name: 'Nervous Witness', description: 'Waits to give a statement about what they saw.' },
      { name: 'Suspect in Holding Cell', description: 'Insists on their innocence behind bars awaiting release.' },
    ],
  },
  'banco-cofre-central': {
    name: 'Bank / Central Vault',
    shortName: 'Bank / Vault',
    tagline: 'Open steel vault door, gold bars, and watchful cameras.',
    roles: [
      { name: 'Bank Manager', description: 'Holds access keys and approves major transactions.' },
      { name: 'Armed Security Guard', description: 'Controls entrances, detectors, and vault access.' },
      { name: 'Bank Teller', description: 'Handles deposits, withdrawals, and cash counting.' },
      { name: 'Financial Auditor', description: 'Audits gold reserves, private boxes, and ledgers.' },
      { name: 'Millionaire Client', description: 'Came to visit their private vault box discreetly.' },
      { name: 'Vault & Alarm Tech', description: 'Services sensors, locks, and biometric panels.' },
      { name: 'Armored Truck Driver', description: 'Waits for sign-off to pick up or deliver cash bags.' },
      { name: 'Wealth Advisor', description: 'Meets clients in private booths to discuss portfolios.' },
    ],
  },
  'navio-pirata': {
    name: 'Pirate Ship',
    shortName: 'Pirate Ship',
    tagline: 'Torn sails, loaded cannons, and a storm on the high seas.',
    roles: [
      { name: 'Pirate Captain', description: 'Commands the helm, plots courses, and rules the deck.' },
      { name: 'First Mate / Quartermaster', description: 'Keeps the crew in line and divides the plunder.' },
      { name: 'Navigator / Cartographer', description: 'Reads secret maps, compass, and stars to find islands.' },
      { name: 'Master Gunner', description: 'Handles black powder and aims at rival ships.' },
      { name: 'Crow’s Nest Lookout', description: 'Scans the horizon from up high shouting at sails or land.' },
      { name: 'Deck Cook', description: 'Cooks stews and guards the barrels of rum and water.' },
      { name: 'Ship’s Carpenter', description: 'Patches the wooden hull and stops leaks in storms.' },
      { name: 'Prisoner / Stowaway', description: 'Trapped aboard trying to bargain for their life.' },
    ],
  },
  'base-polar': {
    name: 'Polar Research Base',
    shortName: 'Polar Base',
    tagline: 'Northern lights, endless snow, and isolated ice antennas.',
    roles: [
      { name: 'Expedition Leader', description: 'Coordinates research, supplies, and blizzard safety.' },
      { name: 'Glaciologist', description: 'Drills ancient ice cores to study climate history.' },
      { name: 'Meteorologist', description: 'Reads radar and warns when storms ground everyone.' },
      { name: 'Radio / Satellite Operator', description: 'Keeps the base’s sole link to the outside world.' },
      { name: 'Snowcat Driver', description: 'Pilots tracked vehicles and snowmobiles over ice.' },
      { name: 'Generator Mechanic', description: 'Keeps heat and power alive at forty below zero.' },
      { name: 'Station Doctor', description: 'Treats frostbite, injuries, and long isolation.' },
      { name: 'Base Cook', description: 'Prepares hearty hot meals to keep crew morale high.' },
    ],
  },
  'acampamento-na-floresta': {
    name: 'Forest Campsite',
    shortName: 'Campsite',
    tagline: 'Tall pines, pitched tents, and a campfire under stars.',
    roles: [
      { name: 'Trail Leader / Guide', description: 'Plans the route, leads the group, and knows the woods.' },
      { name: 'Park Ranger', description: 'Monitors campfires, protects wildlife, and guides campers.' },
      { name: 'Survival Specialist', description: 'Starts fires, ties knots, and builds shelters with ease.' },
      { name: 'Nature Photographer', description: 'Wakes before dawn to shoot wildlife and starry skies.' },
      { name: 'Campfire Cook', description: 'Brews kettle coffee and cooks dinner over open flames.' },
      { name: 'First-Time Camper', description: 'Struggles with tent poles and jumps at forest noises.' },
      { name: 'Guitar Player', description: 'Entertains the circle around the fire with songs and tales.' },
      { name: 'Stargazer', description: 'Points out constellations far from city lights.' },
    ],
  },
  'cassino-clandestino': {
    name: 'Underground Casino',
    shortName: 'Casino',
    tagline: 'Velvet drapes, green felt tables, and high-stakes bets.',
    roles: [
      { name: 'Casino Boss', description: 'Runs the house from the shadows and knows every VIP.' },
      { name: 'Croupier / Dealer', description: 'Deals cards and spins the roulette wheel effortlessly.' },
      { name: 'Pro Gambler', description: 'Reads bluffs, counts odds, and bets ice-cold at the table.' },
      { name: 'Indebted Bettor', description: 'Desperately tries to win back losses on one last hand.' },
      { name: 'Secret Door Bouncer', description: 'Only lets in guests who know tonight’s password.' },
      { name: 'VIP Lounge Bartender', description: 'Pours rare whiskey and overhears bar secrets.' },
      { name: 'Pit Boss', description: 'Watches every hand to stop cheating or marked cards.' },
      { name: 'Undercover Informant', description: 'Blends in among gamblers tracking who moves big money.' },
    ],
  },
};

export const LOCATIONS_ES: Record<string, LocalizedLocationEntry> = {
  'museu-de-belas-artes': {
    name: 'Museo de Bellas Artes',
    shortName: 'Museo',
    tagline: 'Galerías silenciosas, marcos dorados y obras invaluables.',
    roles: [
      { name: 'Curador Jefe', description: 'Organiza las exposiciones y decide qué obras se destacan.' },
      { name: 'Guardia Nocturno', description: 'Hace rondas por las galerías protegiendo las obras de robos.' },
      { name: 'Guía Turístico', description: 'Conduce grupos por los salones explicando la historia de cada pieza.' },
      { name: 'Restaurador de Obras', description: 'Repara pinturas y esculturas antiguas con herramientas finas.' },
      { name: 'Visitante / Coleccionista', description: 'Admira la colección y evalúa piezas raras por interés personal.' },
      { name: 'Crítico de Arte', description: 'Analiza el trabajo expuesto para escribir reseñas y críticas.' },
      { name: 'Fotógrafo Autorizado', description: 'Fotografía galerías y obras para catálogos y difusión.' },
      { name: 'Recepcionista de Taquilla', description: 'Controla entradas, horarios de visita y entrega mapas.' },
    ],
  },
  'laboratorio-secreto': {
    name: 'Laboratorio Secreto Subterráneo',
    shortName: 'Laboratorio',
    tagline: 'Acceso biométrico, tubos sellados y protocolos confidenciales.',
    roles: [
      { name: 'Científico Jefe', description: 'Lidera los experimentos y tiene acceso total a zonas restringidas.' },
      { name: 'Ingeniero de Contención', description: 'Cuida cerraduras, sellos y sistemas de emergencia.' },
      { name: 'Técnico de Criogenia', description: 'Controla cámaras congeladas y temperatura de los equipos.' },
      { name: 'Médico Investigador', description: 'Analiza muestras biológicas y sigue reacciones en pruebas.' },
      { name: 'Agente de Bioseguridad', description: 'Garantiza que nadie entre o salga sin descontaminación.' },
      { name: 'Pasante / Asistente', description: 'Prepara materiales, anota datos y sigue órdenes de los líderes.' },
      { name: 'Analista de Datos', description: 'Interpreta resultados y códigos en terminales informáticas.' },
      { name: 'Sujeto de Prueba / Voluntario', description: 'Participa en ensayos controlados a cambio de un pago o acuerdo.' },
    ],
  },
  'aeroporto-internacional': {
    name: 'Aeropuerto Internacional',
    shortName: 'Aeropuerto',
    tagline: 'Pantallas de embarque, puertas de salida y maletas en tránsito.',
    roles: [
      { name: 'Piloto Comercial', description: 'Comanda la aeronave y revisa rutas, clima y planes de vuelo.' },
      { name: 'Auxiliar de Vuelo', description: 'Orienta pasajeros, cuida la seguridad y atiende a bordo.' },
      { name: 'Agente de Aduana / Migración', description: 'Verifica pasaportes, visas y equipaje al entrar al país.' },
      { name: 'Controlador Aéreo', description: 'Coordina despegues y aterrizajes por radio desde la torre.' },
      { name: 'Pasajero Atrasado', description: 'Corre por los pasillos intentando no perder su embarque.' },
      { name: 'Encargado de Equipaje', description: 'Pesa, etiqueta y envía maletas por las cintas.' },
      { name: 'Seguridad de Rayos X', description: 'Inspecciona mochilas e impide objetos prohibidos en zona segura.' },
      { name: 'Vendedor de Duty Free', description: 'Vende perfumes, bebidas y recuerdos en la zona de embarque.' },
    ],
  },
  'prisao-de-alta-seguranca': {
    name: 'Prisión de Alta Seguridad',
    shortName: 'Prisión',
    tagline: 'Torres de vigilancia, celdas blindadas y rondas estrictas.',
    roles: [
      { name: 'Director de la Prisión', description: 'Administra la rutina, reglas y disciplina de todo el módulo.' },
      { name: 'Guardia Penitenciario', description: 'Vigila celdas, pasarelas y escolta internos durante el día.' },
      { name: 'Recluso Veterano', description: 'Conoce la rutina y reglas no escritas entre presos desde hace años.' },
      { name: 'Recluso Recién Llegado', description: 'Aún se está adaptando al ambiente y a las restricciones.' },
      { name: 'Abogado Defensor', description: 'Conversa con clientes sobre causas, apelaciones y audiencias.' },
      { name: 'Médico de Enfermería', description: 'Trata heridas, enfermedades y medicación dentro de la unidad.' },
      { name: 'Cocinero del Comedor', description: 'Prepara y sirve comidas en horarios rígidos.' },
      { name: 'Visitante en Sala de Visitas', description: 'Espera su turno para hablar con alguien por tiempo limitado.' },
    ],
  },
  'pronto-socorro-hospital': {
    name: 'Urgencias / Hospital',
    shortName: 'Hospital',
    tagline: 'Guardia continua, triaje rápido y pasillos esterilizados.',
    roles: [
      { name: 'Médico de Guardia', description: 'Atiende emergencias rápidas y decide quién tiene prioridad.' },
      { name: 'Enfermero Jefe', description: 'Coordina al equipo, medicaciones y el flujo de pacientes.' },
      { name: 'Cirujano', description: 'Realiza cirugías complejas y atiende casos graves.' },
      { name: 'Paciente en Urgencias', description: 'Espera atención lidiando con dolor o malestar.' },
      { name: 'Paramédico de Ambulancia', description: 'Trae pacientes en estado crítico directo desde la calle.' },
      { name: 'Recepcionista de Triaje', description: 'Registra fichas, documentos y organiza el orden de espera.' },
      { name: 'Farmacéutico Hospitalario', description: 'Controla inventario, dosis y entrega de medicamentos.' },
      { name: 'Familiar Acompañante', description: 'Espera noticias preocupado junto a un ser querido.' },
    ],
  },
  'restaurante-de-luxo': {
    name: 'Restaurante de Lujo',
    shortName: 'Restaurante',
    tagline: 'Menú degustación, copas de cristal y cava climatizada.',
    roles: [
      { name: 'Chef Ejecutivo', description: 'Crea el menú y garantiza la excelencia de cada plato.' },
      { name: 'Sous-Chef', description: 'Mano derecha del chef; coordina el ritmo intenso de la cocina.' },
      { name: 'Sommelier', description: 'Recomienda vinos y marida bebidas con el menú.' },
      { name: 'Maître', description: 'Recibe a los comensales y organiza reservas y mesas.' },
      { name: 'Mesero', description: 'Toma pedidos, sirve platos y atiende mesas con elegancia.' },
      { name: 'Cliente VIP', description: 'Frecuenta el lugar por prestigio y espera trato impecable.' },
      { name: 'Crítico Gastronómico', description: 'Prueba platos discretamente para evaluar el servicio.' },
      { name: 'Bartender', description: 'Prepara cócteles de autor y mantiene viva la barra.' },
    ],
  },
  supermercado: {
    name: 'Supermercado',
    shortName: 'Supermercado',
    tagline: 'Pasillos llenos, ofertas relámpago y filas en caja.',
    roles: [
      { name: 'Gerente de Tienda', description: 'Supervisa ventas, empleados y resuelve reclamos de clientes.' },
      { name: 'Cajero', description: 'Escanea compras, cobra pagos y cierra caja al terminar el turno.' },
      { name: 'Reponedor de Estantes', description: 'Abastece pasillos y revisa fechas de vencimiento.' },
      { name: 'Carnicero', description: 'Corta, pesa y empaca carnes detrás del mostrador frío.' },
      { name: 'Panadero', description: 'Hornea pan fresco y mantiene llena la vitrina de panadería.' },
      { name: 'Cliente con Carrito Lleno', description: 'Compara precios y busca productos de su lista.' },
      { name: 'Guardia de Seguridad', description: 'Observa pasillos y salidas para evitar hurtos.' },
      { name: 'Repartidor / Proveedor', description: 'Descarga cajas y mercancía en el muelle trasero.' },
    ],
  },
  'oficina-mecanica': {
    name: 'Taller Mecánico',
    shortName: 'Taller',
    tagline: 'Elevadores hidráulicos, olor a aceite y motores abiertos.',
    roles: [
      { name: 'Mecánico Jefe', description: 'Diagnostica fallas difíciles y coordina las reparaciones.' },
      { name: 'Electricista Automotriz', description: 'Resuelve fallas en baterías, cableado y tableros.' },
      { name: 'Soldador / Chapista', description: 'Repara carrocerías abolladas y hace trabajos de soldadura.' },
      { name: 'Encargado de Repuestos', description: 'Busca piezas en inventario y entrega presupuestos.' },
      { name: 'Cliente Preocupado', description: 'Espera el diagnóstico rogando que el arreglo no salga caro.' },
      { name: 'Aprendiz de Mecánico', description: 'Alcanza herramientas, limpia piezas y aprende el oficio.' },
      { name: 'Conductor de Grúa', description: 'Trae vehículos averiados hasta el patio del taller.' },
      { name: 'Inspector de Seguridad', description: 'Prueba frenos, luces y revisa que todo esté listo para circular.' },
    ],
  },
  'shopping-center': {
    name: 'Centro Comercial',
    shortName: 'Centro Comercial',
    tagline: 'Escaleras mecánicas, vitrinas iluminadas y patio de comidas.',
    roles: [
      { name: 'Gerente General', description: 'Administra tiendas, horarios y estructura del edificio.' },
      { name: 'Guardia de Ronda', description: 'Recorre los pisos atendiendo incidentes y guiando al público.' },
      { name: 'Vendedor de Tienda de Ropa', description: 'Ofrece prendas, tallas y ayuda en los probadores.' },
      { name: 'Empleado del Patio de Comidas', description: 'Toma pedidos y entrega bandejas rápidamente.' },
      { name: 'Cliente de Compras', description: 'Pasea por las vitrinas cargando bolsas.' },
      { name: 'Técnico de Escaleras Mecánicas', description: 'Repara equipos y aísla zonas en mantenimiento.' },
      { name: 'Personal de Limpieza', description: 'Mantiene pisos brillantes, baños y pasillos impecables.' },
      { name: 'Promotor de Eventos', description: 'Organiza campañas promocionales y atrae público.' },
    ],
  },
  'estadio-de-futebol': {
    name: 'Estadio de Fútbol',
    shortName: 'Estadio',
    tagline: 'Gradas vibrantes, reflectores encendidos y pitazo inicial.',
    roles: [
      { name: 'Director Técnico', description: 'Grita instrucciones desde la línea y decide cambios.' },
      { name: 'Jugador Titular', description: 'Está en cancha (o calentando) concentrado en el partido.' },
      { name: 'Árbitro Principal', description: 'Controla el reglamento, cobra faltas y saca tarjetas.' },
      { name: 'Árbitro Asistente', description: 'Corre por la banda señalando fueras de juego y saques.' },
      { name: 'Relator / Reportero de Campo', description: 'Transmite emociones y entrevista jugadores al borde del césped.' },
      { name: 'Fotógrafo Deportivo', description: 'Se ubica detrás del arco capturando jugadas decisivas.' },
      { name: 'Hincha Fanático', description: 'Canta, agita banderas y reacciona a cada jugada en la tribuna.' },
      { name: 'Seguridad del Túnel', description: 'Controla el acceso a vestuarios y protege la salida al campo.' },
    ],
  },
  'parque-de-diversoes': {
    name: 'Parque de Diversiones',
    shortName: 'Parque',
    tagline: 'Rueda gigante iluminada, montañas rusas y música festiva.',
    roles: [
      { name: 'Operador de Montaña Rusa', description: 'Revisa trabas de seguridad y activa el recorrido.' },
      { name: 'Operador de Rueda Gigante', description: 'Controla embarque, descenso y giro de las cabinas.' },
      { name: 'Atendente de Puesto de Juegos', description: 'Explica retos y entrega peluches de premio.' },
      { name: 'Vendedor de Palomitas y Algodón', description: 'Prepara dulces y atiende filas sin descanso.' },
      { name: 'Payaso / Animador', description: 'Interactúa con el público, bromea y posa para fotos.' },
      { name: 'Visitante en Familia', description: 'Va de atracción en atracción disfrutando la noche.' },
      { name: 'Técnico de Atracciones', description: 'Hace revisiones mecánicas y eléctricas constantes.' },
      { name: 'Seguridad del Parque', description: 'Guía multitudes y evita que alguien se salte filas o seguros.' },
    ],
  },
  'show-de-rock': {
    name: 'Concierto de Rock',
    shortName: 'Concierto',
    tagline: 'Amplificadores al máximo, camerinos y público coreando.',
    roles: [
      { name: 'Vocalista', description: 'Domina el micrófono y enciende al público frente al escenario.' },
      { name: 'Guitarrista / Bajista', description: 'Crea los riffs y sostiene la fuerza de la música en vivo.' },
      { name: 'Baterista', description: 'Marca el ritmo atrás rodeado de platillos y tambores.' },
      { name: 'Técnico de Sonido', description: 'Equilibra volúmenes y efectos en la consola de audio.' },
      { name: 'Operador de Luces', description: 'Sincroniza reflectores, colores y humo con cada canción.' },
      { name: 'Roadie / Auxiliar de Escenario', description: 'Cambia cables, afina instrumentos y corre tras bambalinas.' },
      { name: 'Seguridad de la Valla', description: 'Está entre escenario y público conteniendo empujones.' },
      { name: 'Fan en Primera Fila', description: 'Canta todas las letras con las manos en alto.' },
    ],
  },
  'cinema-classico': {
    name: 'Cine Clásico',
    shortName: 'Cine',
    tagline: 'Butacas de terciopelo rojo, proyector 35mm y sala oscura.',
    roles: [
      { name: 'Proyeccionista', description: 'Opera la cabina en lo alto para mantener el filme enfocado.' },
      { name: 'Gerente del Cine', description: 'Organiza funciones, horarios y resuelve imprevistos.' },
      { name: 'Vendedor de Palomitas / Dulces', description: 'Sirve cubetas de palomitas, dulces y bebidas.' },
      { name: 'Taquillero', description: 'Vende boletos e indica qué funciones tienen asientos.' },
      { name: 'Acomodador con Linterna', description: 'Ayuda a quienes llegan tarde a ubicar sus asientos.' },
      { name: 'Espectador / Cinéfilo', description: 'Concentrado en la pantalla disfrutando la película.' },
      { name: 'Crítico de Cine', description: 'Observa dirección, música y actuación para su reseña.' },
      { name: 'Personal de Limpieza', description: 'Entra rápido al terminar la función para recoger envases.' },
    ],
  },
  'academia-urbana': {
    name: 'Gimnasio Urbano',
    shortName: 'Gimnasio',
    tagline: 'Discos de hierro, cronómetros y espejos de piso a techo.',
    roles: [
      { name: 'Entrenador Personal', description: 'Arma rutinas, corrige postura y motiva alumnos.' },
      { name: 'Recepcionista', description: 'Controla el ingreso, inscripciones y responde dudas.' },
      { name: 'Fisicoculturista', description: 'Entrena pesado con enfoque extremo en carga y disciplina.' },
      { name: 'Alumno Principiante', description: 'Mira las máquinas intentando entender cómo ajustar pesos.' },
      { name: 'Gerente del Gimnasio', description: 'Supervisa planes, equipos y al equipo de instructores.' },
      { name: 'Nutricionista / Asesor', description: 'Orienta dietas, suplementos y metas de salud.' },
      { name: 'Técnico de Máquinas', description: 'Ajusta cables, caminadoras y lubrica equipos.' },
      { name: 'Personal de Limpieza', description: 'Mantiene colchonetas, espejos y vestidores limpios.' },
    ],
  },
  'estudio-de-cinema': {
    name: 'Estudio de Cine / Set',
    shortName: 'Estudio de Cine',
    tagline: 'Claquetas, reflectores calientes y escenas en rodaje.',
    roles: [
      { name: 'Director de Cine', description: 'Dirige el set, guía actores y aprueba cada toma.' },
      { name: 'Director de Fotografía', description: 'Define encuadres, luces y el estilo visual de las escenas.' },
      { name: 'Operador de Cámara / Grúa', description: 'Mueve equipos pesados con precisión milimétrica.' },
      { name: 'Sonidista (Boom)', description: 'Sostiene el micrófono en alto para captar voces sin salir en cuadro.' },
      { name: 'Actor Principal', description: 'Memoriza diálogos e interpreta al protagonista bajo las luces.' },
      { name: 'Doble de Riesgo', description: 'Sustituye actores en caídas, peligros y acción intensa.' },
      { name: 'Extra / Figurante', description: 'Compone el fondo dando realismo al ambiente.' },
      { name: 'Productor de Set / Tramoyista', description: 'Arma rieles, decorados y resuelve la logística del rodaje.' },
    ],
  },
  'biblioteca-antiga': {
    name: 'Biblioteca Antigua',
    shortName: 'Biblioteca',
    tagline: 'Estantes de caoba, lámparas verdes y manuscritos raros.',
    roles: [
      { name: 'Bibliotecario Jefe', description: 'Conoce cada estante y controla préstamos de obras raras.' },
      { name: 'Archivista de Manuscritos', description: 'Organiza documentos frágiles y registros históricos.' },
      { name: 'Historiador / Investigador', description: 'Pasa horas sumergido en libros antiguos buscando datos.' },
      { name: 'Estudiante Universitario', description: 'Toma apuntes y repasa trabajos en la mesa de lectura.' },
      { name: 'Restaurador de Libros', description: 'Cose lomos y recupera páginas dañadas por el tiempo.' },
      { name: 'Vigilante de Sala', description: 'Mantiene el silencio e impide retirar obras valiosas.' },
      { name: 'Traductor de Textos Antiguos', description: 'Descifra lenguas muertas y escrituras difíciles.' },
      { name: 'Visitante Curioso', description: 'Admira la arquitectura y hojea ejemplares expuestos.' },
    ],
  },
  'fazenda-rustica': {
    name: 'Granja Rústica',
    shortName: 'Granja',
    tagline: 'Granero de madera, pasto abierto y café fresco al amanecer.',
    roles: [
      { name: 'Granjero / Propietario', description: 'Decide cultivos, ventas y cuida toda la propiedad.' },
      { name: 'Peón / Trabajador Rural', description: 'Se encarga de cercas, heno y tareas pesadas diarias.' },
      { name: 'Veterinario', description: 'Examina animales y atiende vacunas y nacimientos.' },
      { name: 'Conductor de Tractor', description: 'Ara la tierra y transporta cargas por los campos.' },
      { name: 'Ordeñador / Ganadero', description: 'Alimenta el rebaño y realiza el ordeño diario.' },
      { name: 'Comprador de Granos', description: 'Negocia cosechas, calidad y precios del grano.' },
      { name: 'Mecánico Agrícola', description: 'Mantiene tractores, bombas y maquinaria en marcha.' },
      { name: 'Agrónomo', description: 'Evalúa suelo, riego y plagas para mejorar la producción.' },
    ],
  },
  'hotel-de-luxo': {
    name: 'Hotel de Lujo',
    shortName: 'Hotel',
    tagline: 'Lobby de mármol, llaves doradas y servicio cinco estrellas.',
    roles: [
      { name: 'Gerente General', description: 'Garantiza que la estadía de cada huésped sea impecable.' },
      { name: 'Conserje', description: 'Resuelve pedidos exclusivos, reservas externas y paseos.' },
      { name: 'Recepcionista', description: 'Hace check-in, check-out y entrega llaves de habitaciones.' },
      { name: 'Botones / Maletero', description: 'Lleva el equipaje en el carrito hasta las suites.' },
      { name: 'Camarera / Ama de Llaves', description: 'Organiza sábanas, toallas y limpieza de los pisos.' },
      { name: 'Huésped VIP', description: 'Espera máximo confort, privacidad y servicio rápido.' },
      { name: 'Seguridad del Lobby', description: 'Vigila entradas y mantiene calma discreta en el salón.' },
      { name: 'Bartender del Lounge', description: 'Sirve tragos sofisticados a quienes esperan o conversan.' },
    ],
  },
  'estacao-de-trem': {
    name: 'Estación de Tren Vintage',
    shortName: 'Estación',
    tagline: 'Andenes de hierro, reloj central y salidas puntuales.',
    roles: [
      { name: 'Maquinista', description: 'Conduce la locomotora y controla velocidad, silbato y paradas.' },
      { name: 'Jefe de Estación', description: 'Autoriza salidas y coordina el horario de vías.' },
      { name: 'Revisor de Boletos', description: 'Revisa y perfora boletos antes o durante el viaje.' },
      { name: 'Maletero', description: 'Ayuda a pasajeros a llevar baúles y bolsos a los vagones.' },
      { name: 'Viajero con Maleta', description: 'Mira el reloj colgante esperando el embarque.' },
      { name: 'Vendedor de Diarios / Café', description: 'Recorre el andén ofreciendo noticias y bebidas calientes.' },
      { name: 'Ingeniero Ferroviario', description: 'Revisa frenos, rieles y mantenimiento de vagones.' },
      { name: 'Policía Ferroviario', description: 'Patrulla los andenes manteniendo el orden.' },
    ],
  },
  'recepcao-de-gala-casamento': {
    name: 'Baile de Gala / Boda',
    shortName: 'Gala / Boda',
    tagline: 'Copas de champán, salón decorado y brindis solemnes.',
    roles: [
      { name: 'Novia / Anfitriona', description: 'Centro de atención, saluda invitados y disfruta la fiesta.' },
      { name: 'Novio / Anfitrión', description: 'Recibe familiares y brinda con sus amigos.' },
      { name: 'Organizador de Eventos', description: 'Controla horarios, entradas y cuida cada detalle.' },
      { name: 'Fotógrafo del Evento', description: 'Circula capturando abrazos, bailes y momentos clave.' },
      { name: 'Músico de Banda / DJ', description: 'Mantiene la pista llena con la música de la noche.' },
      { name: 'Mesero del Banquete', description: 'Sirve copas y platos entre las mesas iluminadas.' },
      { name: 'Invitado de Honor', description: 'Ocupa lugar destacado y participa en los momentos centrales.' },
      { name: 'Seguridad de la Entrada', description: 'Revisa la lista de invitados y protege la privacidad.' },
    ],
  },
  'navio-de-cruzeiro': {
    name: 'Barco Crucero',
    shortName: 'Crucero',
    tagline: 'Cubierta al atardecer, camarotes numerados y mar abierto.',
    roles: [
      { name: 'Capitán', description: 'Comanda toda la embarcación, ruta y seguridad a bordo.' },
      { name: 'Primer Oficial', description: 'Apoya en el puente de mando y coordina maniobras.' },
      { name: 'Director de Crucero', description: 'Anima fiestas, espectáculos y actividades a bordo.' },
      { name: 'Bartender de la Piscina', description: 'Prepara tragos tropicales para quienes descansan en cubierta.' },
      { name: 'Salvavidas', description: 'Vigila piscinas y jacuzzis garantizando seguridad.' },
      { name: 'Camarero de Camarote', description: 'Mantiene los camarotes ordenados y abastecidos.' },
      { name: 'Pasajero de Vacaciones', description: 'Disfruta piscinas, sol, bares y la vista al mar.' },
      { name: 'Chef del Barco', description: 'Coordina cientos de comidas en altamar.' },
    ],
  },
  'templo-perdido': {
    name: 'Templo Perdido',
    shortName: 'Templo',
    tagline: 'Escalones de piedra, selva densa y reliquias olvidadas.',
    roles: [
      { name: 'Arqueólogo Jefe', description: 'Lidera la expedición y cataloga inscripciones y reliquias.' },
      { name: 'Guía Local de la Selva', description: 'Abre senderos y conoce peligros y atajos de la zona.' },
      { name: 'Cazador de Reliquias', description: 'Busca piezas valiosas pensando en compradores privados.' },
      { name: 'Fotógrafo de Expedición', description: 'Documenta cada cámara, escultura y hallazgo.' },
      { name: 'Traductor de Jeroglíficos', description: 'Descifra símbolos tallados en paredes y altares.' },
      { name: 'Porteador de Suministros', description: 'Carga cuerdas, linternas, agua y equipo pesado.' },
      { name: 'Biólogo de Campo', description: 'Estudia plantas medicinales y fauna en las ruinas.' },
      { name: 'Especialista en Trampas', description: 'Revisa losas flojas y mecanismos antiguos antes de avanzar.' },
    ],
  },
  'estacao-espacial': {
    name: 'Estación Espacial',
    shortName: 'Estación Espacial',
    tagline: 'Gravedad cero, paneles luminosos y la Tierra por la ventana.',
    roles: [
      { name: 'Comandante de Misión', description: 'Coordina a la tripulación y enlaces con la base en la Tierra.' },
      { name: 'Ingeniero de Sistemas', description: 'Vigila oxígeno, energía solar y sellado de módulos.' },
      { name: 'Piloto de Acoplamiento', description: 'Controla maniobras orbitales y llegada de cápsulas.' },
      { name: 'Astrobiólogo', description: 'Realiza experimentos con plantas y células en microgravedad.' },
      { name: 'Especialista en Caminata Espacial', description: 'Hace reparaciones externas en traje presurizado.' },
      { name: 'Médico Aeroespacial', description: 'Controla signos vitales y efectos de la falta de gravedad.' },
      { name: 'Técnico de Comunicaciones', description: 'Mantiene antenas, telemetría y enlaces de video activos.' },
      { name: 'Turista Espacial', description: 'Pagó una fortuna para flotar y mirar el planeta desde órbita.' },
    ],
  },
  submarino: {
    name: 'Submarino',
    shortName: 'Submarino',
    tagline: 'Profundidades silenciosas, sonar activo y acero bajo presión.',
    roles: [
      { name: 'Comandante del Submarino', description: 'Ordena inmersiones, profundidad y estrategia silenciosa.' },
      { name: 'Operador de Sonar', description: 'Escucha ecos del océano para detectar barcos y obstáculos.' },
      { name: 'Ingeniero del Reactor', description: 'Controla propulsión, temperatura y energía bajo el mar.' },
      { name: 'Timonel de Profundidad', description: 'Mantiene el rumbo y estabilidad en los controles.' },
      { name: 'Oficial de Torpedos', description: 'Prepara y supervisa tubos y sistemas de defensa.' },
      { name: 'Cocinero de a Bordo', description: 'Prepara comidas calientes en una cocina diminuta.' },
      { name: 'Médico de la Tripulación', description: 'Atiende heridas y estrés durante semanas sumergidos.' },
      { name: 'Técnico de Radio / Criptografía', description: 'Decodifica mensajes recibidos cerca de la superficie.' },
    ],
  },
  'delegacia-de-policia': {
    name: 'Comisaría de Policía',
    shortName: 'Comisaría',
    tagline: 'Pizarra de pistas, máquinas de escribir y celdas al fondo.',
    roles: [
      { name: 'Comisario Titular', description: 'Coordina investigaciones, órdenes y al equipo policial.' },
      { name: 'Detective de Homicidios', description: 'Conecta pruebas en el mural y dirige interrogatorios.' },
      { name: 'Secretario de Guardia', description: 'Registra denuncias y transcribe declaraciones.' },
      { name: 'Oficial de Patrulla', description: 'Trae sospechosos de la calle y los escolta a celdas.' },
      { name: 'Perito Criminalístico', description: 'Analiza huellas, fotos y evidencias selladas.' },
      { name: 'Abogado de Turno', description: 'Acompaña detenidos exigiendo acceso al expediente.' },
      { name: 'Testigo Nervioso', description: 'Espera para declarar lo que presenció.' },
      { name: 'Sospechoso en Celda', description: 'Insiste en su inocencia tras las rejas esperando salir.' },
    ],
  },
  'banco-cofre-central': {
    name: 'Banco / Bóveda Central',
    shortName: 'Banco / Bóveda',
    tagline: 'Puerta blindada abierta, lingotes de oro y cámaras atentas.',
    roles: [
      { name: 'Gerente del Banco', description: 'Tiene llaves de acceso y autoriza grandes movimientos.' },
      { name: 'Guardia Armado', description: 'Controla accesos, detectores y entrada a la bóveda.' },
      { name: 'Cajero Bancario', description: 'Maneja depósitos, retiros y conteo de billetes.' },
      { name: 'Auditor Financiero', description: 'Revisa reservas de oro, cajas privadas y registros.' },
      { name: 'Cliente Millonario', description: 'Vino a acceder a su caja privada con total discreción.' },
      { name: 'Técnico de Alarma y Bóveda', description: 'Mantiene sensores, cerraduras y claves biométricas.' },
      { name: 'Conductor de Camión Blindado', description: 'Espera firma para retirar o entregar sacos de dinero.' },
      { name: 'Asesor de Inversiones', description: 'Atiende clientes en despachos privados sobre patrimonio.' },
    ],
  },
  'navio-pirata': {
    name: 'Barco Pirata',
    shortName: 'Barco Pirata',
    tagline: 'Velas rasgadas, cañones listos y tormenta en altamar.',
    roles: [
      { name: 'Capitán Pirata', description: 'Domina el timón, decide rutas e impone respeto absoluto.' },
      { name: 'Primer Oficial / Contramaestre', description: 'Mantiene firme a la tripulación y reparte el botín.' },
      { name: 'Navegante / Cartógrafo', description: 'Lee mapas secretos, brújula y estrellas para hallar islas.' },
      { name: 'Artillero de Cañones', description: 'Cuida la pólvora y apunta hacia barcos enemigos.' },
      { name: 'Vigía del Mástil', description: 'Observa el horizonte desde lo alto gritando al ver tierra o velas.' },
      { name: 'Cocinero de Cubierta', description: 'Prepara guisos y vigila los barriles de ron y agua.' },
      { name: 'Carpintero Naval', description: 'Repara el casco de madera y sella fugas en tormentas.' },
      { name: 'Prisionero / Polizón', description: 'Atrapado a bordo intentando negociar su vida.' },
    ],
  },
  'base-polar': {
    name: 'Base Polar / Ártico',
    shortName: 'Base Polar',
    tagline: 'Aurora boreal, nieve infinita y antenas aisladas en el hielo.',
    roles: [
      { name: 'Jefe de Expedición', description: 'Coordina investigaciones, víveres y seguridad ante ventiscas.' },
      { name: 'Glaciólogo', description: 'Perfora capas de hielo antiguo para estudiar el clima.' },
      { name: 'Meteorólogo', description: 'Lee radares y avisa cuando las tormentas impiden salir.' },
      { name: 'Operador de Radio / Satélite', description: 'Mantiene el único enlace de la base con el mundo.' },
      { name: 'Piloto de Vehículo de Nieve', description: 'Conduce tractores y motos de nieve sobre el hielo.' },
      { name: 'Mecánico de Generadores', description: 'Garantiza calefacción y energía a cuarenta bajo cero.' },
      { name: 'Médico de la Estación', description: 'Trata hipotermia, accidentes y aislamiento prolongado.' },
      { name: 'Cocinero de la Base', description: 'Prepara comidas calóricas para mantener alto el ánimo.' },
    ],
  },
  'acampamento-na-floresta': {
    name: 'Campamento en el Bosque',
    shortName: 'Campamento',
    tagline: 'Pinos altos, carpas armadas y fogata bajo las estrellas.',
    roles: [
      { name: 'Líder de Sendero / Guía', description: 'Planifica la ruta, guía al grupo y conoce el bosque.' },
      { name: 'Guardabosques', description: 'Vigila fogatas, protege la reserva y orienta visitantes.' },
      { name: 'Especialista en Supervivencia', description: 'Enciende fuego, ata nudos e improvisa refugios.' },
      { name: 'Fotógrafo de Naturaleza', description: 'Madruga para capturar fauna y el cielo estrellado.' },
      { name: 'Cocinero de la Fogata', description: 'Prepara café en tetera y cena al aire libre.' },
      { name: 'Campista Novato', description: 'Lucha para armar la carpa y se asusta con ruidos nocturnos.' },
      { name: 'Músico de la Guitarra', description: 'Anima la ronda junto al fuego con canciones e historias.' },
      { name: 'Observador de Estrellas', description: 'Señala constelaciones lejos de las luces de la ciudad.' },
    ],
  },
  'cassino-clandestino': {
    name: 'Casino Clandestino',
    shortName: 'Casino',
    tagline: 'Cortinas de terciopelo, mesas verdes y apuestas de alto riesgo.',
    roles: [
      { name: 'Dueño del Casino', description: 'Controla la casa desde las sombras y conoce a cada VIP.' },
      { name: 'Crupier / Dealer', description: 'Reparte cartas y gira la ruleta con agilidad impecable.' },
      { name: 'Jugador Profesional', description: 'Lee faroles, calcula probabilidades y apuesta con frialdad.' },
      { name: 'Apostador Endeudado', description: 'Intenta recuperar pérdidas desesperadamente en la última mano.' },
      { name: 'Seguridad de la Puerta Secreta', description: 'Solo deja pasar a quien sabe la contraseña de la noche.' },
      { name: 'Bartender del Salón', description: 'Sirve whisky exclusivo y escucha secretos en la barra.' },
      { name: 'Supervisor de Mesa (Pit Boss)', description: 'Vigila cada jugada para impedir trampas o cartas marcadas.' },
      { name: 'Informante Encubierto', description: 'Se mezcla entre apostadores observando quién mueve dinero.' },
    ],
  },
};

export interface LocalizedLocation extends LocationScenario {
  categoryLabel: string;
}

export function getLocalizedLocation(
  loc: LocationScenario,
  lang: Language
): LocalizedLocation {
  const t = TRANSLATIONS[lang];
  const categoryLabel = t.categories[loc.category] ?? loc.category;
  if (lang === 'pt') {
    return { ...loc, categoryLabel };
  }
  const map = lang === 'en' ? LOCATIONS_EN : LOCATIONS_ES;
  const entry = map[loc.id];
  if (!entry) {
    return { ...loc, categoryLabel };
  }
  return {
    ...loc,
    name: entry.name,
    shortName: entry.shortName,
    tagline: entry.tagline,
    roles: entry.roles,
    categoryLabel,
  };
}

export function getLocalizedLocationName(locationId: string | null | undefined, lang: Language): string {
  if (!locationId) return '';
  const loc = LOCATION_BY_ID[locationId];
  if (!loc) return locationId;
  return getLocalizedLocation(loc, lang).name;
}

export function getLocalizedAssignment(
  assignment: RoleAssignment,
  lang: Language
): { role: string; description: string } {
  const t = TRANSLATIONS[lang];
  if (assignment.isSpy) {
    return { role: t.infiltrator, description: t.infiltratorDesc };
  }
  if (!assignment.locationId || lang === 'pt') {
    return { role: assignment.role, description: assignment.roleDescription };
  }
  const baseLoc = LOCATION_BY_ID[assignment.locationId];
  if (!baseLoc) {
    return { role: assignment.role, description: assignment.roleDescription };
  }
  const loc = getLocalizedLocation(baseLoc, lang);
  let idx = assignment.roleIndex;
  if (idx === undefined) {
    idx = baseLoc.roles.findIndex((r) => r.name === assignment.role);
  }
  if (idx !== undefined && idx >= 0 && loc.roles[idx]) {
    return {
      role: loc.roles[idx].name,
      description: loc.roles[idx].description,
    };
  }
  return { role: assignment.role, description: assignment.roleDescription };
}

export function formatLocalizedVoteSummary(outcome: VoteOutcome, lang: Language): string {
  const o = TRANSLATIONS[lang].outcomes;
  let base: string;
  if (outcome.type === 'no_votes') {
    base = o.noVotes;
  } else if (outcome.type === 'nobody_won') {
    if (outcome.topPlayerVotes === 0) {
      base = o.allVotedNobody(outcome.nobodyVotes);
    } else if (outcome.nobodyVotes > outcome.topPlayerVotes) {
      base = o.majorityNobody(
        outcome.nobodyVotes,
        outcome.topPlayerVotes,
        outcome.topCandidateName ?? ''
      );
    } else {
      base = o.tieWithNobody(
        outcome.nobodyVotes,
        outcome.topCandidateName ?? '',
        outcome.topPlayerVotes
      );
    }
  } else if (outcome.type === 'tie') {
    const [n1, n2] = outcome.tiedNames ?? ['', ''];
    base = n1 && n2 ? o.tieBetweenPlayers(n1, n2, outcome.topPlayerVotes) : outcome.summary;
  } else if (outcome.type === 'eliminated_spy') {
    base = o.eliminatedSpy(outcome.eliminatedPlayerName ?? '', outcome.topPlayerVotes);
  } else {
    base = o.eliminatedCivilian(outcome.eliminatedPlayerName ?? '', outcome.topPlayerVotes);
  }

  if (outcome.autoNobodyCount && outcome.autoNobodyCount > 0) {
    return `${base}${o.timeoutAutoNobody(outcome.autoNobodyCount)}`;
  }
  return base;
}

export function formatLocalizedRoundReason(
  result: RoundResult,
  secretLocationId: string | null,
  lang: Language
): string {
  const o = TRANSLATIONS[lang].outcomes;
  if (result.guessedLocationId) {
    const guessedName = getLocalizedLocationName(result.guessedLocationId, lang);
    const secretName = getLocalizedLocationName(secretLocationId, lang);
    const isCorrect =
      result.isCorrectGuess !== undefined
        ? result.isCorrectGuess
        : result.winner === 'spy';
    return isCorrect
      ? o.spyGuessedRight(guessedName)
      : o.spyGuessedWrong(guessedName, secretName);
  }
  if (result.outcome) {
    return formatLocalizedVoteSummary(result.outcome, lang);
  }
  return result.reason;
}
