import {
  ArrowRightIcon,
  InstagramIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  TwitterIcon,
  YoutubeIcon,
} from '../Icons/Icons';
import NavItemLink from '../Navbar/NavItemLink';
import { CONTACT, FOOTER_COLUMNS, SOCIAL_LINKS } from './footerData';
import styles from './Footer.module.css';

const SOCIAL_ICONS = {
  instagram: InstagramIcon,
  twitter: TwitterIcon,
  youtube: YoutubeIcon,
  linkedin: LinkedinIcon,
};

// The navbar watches this id to hide itself while the footer is visible.
export const FOOTER_ID = 'site-footer';

export default function Footer() {
  return (
    <footer id={FOOTER_ID} className={styles.footer}>
      <div className={styles.inner}>
        {/* ---------- Newsletter: "The Drop" ---------- */}
        <section className={styles.newsletter} aria-labelledby="footer-drop-title">
          <p className={styles.eyebrow}>
            <span className={styles.dash} aria-hidden="true" />
            THE DROP
          </p>
          <h2 id="footer-drop-title" className={styles.headline}>
            One email a week.
          </h2>

          <div className={styles.newsletterRow}>
            <p className={styles.subhead}>Only when it&apos;s worth it.</p>

            {/* Right side: email field with a line under it, then the fine print. */}
            <div className={styles.signup}>
              <form className={styles.emailForm} onSubmit={(e) => e.preventDefault()}>
                <label htmlFor="footer-email" className={styles.visuallyHidden}>
                  Email address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  placeholder="you@domain.com"
                  className={styles.emailInput}
                />
                <button type="submit" className={styles.arrowButton} aria-label="Subscribe">
                  <ArrowRightIcon />
                </button>
              </form>

              <p className={styles.finePrint}>
                New launches, restocks and the occasional honest &ldquo;skip this one&rdquo;. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </section>

        {/* Large divider between the newsletter and the four columns. */}
        <hr className={styles.divider} />

        {/* ---------- Four columns: contact + 3 link lists ---------- */}
        <div className={styles.columns}>
          <div className={styles.contactColumn}>
            <address className={styles.contact}>
              <p className={styles.contactItem}>
                <MapPinIcon className={styles.contactIcon} />
                <span>{CONTACT.address}</span>
              </p>
              <a href={CONTACT.phoneHref} className={styles.contactItem}>
                <PhoneIcon className={styles.contactIcon} />
                <span>{CONTACT.phone}</span>
              </a>
              <a href={`mailto:${CONTACT.email}`} className={styles.contactItem}>
                <MailIcon className={styles.contactIcon} />
                <span>{CONTACT.email}</span>
              </a>
            </address>

            <ul className={styles.socials}>
              {SOCIAL_LINKS.map(({ label, href, icon }) => {
                const SocialIcon = SOCIAL_ICONS[icon];
                return (
                  <li key={label}>
                    <a href={href} className={styles.socialLink} aria-label={label}>
                      <SocialIcon />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <nav key={column.title} className={styles.linkColumn} aria-label={column.title}>
              <h3 className={styles.columnTitle}>{column.title}</h3>
              <ul className={styles.linkList}>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <NavItemLink link={link} className={styles.link} />
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* ---------- Giant wordmark ---------- */}
        <p className={styles.wordmark} aria-hidden="true">
          nexora
        </p>
      </div>
    </footer>
  );
}
