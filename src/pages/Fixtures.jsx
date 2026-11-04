import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import TeamContainer from "../components/TeamContainer";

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
  {
    date: "2025-05-04",
    time: "15:00",
    opponent: "Genoa",
    oppLogo:
      "https://images.fotmob.com/image_resources/logo/teamlogo/10233.png",
    home_away: "away",
    competition: "Serie A",
    compLogo:
      "https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/ef069fcc-55ef-4fb0-abcf-f064c9f22b22/Logo_Serie-A_2024.png",
  },
  {
    date: "2025-05-11",
    time: "20:45",
    opponent: "Bologna",
    oppLogo: "https://images.fotmob.com/image_resources/logo/teamlogo/9857.png",
    home_away: "home",
    competition: "Serie A",
    compLogo:
      "https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/ef069fcc-55ef-4fb0-abcf-f064c9f22b22/Logo_Serie-A_2024.png",
  },
  {
    date: "2025-05-18",
    time: "20:45",
    opponent: "Roma",
    oppLogo: "https://images.fotmob.com/image_resources/logo/teamlogo/8686.png",
    home_away: "away",
    competition: "Serie A",
    compLogo:
      "https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/ef069fcc-55ef-4fb0-abcf-f064c9f22b22/Logo_Serie-A_2024.png",
  },
  {
    date: "2025-04-18",
    time: "13:00",
    opponent: "Roma",
    oppLogo:
      "https://images.fotmob.com/image_resources/logo/teamlogo/6353_small.png",
    home_away: "away",
    competition: "Serie A",
    compLogo:
      "https://images.fotmob.com/image_resources/logo/teamlogo/6353_small.png",
  },
  {
    date: "2025-04-18",
    time: "13:00",
    opponent: "Roma",
    oppLogo:
      "https://images.fotmob.com/image_resources/logo/teamlogo/316402_small.png",
    home_away: "away",
    competition: "Serie A",
    compLogo:
      "https://images.fotmob.com/image_resources/logo/teamlogo/6353_small.png",
  },
  {
    date: "2025-04-18",
    time: "13:00",
    opponent: "Roma",
    oppLogo:
      "https://images.fotmob.com/image_resources/logo/teamlogo/1387869.png",
    home_away: "away",
    competition: "Serie A",
    compLogo:
      "https://images.fotmob.com/image_resources/logo/teamlogo/6353_small.png",
  },
];

function Fixtures() {
  return (
    <>
      <NavBar />

      <div className="next-matches">
        <div className="container">
          <h2>Next Games</h2>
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
      <Footer />
    </>
  );
}

export default Fixtures;
