import type {ShowroomInfo} from './types';

/** Static showroom facts — the presentation layer lives in `messages/*.json`. */
export const showroom: ShowroomInfo = {
  phone: '+213 (0)21 55 40 80',
  phoneHref: 'tel:+21321554080',
  email: 'salon@obsidian-motors.com',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Route+de+Bir+Mourad+Rais+Alger',
  coordinates: {lat: 36.7433, lng: 3.0369},
  social: [
    {label: 'Instagram', url: 'https://www.instagram.com/'},
    {label: 'YouTube', url: 'https://www.youtube.com/'},
    {label: 'LinkedIn', url: 'https://www.linkedin.com/'}
  ],
  timeline: [
    {
      year: '2004',
      title: {
        ar: 'البداية في مرآب صغير',
        fr: 'Les débuts dans un petit garage',
        en: 'A small garage opens'
      },
      description: {
        ar: 'ثلاث سيارات وواحدة من الهوس، على تلال الجزائر العاصمة.',
        fr: 'Trois voitures et une obsession, sur les collines d’Alger.',
        en: 'Three cars and a single obsession, in the hills of Algiers.'
      }
    },
    {
      year: '2009',
      title: {
        ar: 'مكتب البحث في باريس',
        fr: 'Bureau de sourcing à Paris',
        en: 'Paris sourcing desk'
      },
      description: {
        ar: 'شبكة أوروبية تبدأ بإيجاد الإصدارات النادرة لعملائنا.',
        fr: 'Un réseau européen qui commence à dénicher les éditions rares pour nos clients.',
        en: 'A European network begins hunting rare specifications for our clients.'
      }
    },
    {
      year: '2014',
      title: {
        ar: 'الصالة الجديدة',
        fr: 'Le nouveau salon',
        en: 'The new salon'
      },
      description: {
        ar: 'أربعة آلاف متر مربع تضم العرض والورشة والصالة الخاصة.',
        fr: 'Quatre mille mètres carrés réunissant showroom, atelier et salon privé.',
        en: 'Four thousand square metres of showroom, workshop and private lounge.'
      }
    },
    {
      year: '2019',
      title: {
        ar: 'السيارة الألف',
        fr: 'La millième voiture',
        en: 'The1000th motorcar'
      },
      description: {
        ar: 'الألفية تُسلَّم أمام فريق كامل من العملاء الوفيّين.',
        fr: 'La millième est remise devant une clientèle fidèle réunie.',
        en: 'The thousandth car delivered to a room full of returning collectors.'
      }
    },
    {
      year: '2024',
      title: {
        ar: 'قسم الكهرباء والهجين',
        fr: 'Département électrique & hybride',
        en: 'Electric & hybrid department'
      },
      description: {
        ar: 'عشرون عامًا، وبداية فصل جديد في طاقة القيادة.',
        fr: 'Vingt ans, et le début d’un nouveau chapitre dans la propulsion.',
        en: 'Twenty years in — and the opening of a new chapter in propulsion.'
      }
    }
  ]
};
