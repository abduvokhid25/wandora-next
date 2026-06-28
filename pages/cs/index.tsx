import { NextPage } from 'next';
import Link from 'next/link';
import { useState } from 'react';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import withLayoutBasic from '../../libs/components/layout/LayoutBasic';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookOutlinedIcon from '@mui/icons-material/FacebookOutlined';
import TwitterIcon from '@mui/icons-material/Twitter';
import YouTubeIcon from '@mui/icons-material/YouTube';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

export const getStaticProps = async ({ locale }: any) => ({
  props: { ...(await serverSideTranslations(locale, ['common'])) },
});

const CS: NextPage = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Message sent! We will get back to you soon.');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className={'contact-page'}>
      {/* Breadcrumb */}
      <div className={'contact-breadcrumb'}>
        <Link href={'/'}>Home</Link>
        <NavigateNextIcon />
        <span>Contact Us</span>
      </div>

      <div className={'contact-body'}>
        {/* Left */}
        <div className={'contact-left'}>
          <h1>Get in Touch</h1>
          <p className={'contact-left__desc'}>
            We&apos;d love to hear from you. Send us a message and we&apos;ll get back to you as soon as possible.
          </p>

          {[
            { icon: <EmailOutlinedIcon />, label: 'Email', text: 'hello@ventura.com' },
            { icon: <PhoneOutlinedIcon />, label: 'Phone', text: '+1 (415) 123-4567' },
            {
              icon: <LocationOnOutlinedIcon />,
              label: 'Office',
              text: '123 Travel Street,\nSan Francisco, CA 94107, USA',
            },
            {
              icon: <AccessTimeOutlinedIcon />,
              label: 'Working Hours',
              text: 'Mon – Fri: 9:00 AM – 6:00 PM\nSat – Sun: 10:00 AM – 4:00 PM',
            },
          ].map((item) => (
            <div key={item.label} className={'contact-info-item'}>
              <div className={'contact-info-icon'}>{item.icon}</div>
              <div className={'contact-info-text'}>
                <span>{item.label}</span>
                <p style={{ whiteSpace: 'pre-line' }}>{item.text}</p>
              </div>
            </div>
          ))}

          <div className={'contact-follow'}>
            <span>Follow Us</span>
            <div className={'contact-socials'}>
              {[
                { icon: <InstagramIcon />, href: '#' },
                { icon: <FacebookOutlinedIcon />, href: '#' },
                { icon: <TwitterIcon />, href: '#' },
                { icon: <YouTubeIcon />, href: '#' },
              ].map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right */}
        <div className={'contact-right'}>
          <form className={'contact-form-card'} onSubmit={handleSubmit}>
            <div className={'form-row'}>
              <div className={'form-field'}>
                <label>Your Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className={'form-field'}>
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className={'form-field'}>
              <label>Subject</label>
              <input
                type="text"
                name="subject"
                placeholder="How can we help you?"
                value={form.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className={'form-field'}>
              <label>Message</label>
              <textarea
                name="message"
                placeholder="Type your message..."
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className={'contact-submit-btn'}>
              Send Message <SendRoundedIcon />
            </button>
          </form>

          <div className={'contact-map'}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.086236851085!2d-122.41941548468182!3d37.77492977975939!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c6c8f4233%3A0xb10ed6d9b5050fa5!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ventura HQ"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default withLayoutBasic(CS);
