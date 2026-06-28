import { NextPage } from 'next';
import Link from 'next/link';
import { useState } from 'react';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import withLayoutBasic from '../../libs/components/layout/LayoutBasic';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

export const getStaticProps = async ({ locale }: any) => ({
  props: { ...(await serverSideTranslations(locale, ['common'])) },
});

const SECTIONS = [
  {
    id: 'intro',
    title: 'Introduction',
    content: [
      'At Ventura, we value your privacy and are committed to protecting your personal data. This Privacy Policy explains how we collect, use, and safeguard your information.',
    ],
  },
  {
    id: 'collect',
    title: 'Information We Collect',
    content: [
      'We may collect the following types of information:',
    ],
    list: [
      'Personal Information (name, email, phone number, etc.)',
      'Booking and payment information',
      'Usage data and device information',
      'Cookies and similar technologies',
    ],
  },
  {
    id: 'use',
    title: 'How We Use Information',
    content: ['We use the information we collect to:'],
    list: [
      'Provide and manage our services',
      'Process bookings and payments',
      'Improve your experience',
      'Communicate important updates and offers',
    ],
  },
  {
    id: 'cookies',
    title: 'Cookies & Tracking',
    content: [
      'We use cookies and similar tracking technologies to enhance your experience on our platform. You can control cookie preferences through your browser settings.',
    ],
  },
  {
    id: 'sharing',
    title: 'Data Sharing',
    content: [
      'We do not sell your personal information. We may share data with trusted service providers who assist us in operating the platform, subject to confidentiality agreements.',
    ],
  },
  {
    id: 'security',
    title: 'Data Security',
    content: [
      'We implement industry-standard security measures to protect your information. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.',
    ],
  },
  {
    id: 'rights',
    title: 'Your Rights',
    content: ['Depending on your location, you may have the right to:'],
    list: [
      'Access and receive a copy of your data',
      'Correct inaccurate information',
      'Request deletion of your data',
      'Opt out of marketing communications',
    ],
  },
  {
    id: 'children',
    title: 'Children\'s Privacy',
    content: [
      'Our services are not directed to individuals under the age of 13. We do not knowingly collect personal information from children.',
    ],
  },
  {
    id: 'changes',
    title: 'Changes to Policy',
    content: [
      'We may update this Privacy Policy from time to time. We will notify you of any significant changes by posting a notice on our website or sending an email.',
    ],
  },
  {
    id: 'contact',
    title: 'Contact Us',
    content: [
      'If you have questions or concerns about this Privacy Policy, contact us at privacy@ventura.com.',
    ],
  },
];

const Privacy: NextPage = () => {
  const [active, setActive] = useState('intro');

  const scrollTo = (id: string) => {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className={'legal-page'}>
      <div className={'legal-breadcrumb'}>
        <Link href={'/'}>Home</Link>
        <NavigateNextIcon />
        <span>Privacy Policy</span>
      </div>

      <div className={'legal-body'}>
        <nav className={'legal-sidebar'}>
          <span className={'legal-sidebar__title'}>Contents</span>
          {SECTIONS.map((s, i) => (
            <a
              key={s.id}
              className={`legal-nav-link${active === s.id ? ' active' : ''}`}
              onClick={() => scrollTo(s.id)}
            >
              {i + 1}. {s.title}
            </a>
          ))}
        </nav>

        <div className={'legal-content'}>
          <h1 className={'legal-title'}>Privacy Policy</h1>
          <span className={'legal-date'}>Last updated: June 2026</span>

          {SECTIONS.map((s, i) => (
            <div key={s.id} id={s.id} className={'legal-section'}>
              <h2>{i + 1}. {s.title}</h2>
              {s.content.map((p, j) => <p key={j}>{p}</p>)}
              {s.list && (
                <ul>
                  {s.list.map((item, j) => <li key={j}>{item}</li>)}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default withLayoutBasic(Privacy);
