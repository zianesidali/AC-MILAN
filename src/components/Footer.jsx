import milanndlogo from "../assets/ac-milan-seeklogo.png";

const milanlinks = [
  {
    platform: "facebook",
    link: "https://www.facebook.com/ACMilan",
    iconLink:
      "https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/d57b79b5-4273-43da-8ba5-f3368c1db085/fb%404x.png?w=undefined&h=30&dpr=2&auto=format",
  },
  {
    platform: "instagram",
    link: "https://www.instagram.com/ACMilan",
    iconLink:
      "https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/498d42ba-6990-4896-a928-e3063480061d/instagram%404x.png?w=undefined&h=30&dpr=2&auto=format",
  },
  {
    platform: "tiktok",
    link: "https://www.tiktok.com/ACMilan",
    iconLink:
      "https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/caaadbf8-c751-4460-b976-94d049aee45e/tiktok%404x.png?w=undefined&h=30&dpr=2&auto=format",
  },
  {
    platform: "twitch",
    link: "https://www.twitch.tv/acmilan",
    iconLink:
      "https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/c29cb155-e68a-466b-95b3-c32289d24328/twitch%404x.png?w=undefined&h=30&dpr=2&auto=format",
  },
];

function Footer() {
  return (
    <footer>
      <div className="container">
        <div>
          <img style={{ width: 60 }} src={milanndlogo} alt="" />
          <span>#AC MILAN.</span>
        </div>
        <div>
          <h2>AC Milan sui Social Media</h2>
          <ul className="links flex">
            {milanlinks.map((link) => (
              <li key={link.platform}>
                <a href={link.link} target="_blank">
                  <img src={link.iconLink} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
