/*
 * ✏️ EDIT YOUR WEDDING DETAILS HERE
 *
 * Every name, date, place and sentence on the website comes from this file.
 * Text that has two versions looks like this:  { en: 'English', hi: 'हिन्दी' }
 * Change both, save the file, and the website updates.
 *
 * The couple's names and the dates are real. Parents, times, places and the WhatsApp
 * number are still MISSING. Fill them in before inviting guests.
 */

export type Lang = 'en' | 'hi'
export type Text = Record<Lang, string>

/** Language the website opens in: 'en' or 'hi' */
export const defaultLang: Lang = 'en'

export const couple = {
  groom: { en: 'Vishal', hi: 'विशाल' },
  bride: { en: 'Chanchal', hi: 'चंचल' },
  groomParents: {
    en: 'Son of Mrs. (mother’s name) & Mr. (father’s name)',
    hi: 'श्रीमती (माता का नाम) एवं श्री (पिता का नाम) के सुपुत्र',
  },
  brideParents: {
    en: 'Daughter of Mrs. (mother’s name) & Mr. (father’s name)',
    hi: 'श्रीमती (माता का नाम) एवं श्री (पिता का नाम) की सुपुत्री',
  },
}

/**
 * The countdown runs to this moment. Format: YYYY-MM-DDTHH:MM:SS+05:30 (India time).
 * The date is real. 8 PM is a guess until the barat time is fixed.
 */
export const weddingMoment = '2027-03-10T20:00:00+05:30'

/**
 * WhatsApp number that receives guest replies: country code + number, digits only.
 * While this is empty, WhatsApp opens and the guest picks the chat.
 */
export const whatsappNumber: string = ''

export type EventId = 'tikka' | 'haldi' | 'mehndi' | 'mandha' | 'barat'

export interface WeddingEvent {
  id: EventId
  name: Text
  about: Text
  date: Text
  time: Text
  venue: Text
  /** What Google Maps should search for. The directions button is hidden while this is empty. */
  mapSearch: string
}

/** Events are shown in this order */
export const events: WeddingEvent[] = [
  {
    id: 'tikka',
    name: { en: 'Tikka', hi: 'टीका' },
    about: { en: 'The families apply the tilak and make it official.', hi: 'तिलक के साथ रिश्ता पक्का होता है।' },
    date: { en: '9 March 2027', hi: '9 मार्च 2027' },
    time: { en: 'Time coming soon', hi: 'समय जल्द बताएँगे' },
    venue: { en: 'Place name, City', hi: 'स्थान का नाम, शहर' },
    mapSearch: '',
  },
  {
    id: 'haldi',
    name: { en: 'Haldi', hi: 'हल्दी' },
    about: { en: 'Wear yellow. Nobody goes home clean.', hi: 'पीला पहनकर आइए। कोई बचकर नहीं जाएगा!' },
    date: { en: '9 March 2027', hi: '9 मार्च 2027' },
    time: { en: 'Time coming soon', hi: 'समय जल्द बताएँगे' },
    venue: { en: 'Place name, City', hi: 'स्थान का नाम, शहर' },
    mapSearch: '',
  },
  {
    id: 'mehndi',
    name: { en: 'Mehndi', hi: 'मेहंदी' },
    about: { en: 'Henna, songs and dancing till the colour sets.', hi: 'मेहंदी, गीत और रंग चढ़ने तक नाच-गाना।' },
    date: { en: '9 March 2027', hi: '9 मार्च 2027' },
    time: { en: 'Time coming soon', hi: 'समय जल्द बताएँगे' },
    venue: { en: 'Place name, City', hi: 'स्थान का नाम, शहर' },
    mapSearch: '',
  },
  {
    id: 'mandha',
    name: { en: 'Mandha', hi: 'मंढा' },
    about: { en: 'The mandap is raised and the elders bless the home.', hi: 'मंडप सजता है और बड़े आशीर्वाद देते हैं।' },
    date: { en: '9 March 2027', hi: '9 मार्च 2027' },
    time: { en: 'Time coming soon', hi: 'समय जल्द बताएँगे' },
    venue: { en: 'Place name, City', hi: 'स्थान का नाम, शहर' },
    mapSearch: '',
  },
  {
    id: 'barat',
    name: { en: 'Barat', hi: 'बारात' },
    about: { en: 'The groom rides out with dhol. Bring your best steps.', hi: 'ढोल के साथ दूल्हे की सवारी। नाचने को तैयार रहिए।' },
    date: { en: '10 March 2027', hi: '10 मार्च 2027' },
    time: { en: 'At night', hi: 'रात को' },
    venue: { en: 'Place name, City', hi: 'स्थान का नाम, शहर' },
    mapSearch: '',
  },
]

/** Other words on the website */
export const words = {
  blessing: { en: '॥ श्री गणेशाय नमः ॥', hi: '॥ श्री गणेशाय नमः ॥' },
  openInvite: { en: 'Open the invitation', hi: 'निमंत्रण खोलें' },
  gateLine: { en: 'You are invited to the wedding of', hi: 'आपको सादर आमंत्रण है' },
  and: { en: 'weds', hi: 'संग' },
  inviteLine: {
    en: 'With the blessings of our elders, we ask you to join us as two families become one.',
    hi: 'बड़ों के आशीर्वाद से, दो परिवारों के इस मिलन में आप सादर आमंत्रित हैं।',
  },
  tapCouple: { en: 'Tap the couple to shower flowers', hi: 'फूल बरसाने के लिए जोड़ी को छुएँ' },

  navHome: { en: 'Home', hi: 'मुखपृष्ठ' },
  navEvents: { en: 'Events', hi: 'कार्यक्रम' },
  navWishes: { en: 'Wishes', hi: 'शुभकामनाएँ' },
  navRsvp: { en: 'Reply', hi: 'जवाब दें' },

  eventsTitle: { en: 'The celebrations', hi: 'मांगलिक कार्यक्रम' },
  directions: { en: 'Get directions', hi: 'रास्ता देखें' },

  countdownTitle: { en: 'The barat sets out in', hi: 'बारात निकलने में बाकी' },
  countdownDone: { en: 'The celebration has begun!', hi: 'शुभ घड़ी आ गई!' },
  days: { en: 'days', hi: 'दिन' },
  hours: { en: 'hours', hi: 'घंटे' },
  minutes: { en: 'minutes', hi: 'मिनट' },
  seconds: { en: 'seconds', hi: 'सेकंड' },

  wishesTitle: { en: 'Wall of blessings', hi: 'आशीर्वाद की दीवार' },
  wishesIntro: { en: 'Pin a note for the couple.', hi: 'जोड़ी के लिए एक संदेश चिपकाइए।' },
  yourName: { en: 'Your name', hi: 'आपका नाम' },
  yourWish: { en: 'Your wish', hi: 'आपका संदेश' },
  pinNote: { en: 'Pin my note', hi: 'संदेश चिपकाएँ' },
  pinned: { en: 'Your note is pinned.', hi: 'आपका संदेश चिपका दिया गया।' },
  noWishes: { en: 'No notes yet. Be the first to bless the couple.', hi: 'अभी कोई संदेश नहीं। पहला आशीर्वाद आप दीजिए।' },
  localNote: {
    en: 'Preview mode: notes are saved only on this phone for now.',
    hi: 'अभी संदेश केवल इसी फ़ोन में सहेजे जाते हैं।',
  },
  removeNote: { en: 'Remove', hi: 'हटाएँ' },

  rsvpTitle: { en: 'Will you come?', hi: 'क्या आप आएँगे?' },
  yes: { en: 'Yes, with joy', hi: 'हाँ, ज़रूर' },
  no: { en: 'Sorry, I can’t', hi: 'माफ़ कीजिए, नहीं' },
  guests: { en: 'How many people?', hi: 'कितने लोग?' },
  whichEvents: { en: 'Which events?', hi: 'किन कार्यक्रमों में?' },
  sendWhatsapp: { en: 'Send reply on WhatsApp', hi: 'WhatsApp पर जवाब भेजें' },
  needName: { en: 'Please write your name first.', hi: 'कृपया पहले अपना नाम लिखें।' },
  needEvent: { en: 'Please choose at least one event.', hi: 'कृपया कम से कम एक कार्यक्रम चुनें।' },
  msgComing: { en: 'we will be there!', hi: 'हम ज़रूर आएँगे!' },
  msgNotComing: { en: 'we cannot come, but we send our blessings.', hi: 'हम नहीं आ पाएँगे, पर हमारा आशीर्वाद आपके साथ है।' },

  closing: { en: 'We will be waiting for you.', hi: 'आपकी प्रतीक्षा में।' },
} satisfies Record<string, Text>

/* ------------------------------------------------------------------ */
/* DESIGN CHOICES: the main page and the special words of each design. */
/* After the family picks one design, the others can be deleted.       */
/* ------------------------------------------------------------------ */

export const gallery = {
  title: { en: 'Pick our wedding invitation', hi: 'हमारा निमंत्रण पत्र चुनिए' },
  intro: {
    en: 'Open each design and look at it till the end. Then send us the number you like most.',
    hi: 'हर डिज़ाइन खोलकर अंत तक देखिए। फिर जो सबसे अच्छा लगे, उसका नंबर हमें भेजिए।',
  },
  sample: {
    en: 'Times and places will be added later. Please choose by the look.',
    hi: 'समय और स्थान बाद में जोड़े जाएँगे। कृपया डिज़ाइन देखकर चुनें।',
  },
  moving: { en: 'New: these play like a video', hi: 'नए: ये वीडियो की तरह चलते हैं' },
  still: { en: 'More designs to tap and scroll', hi: 'और डिज़ाइन, छूकर देखिए' },
  all: { en: 'All designs', hi: 'सभी डिज़ाइन' },
  ask: { en: 'Do you like this design?', hi: 'क्या यह डिज़ाइन पसंद आया?' },
  like: { en: 'Send my choice on WhatsApp', hi: 'मेरी पसंद WhatsApp पर भेजें' },
  previous: { en: 'Previous', hi: 'पिछला' },
  next: { en: 'Next', hi: 'अगला' },
  design: { en: 'Design', hi: 'डिज़ाइन' },
  message: { en: 'My favourite wedding invitation is design', hi: 'मुझे शादी का यह निमंत्रण सबसे अच्छा लगा: डिज़ाइन' },
} satisfies Record<string, Text>

export const envelopeWords = {
  top: { en: 'A letter for you', hi: 'आपके नाम एक चिट्ठी' },
  tap: { en: 'Tap the seal to open', hi: 'खोलने के लिए मुहर छुएँ' },
  wait: { en: 'Until we meet', hi: 'मिलने में बाकी' },
  end: { en: 'And then, together for seven lives', hi: 'और फिर, सात जन्मों का साथ' },
} satisfies Record<string, Text>

export const truckWords = {
  top: { en: 'Shubh Vivah', hi: 'शुभ विवाह' },
  horn: { en: 'Horn OK Please', hi: 'हॉर्न प्लीज़ ओके' },
  hornHint: { en: 'Press it. It really honks.', hi: 'दबाकर देखिए, सच में बजता है।' },
  slogan: { en: 'Evil eye, take the bypass', hi: 'बुरी नज़र वाले, तेरा भी हो भला' },
  events: { en: 'Stops on the way', hi: 'रास्ते के पड़ाव' },
  countdown: { en: 'Distance left', hi: 'मंज़िल अभी दूर' },
  wishes: { en: 'Paint a line on our truck', hi: 'हमारे ट्रक पर दो शब्द लिखिए' },
  reply: { en: 'Are you getting on?', hi: 'सवार हो रहे हैं?' },
} satisfies Record<string, Text>

export const filmWords = {
  banner: { en: 'Two families present', hi: 'दो परिवारों की पेशकश' },
  weds: { en: 'weds', hi: 'संग' },
  tagline: { en: 'Love, dhol, drama and unlimited paneer', hi: 'प्यार, ढोल, ड्रामा और भरपूर पनीर' },
  events: { en: 'Show timings', hi: 'शो का समय' },
  show: { en: 'Show', hi: 'शो' },
  admit: { en: 'Admit whole family', hi: 'पूरे परिवार का प्रवेश' },
  countdown: { en: 'Releasing in', hi: 'रिलीज़ होने में' },
  wishes: { en: 'Write your review', hi: 'अपना रिव्यू लिखिए' },
  reply: { en: 'Book your seats', hi: 'अपनी सीट बुक कीजिए' },
  end: { en: 'The end? No, only the interval.', hi: 'पिक्चर अभी बाकी है।' },
} satisfies Record<string, Text>

export const kiteWords = {
  line: { en: 'Two kites, one string', hi: 'दो पतंगें, एक डोर' },
  events: { en: 'Follow the string', hi: 'डोर के संग चलिए' },
  countdown: { en: 'We take off in', hi: 'उड़ान भरने में बाकी' },
  wishes: { en: 'Send a wish into the sky', hi: 'आसमान में एक दुआ भेजिए' },
  reply: { en: 'Will you fly with us?', hi: 'हमारे संग उड़ेंगे?' },
} satisfies Record<string, Text>

export const madhubaniWords = {
  colour: { en: 'Tap the painting to fill the colours', hi: 'रंग भरने के लिए चित्र को छुएँ' },
  again: { en: 'Tap again to see the ink drawing', hi: 'केवल रेखाएँ देखने के लिए फिर छुएँ' },
  events: { en: 'Five painted walls', hi: 'पाँच रंगी दीवारें' },
  countdown: { en: 'The paint dries in', hi: 'रंग सूखने में बाकी' },
  wishes: { en: 'Write on our wall', hi: 'हमारी दीवार पर लिखिए' },
} satisfies Record<string, Text>

export const cardWords = {
  tap: { en: 'Tap the cards to turn them', hi: 'पत्ते पलटने के लिए छुएँ' },
  title: { en: 'The king has found his queen', hi: 'राजा को मिल गई रानी' },
  events: { en: 'Our winning hand', hi: 'हमारी जीत की बाज़ी' },
  swipe: { en: 'Throw the top card to see the next one', hi: 'अगला पत्ता देखने के लिए ऊपर वाला पत्ता फेंकिए' },
  nextCard: { en: 'Next card', hi: 'अगला पत्ता' },
  lastCard: { en: 'Go back', hi: 'पिछला पत्ता' },
  countdown: { en: 'Cards open in', hi: 'पत्ते खुलने में बाकी' },
  wishes: { en: 'Put your card on the table', hi: 'अपना पत्ता भी रखिए' },
  reply: { en: 'Are you in?', hi: 'आप खेल में हैं?' },
} satisfies Record<string, Text>

export const chatWords = {
  group: { en: 'Vishal weds Chanchal ❤', hi: 'विशाल संग चंचल ❤' },
  members: { en: 'Mummy, Papa, Bua ji, Chacha ji and you', hi: 'मम्मी, पापा, बुआ जी, चाचा जी और आप' },
  added: { en: 'Mummy added you', hi: 'मम्मी ने आपको जोड़ा' },
  reply: { en: 'Will you come? Mummy is asking.', hi: 'आ रहे हैं ना? मम्मी पूछ रही हैं।' },
  wishes: { en: 'Leave a message for the couple', hi: 'जोड़ी के लिए संदेश छोड़िए' },
} satisfies Record<string, Text>

/** The family chat design: who speaks and what they say. `event` attaches that event's card. */
export const chat: { who: Text; side: 'left' | 'right'; colour: string; text: Text; event?: EventId }[] = [
  { who: { en: 'Mummy', hi: 'मम्मी' }, side: 'left', colour: '#B3125B', text: { en: 'Everyone listen! Vishal and Chanchal are getting married 🎉', hi: 'सब सुनो! विशाल और चंचल की शादी पक्की हो गई 🎉' } },
  { who: { en: 'Vishal', hi: 'विशाल' }, side: 'right', colour: '#0B6E4F', text: { en: 'Mummy, everyone already knows 😅', hi: 'मम्मी, सबको पहले से पता है 😅' } },
  { who: { en: 'Papa', hi: 'पापा' }, side: 'left', colour: '#1F4E9E', text: { en: 'First function. Please come on time. Indian time will not work.', hi: 'पहला कार्यक्रम। समय पर आइएगा, इस बार देर नहीं चलेगी।' }, event: 'tikka' },
  { who: { en: 'Bua ji', hi: 'बुआ जी' }, side: 'left', colour: '#A65300', text: { en: 'I am bringing 5 kilos of haldi. Nobody will escape.', hi: 'मैं पाँच किलो हल्दी ला रही हूँ। कोई नहीं बचेगा।' }, event: 'haldi' },
  { who: { en: 'Chanchal', hi: 'चंचल' }, side: 'right', colour: '#8A1C7C', text: { en: 'Girls, both hands full mehndi. No phone after that!', hi: 'लड़कियों, दोनों हाथ भरकर मेहंदी। फिर फ़ोन भूल जाओ!' }, event: 'mehndi' },
  { who: { en: 'Mummy', hi: 'मम्मी' }, side: 'left', colour: '#B3125B', text: { en: 'All elders must be here for the blessings 🙏', hi: 'आशीर्वाद के लिए सभी बड़े ज़रूर आएँ 🙏' }, event: 'mandha' },
  { who: { en: 'Chacha ji', hi: 'चाचा जी' }, side: 'left', colour: '#0F6B6B', text: { en: 'The dhol is booked. I will dance in front, do not stop me 🕺', hi: 'ढोल बुक है। सबसे आगे मैं नाचूँगा, रोकना मत 🕺' }, event: 'barat' },
]

export const haveliWords = {
  tap: { en: 'Tap the windows', hi: 'खिड़कियाँ खोलिए' },
  events: { en: 'Someone is behind every window', hi: 'हर झरोखे में एक जश्न' },
  open: { en: 'Open', hi: 'खोलें' },
  countdown: { en: 'The haveli lights up in', hi: 'हवेली सजने में बाकी' },
  wishes: { en: 'Leave a note at our door', hi: 'हमारी चौखट पर एक संदेश' },
} satisfies Record<string, Text>

export const trainWords = {
  junction: { en: 'Junction', hi: 'जंक्शन' },
  height: { en: 'Height above sea level: seventh heaven', hi: 'समुद्र तल से ऊँचाई: सातवाँ आसमान' },
  ticket: { en: 'Journey ticket', hi: 'यात्रा टिकट' },
  passengers: { en: 'Passengers', hi: 'यात्री' },
  from: { en: 'From', hi: 'कहाँ से' },
  fromValue: { en: 'Two homes', hi: 'दो घर' },
  to: { en: 'To', hi: 'कहाँ तक' },
  toValue: { en: 'One family', hi: 'एक परिवार' },
  status: { en: 'Status', hi: 'स्थिति' },
  confirmed: { en: 'Confirmed for life', hi: 'जीवन भर के लिए पक्की' },
  events: { en: 'Stations on this route', hi: 'इस मार्ग के स्टेशन' },
  countdown: { en: 'Barat Special leaves in', hi: 'बारात स्पेशल छूटने में' },
  wishes: { en: 'Platform notice board', hi: 'प्लेटफ़ॉर्म का सूचना पट्ट' },
  reply: { en: 'Reserve your seat', hi: 'अपनी सीट आरक्षित करें' },
} satisfies Record<string, Text>

/* Designs 11 to 14: moving designs, like a video */

export const motionWords = {
  play: { en: 'Play', hi: 'चलाएँ' },
  pause: { en: 'Pause', hi: 'रोकें' },
  soundOn: { en: 'Turn music on', hi: 'संगीत चालू करें' },
  soundOff: { en: 'Turn music off', hi: 'संगीत बंद करें' },
  replyNow: { en: 'Reply now', hi: 'अभी जवाब दें' },
} satisfies Record<string, Text>

export const reelWords = {
  withMusic: { en: 'Play with dhol', hi: 'ढोल के साथ चलाएँ' },
  silent: { en: 'Play without sound', hi: 'बिना आवाज़ चलाएँ' },
  hello: { en: 'Something big is coming', hi: 'कुछ बड़ा होने वाला है' },
  save: { en: 'Keep these two days free', hi: 'ये दो दिन हमारे नाम' },
  end: { en: 'Come. Dance with us.', hi: 'आइए, साथ नाचेंगे।' },
  again: { en: 'Watch again', hi: 'फिर से देखें' },
  plan: { en: 'Everything in one look', hi: 'एक नज़र में सब' },
} satisfies Record<string, Text>

export const swarmWords = {
  start: { en: 'Nine thousand petals have a message for you', hi: 'नौ हज़ार पंखुड़ियाँ कुछ कहना चाहती हैं' },
  touch: { en: 'Touch the petals', hi: 'पंखुड़ियों को छूकर देखिए' },
  together: { en: 'Two names, one story', hi: 'दो नाम, एक कहानी' },
  end: { en: 'Only you are missing', hi: 'बस आपकी कमी है' },
} satisfies Record<string, Text>

export const journeyWords = {
  start: { en: 'Walk with our baraat', hi: 'हमारी बारात के संग चलिए' },
  hint: { en: 'It moves by itself. You can also scroll.', hi: 'यह अपने आप चलती है। आप खिसका भी सकते हैं।' },
  end: { en: 'And the bride was waiting', hi: 'और दुल्हन राह देख रही थी' },
} satisfies Record<string, Text>

export const devWords = {
  intro: { en: 'This wedding is built from scratch', hi: 'यह शादी शुरू से कोड की गई है' },
  run: { en: 'Run the wedding', hi: 'शादी चलाएँ' },
  branches: { en: 'Two branches, one merge', hi: 'दो शाखाएँ, एक संगम' },
  merged: { en: 'Merged forever', hi: 'सदा के लिए एक' },
  comment: { en: '// Written with a lot of love', hi: '// बहुत प्यार से लिखा' },
  log1: { en: 'two families connected', hi: 'दो परिवार जुड़ गए' },
  log2: { en: '5 functions ready', hi: '5 रस्में तैयार' },
  log3: { en: 'uncle.dance() never stops', hi: 'uncle.dance() रुकता ही नहीं' },
  log4: { en: 'guest found: you', hi: 'मेहमान मिल गए: आप' },
  again: { en: 'Run again', hi: 'फिर से चलाएँ' },
  countdown: { en: 'Going live in', hi: 'लाइव होने में बाकी' },
  wishes: { en: 'Leave a comment', hi: 'एक टिप्पणी छोड़िए' },
  reply: { en: 'Will you join?', hi: 'क्या आप जुड़ेंगे?' },
} satisfies Record<string, Text>
