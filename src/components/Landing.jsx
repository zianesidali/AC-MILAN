import {
  CCarousel,
  CCarouselCaption,
  CCarouselItem,
  CImage,
} from "@coreui/react";
import TeamContainer from "./TeamContainer";

const nextGames = [
  {
    date: "2025-04-20",
    time: "20:45",
    opponent: "Atlanta",
    oppLogo: "https://images.fotmob.com/image_resources/logo/teamlogo/8524.png",
    home_away: "away",
    competition: "Serie A",
    compLogo:
      "https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/ef069fcc-55ef-4fb0-abcf-f064c9f22b22/Logo_Serie-A_2024.png",
  },
  {
    date: "2025-04-27",
    time: "17:00",
    opponent: "Venezia",
    oppLogo: "https://images.fotmob.com/image_resources/logo/teamlogo/7881.png",
    home_away: "away",
    competition: "Serie A",
    compLogo:
      "https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/ef069fcc-55ef-4fb0-abcf-f064c9f22b22/Logo_Serie-A_2024.png",
  },
];

function Landing() {
  return (
    <section className="landing">
      <div className="container">
        <CarouselWithCaptionsExample />
        <div className="next-matches">
          <h2>Next Matches</h2>
          <div className="games">
            {nextGames.map((game) => (
              <TeamContainer
                key={game.date}
                date={game.date}
                time={game.time}
                oppLogo={game.oppLogo}
                home_away={game.home_away}
                compLogo={game.compLogo}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export const CarouselWithCaptionsExample = () => {
  return (
    <CCarousel controls indicators>
      <CCarouselItem>
        <CImage
          className="d-block w-100"
          src="https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/37016421-b52b-4953-890d-e738c77212a6/2025.04.15-Gallery-Allenamento-WebHP.png?w=1280&auto=format"
          alt="slide 1"
        />
        <CCarouselCaption className="d-md-block">
          <h5>Training Session, 15 April 2025</h5>
          <p>Returning to work at Milanello ahead of Atalanta</p>
        </CCarouselCaption>
      </CCarouselItem>
      <CCarouselItem>
        <CImage
          className="d-block w-100"
          src="https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/206db988-179a-4b8a-afa3-1d7a742fbba5/2025.04.11-HL-Udinese-Milan-WebHP.png?w=768&auto=format"
          alt="slide 2"
        />
        <CCarouselCaption className="d-md-block">
          <h5>Udinese v AC Milan, Serie A 2024/25: the highlights</h5>
          <p>
            Leão, Pavlović, Hernández and Reijnders: a dominant 4-0 victory for
            the Rossoneri
          </p>
        </CCarouselCaption>
      </CCarouselItem>
      <CCarouselItem>
        <CImage
          className="d-block w-100"
          src="https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/6b3619b4-0ed8-45a2-8425-594f59c81515/2025.04.14-Ticketing-Bologna-WebHP.png?w=1280&auto=format"
          alt="slide 3"
        />
        <CCarouselCaption className="d-md-block">
          <h5>AC MILAN v BOLOGNA: TICKET SALES UNDERWAY</h5>
          <p>
            From Tuesday 15 April, tickets will be available to buy for the game
            against the Rossoblù
          </p>
        </CCarouselCaption>
      </CCarouselItem>
    </CCarousel>
  );
};

export default Landing;
