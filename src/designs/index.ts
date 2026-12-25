import { lazy, type ComponentType, type LazyExoticComponent } from 'react'
import type { Lang, Text } from '../details'

export interface Design {
  id: number
  name: Text
  about: Text
  /** Loaded only when opened, so guests never download the other designs */
  Page: LazyExoticComponent<ComponentType<{ lang: Lang }>>
  /** Plays like a video. Shown first on the main page. */
  moving?: boolean
}

export const designs: Design[] = [
  {
    id: 1,
    name: { en: 'Palace doors', hi: 'शाही दरवाज़ा' },
    about: { en: 'Red and maroon, like a royal wedding', hi: 'लाल और मरून, शाही शादी जैसा' },
    Page: lazy(() => import('./Palace')),
  },
  {
    id: 2,
    name: { en: 'Sealed letter', hi: 'मुहरबंद चिट्ठी' },
    about: { en: 'Break the seal, the story begins', hi: 'मुहर खोलिए, कहानी शुरू' },
    Page: lazy(() => import('./Envelope')),
  },
  {
    id: 3,
    name: { en: 'Truck art', hi: 'ट्रक आर्ट' },
    about: { en: 'Horn OK Please, full desi fun', hi: 'हॉर्न ओके प्लीज़, पूरा देसी मज़ा' },
    Page: lazy(() => import('./Truck')),
  },
  {
    id: 4,
    name: { en: 'Film poster', hi: 'फ़िल्मी पोस्टर' },
    about: { en: 'An old Hindi film, starring us', hi: 'पुरानी हिंदी फ़िल्म, हीरो-हीरोइन हम' },
    Page: lazy(() => import('./Film')),
  },
  {
    id: 5,
    name: { en: 'Basant kites', hi: 'बसंत की पतंग' },
    about: { en: 'Blue sky and mustard fields', hi: 'नीला आसमान और सरसों के खेत' },
    Page: lazy(() => import('./Kites')),
  },
  {
    id: 6,
    name: { en: 'Madhubani wall', hi: 'मधुबनी दीवार' },
    about: { en: 'A folk painting you colour yourself', hi: 'लोक चित्र, रंग आप भरिए' },
    Page: lazy(() => import('./Madhubani')),
  },
  {
    id: 7,
    name: { en: 'King and queen', hi: 'राजा और रानी' },
    about: { en: 'A game of cards on a green table', hi: 'हरी मेज़ पर ताश की बाज़ी' },
    Page: lazy(() => import('./Cards')),
  },
  {
    id: 8,
    name: { en: 'Family chat', hi: 'फ़ैमिली ग्रुप' },
    about: { en: 'The family group tells everything', hi: 'सारी ख़बर फ़ैमिली ग्रुप से' },
    Page: lazy(() => import('./Chat')),
  },
  {
    id: 9,
    name: { en: 'Pink haveli', hi: 'गुलाबी हवेली' },
    about: { en: 'Open the windows one by one', hi: 'एक-एक झरोखा खोलिए' },
    Page: lazy(() => import('./Haveli')),
  },
  {
    id: 10,
    name: { en: 'Wedding express', hi: 'शादी एक्सप्रेस' },
    about: { en: 'A train journey for two', hi: 'दो मुसाफ़िर, एक सफ़र' },
    Page: lazy(() => import('./Train')),
  },
  {
    id: 11,
    name: { en: 'Title film', hi: 'टाइटल फ़िल्म' },
    about: { en: 'A 30 second film with dhol', hi: 'ढोल के साथ 30 सेकंड की फ़िल्म' },
    Page: lazy(() => import('./Reel')),
    moving: true,
  },
  {
    id: 12,
    name: { en: 'Petal swarm', hi: 'पंखुड़ियों का जादू' },
    about: { en: '9,000 petals draw your story', hi: '9,000 पंखुड़ियाँ कहानी बनाती हैं' },
    Page: lazy(() => import('./Swarm')),
    moving: true,
  },
  {
    id: 13,
    name: { en: 'Baraat journey', hi: 'बारात का सफ़र' },
    about: { en: 'The groom rides from morning to night', hi: 'सुबह से रात तक दूल्हे की सवारी' },
    Page: lazy(() => import('./Journey')),
    moving: true,
  },
  {
    id: 14,
    name: { en: 'Developer version', hi: 'डेवलपर वाली शादी' },
    about: { en: 'The wedding is written in code', hi: 'कोड में लिखी शादी' },
    Page: lazy(() => import('./Developer')),
    moving: true,
  },
]
