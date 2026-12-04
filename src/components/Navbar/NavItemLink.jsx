import { Link, NavLink } from 'react-router-dom';

// Renders a router link for real pages (`to`) and a plain anchor for placeholders (`href`).
// NavLink adds aria-current="page" on the active page, which the CSS uses for styling.
export default function NavItemLink({ link, className, onClick }) {
  // A link with a filter (?category=...) is not "the current page", so it is a plain link.
  if (link.to?.includes('?')) {
    return (
      <Link to={link.to} className={className} onClick={onClick}>
        {link.label}
      </Link>
    );
  }

  if (link.to) {
    return (
      <NavLink to={link.to} className={className} onClick={onClick}>
        {link.label}
      </NavLink>
    );
  }

  return (
    <a href={link.href} className={className} onClick={onClick}>
      {link.label}
    </a>
  );
}
