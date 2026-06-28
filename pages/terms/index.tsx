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
      'Welcome to Ventura. By accessing or using our website and services, you agree to comply with and be bound by the following Terms of Service.',
      'These terms govern your use of our platform, including any content, functionality and services offered.',
    ],
  },
  {
    id: 'services',
    title: 'Use of Our Services',
    content: [
      'You agree to use Ventura only for lawful purposes and in accordance with these Terms. You must not misuse our services or interfere with the proper functioning of the platform.',
    ],
  },
  {
    id: 'accounts',
    title: 'User Accounts',
    content: [
      'To access certain features, you may need to create an account. You are responsible for maintaining the confidentiality of your account and password and for all activities that occur under your account.',
    ],
  },
  {
    id: 'bookings',
    title: 'Bookings & Payments',
    content: [
      'All bookings are subject to availability and confirmation. Payment must be completed at the time of booking. We accept various payment methods as displayed on our platform.',
    ],
  },
  {
    id: 'cancellations',
    title: 'Cancellations & Refunds',
    content: [
      'Cancellation policies vary by tour and operator. Please review the specific cancellation policy before completing your booking. Refunds, if applicable, will be processed according to the policy stated at the time of purchase.',
    ],
  },
  {
    id: 'conduct',
    title: 'User Conduct',
    content: [
      'You agree not to post or transmit any content that is unlawful, harmful, defamatory, or otherwise objectionable. Ventura reserves the right to remove content and suspend accounts that violate these standards.',
    ],
  },
  {
    id: 'ip',
    title: 'Intellectual Property',
    content: [
      'All content on this platform, including text, graphics, logos, and software, is the property of Ventura or its content suppliers and is protected by intellectual property laws.',
    ],
  },
  {
    id: 'liability',
    title: 'Limitation of Liability',
    content: [
      'Ventura shall not be liable for any indirect, incidental, special, or consequential damages resulting from your use of our services. Our total liability is limited to the amount paid for the relevant service.',
    ],
  },
  {
    id: 'changes',
    title: 'Changes to Terms',
    content: [
      'We reserve the right to modify these Terms at any time. We will notify users of significant changes by posting a notice on our website. Continued use of the platform after changes constitutes acceptance of the new Terms.',
    ],
  },
  {
    id: 'law',
    title: 'Governing Law',
    content: [
      'These Terms shall be governed by and construed in accordance with the laws of the State of California, without regard to its conflict of law provisions.',
    ],
  },
  {
    id: 'contact',
    title: 'Contact Us',
    content: [
      'If you have questions about these Terms, please contact us at legal@ventura.com or visit our Contact page.',
    ],
  },
];

const Terms: NextPage = () => {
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
        <span>Terms of Service</span>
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
          <h1 className={'legal-title'}>Terms of Service</h1>
          <span className={'legal-date'}>Last updated: June 2026</span>

          {SECTIONS.map((s, i) => (
            <div key={s.id} id={s.id} className={'legal-section'}>
              <h2>{i + 1}. {s.title}</h2>
              {s.content.map((p, j) => <p key={j}>{p}</p>)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default withLayoutBasic(Terms);
