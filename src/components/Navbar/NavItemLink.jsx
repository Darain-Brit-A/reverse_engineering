import { NavLink } from 'react-router-dom';

// Renders a router link for real pages (`to`) and a plain anchor for placeholders (`href`).
// NavLink adds aria-current="page" on the active page, which the CSS uses for styling.
export default function NavItemLink({ link, className, onClick }) {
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
