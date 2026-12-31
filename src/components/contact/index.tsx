import styles from "./styles.module.css";

const links = [
  {
    label: "E-mail",
    value: "contato@erisvan.com",
    href: "mailto:contato@erisvan.com?subject=Vamo%20bater%20um%20papo%3F",
  },
  {
    label: "YouTube",
    value: "@erisvamos",
    href: "https://www.youtube.com/@erisvamos",
  },
  {
    label: "GitHub",
    value: "erisjunior",
    href: "https://github.com/erisjunior",
  },
  {
    label: "LinkedIn",
    value: "antonioerisvan",
    href: "https://www.linkedin.com/in/antonioerisvan/",
  },
];

export function Contact() {
  return (
    <footer className={styles.footer} id="contato">
      <div className="container">
        <h2>Vamo bater um papo?</h2>
        <ul>
          {links.map(({ label, value, href }) => (
            <li key={label}>
              <a href={href}>
                <b>{label}</b>
                <span>{value}</span>
              </a>
            </li>
          ))}
        </ul>
        <p>Antônio Erisvan Alves Junior</p>
      </div>
    </footer>
  );
}
