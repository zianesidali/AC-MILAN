import Player from "../components/Player";
import "../App.css";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
let playersInfo = [
  {
    position: "goalkeeper",
    number: 16,
    firstName: "Mike",
    LasttName: "Maignan",
    playerImg:
      "https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/666e97bb-0227-4077-a96c-c553931cb22b/Maignan-Large.png?w=220&h=undefined&dpr=1&auto=format",
  },
  {
    position: "goalkeeper",
    number: 57,
    firstName: "Marco",
    LasttName: "Sportiello",
    playerImg:
      "https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/6a162655-964d-4448-8e95-a2496c7bd0c1/Sportiello-Large.png?w=220&h=undefined&dpr=1&auto=format",
  },
  {
    position: "goalkeeper",
    number: 96,
    firstName: "Lorenzo",
    LasttName: "Torriani",
    playerImg:
      "https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/59e35d0d-1960-47f0-9206-b408e8b19734/Torriani-Large.png?w=220&h=undefined&dpr=1&auto=format",
  },
  {
    position: "defender",
    number: 24,
    firstName: "Allesandro",
    LasttName: "Florenzi",
    playerImg:
      "https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/b579a585-4a38-41be-8c0f-342afe5d2d29/Florenzi-Large.png?w=220&h=undefined&dpr=1&auto=format",
  },
  {
    position: "defender",
    number: 46,
    firstName: "Mattio",
    LasttName: "Gabbia",
    playerImg:
      "https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/8c9217d5-1a36-4551-ac9b-29f15e081041/Gabbia-Large.png?w=220&h=undefined&dpr=1&auto=format",
  },
  {
    position: "defender",
    number: 19,
    firstName: "Theo",
    LasttName: "Hernandez",
    playerImg:
      "https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/12daf100-2931-4851-a437-a1707ec03a0c/TheoHernandez-Large.png?w=220&h=undefined&dpr=1&auto=format",
  },
  {
    position: "defender",
    number: 20,
    firstName: "Alejandro",
    LasttName: "Jimenez",
    playerImg:
      "https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/ca9273b8-1b60-40ef-8c65-606e4967576f/Jimenez-Large.png?w=220&h=undefined&dpr=1&auto=format",
  },
  {
    position: "defender",
    number: 31,
    firstName: "Strahinja",
    LasttName: "Pavloviç",
    playerImg:
      "https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/9497f941-f39e-4880-98a5-2e6dde3bfea2/Pavlovic-Large.png?w=220&h=undefined&dpr=1&auto=format",
  },
  {
    position: "defender",
    number: 42,
    firstName: "Filippo",
    LasttName: "Terracciano",
    playerImg:
      "https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/f695e1bb-8fc0-441f-9fcc-8e58bd87aea0/Terracciano-Large.png?w=220&h=undefined&dpr=1&auto=format",
  },
  {
    position: "defender",
    number: 28,
    firstName: "Malick",
    LasttName: "Thiaw",
    playerImg:
      "https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/997b4951-be14-4f44-ba78-4f213872f60b/Thiaw-Large.png?w=220&h=undefined&dpr=1&auto=format",
  },
  {
    position: "defender",
    number: 23,
    firstName: "Fikayo",
    LasttName: "Tomori",
    playerImg:
      "https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/cbe97042-4d71-4e72-81b7-4925315d0c32/Tomori-Large.png?w=220&h=undefined&dpr=1&auto=format",
  },
  {
    position: "defender",
    number: 32,
    firstName: "Kyle",
    LasttName: "Walker",
    playerImg:
      "https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/23d254d1-e0b2-4916-96ee-7312cf5ceaec/Walker-Large.png?w=220&h=undefined&dpr=1&auto=format",
  },
  {
    position: "midfielder",
    number: 38,
    firstName: "Warren",
    LasttName: "Bondo",
    playerImg:
      "https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/223f96b8-09ab-4bda-ac5c-8336a6f82476/Bondo-Large.png?w=220&h=undefined&dpr=1&auto=format",
  },
  {
    position: "midfielder",
    number: 29,
    firstName: "Youssouf",
    LasttName: "Fofana",
    playerImg:
      "https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/a3a5d279-e616-48aa-9e76-dd87a83b61de/Fofana-Large.png?w=220&h=undefined&dpr=1&auto=format",
  },
  {
    position: "midfielder",
    number: 8,
    firstName: "Ruben",
    LasttName: "Loftus-Cheek",
    playerImg:
      "https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/9fca4d86-70b9-4c84-b546-b3fda7a9d82c/LoftusCheek-Large.png?w=220&h=undefined&dpr=1&auto=format",
  },
  {
    position: "midfielder",
    number: 11,
    firstName: "Christian",
    LasttName: "Pulisic",
    playerImg:
      "https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/30fd1048-ce6d-4295-a02e-9db2f631382a/Pulisic-Large.png?w=220&h=undefined&dpr=1&auto=format",
  },
  {
    position: "midfielder",
    number: 14,
    firstName: "Tijjani",
    LasttName: "Reijnders",
    playerImg:
      "https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/3598fc37-4834-4dcb-813f-e9522fec0def/Reijnders-Large.png?w=220&h=undefined&dpr=1&auto=format",
  },
  {
    position: "forward",
    number: 90,
    firstName: "Tammy",
    LasttName: "Abraham",
    playerImg:
      "https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/f192aa0f-0368-466a-a999-30145b96ebba/Abraham-Large.png?w=220&h=undefined&dpr=1&auto=format",
  },
  {
    position: "forward",
    number: 21,
    firstName: "Samuel",
    LasttName: "Chukweuze",
    playerImg:
      "https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/fdde0760-356c-4b70-bc02-e04db827db5d/Chukwueze-Large.png?w=220&h=undefined&dpr=1&auto=format",
  },

  {
    position: "forward",
    number: 7,
    firstName: "Santiago",
    LasttName: "Giminez",
    playerImg:
      "https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/9e26ef55-517b-4080-8876-da2f51c78d74/Gimenez-Large.png?w=220&h=undefined&dpr=1&auto=format",
  },
  {
    position: "forward",
    number: 9,
    firstName: "Luka",
    LasttName: "Jovic",
    playerImg:
      "https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/e6b0f13d-0922-47b7-9146-2def3a1bffa9/Jovic-Large.png?w=220&h=undefined&dpr=1&auto=format",
  },
  {
    position: "forward",
    number: 10,
    firstName: "Rafael",
    LasttName: "Leao",
    playerImg:
      "https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/34e66e33-7612-4995-bb7e-e51f5e6e2ecb/Leao-Large.png?w=220&h=undefined&dpr=1&auto=format",
  },
  {
    position: "forward",
    number: 99,
    firstName: "Riccardo",
    LasttName: "Sottil",
    playerImg:
      "https://assets-eu-01.kc-usercontent.com/1293c890-579f-01b7-8480-902cca7de55e/d5420e86-03a2-41b1-b990-93885a185742/Sottil-Large.png?w=220&h=undefined&dpr=1&auto=format",
  },
];

function Squad() {
  return (
    <>
      <NavBar />
      <div className="players-cont">
        <div className="container">
          <h2>Goalkeepers</h2>
          <ul>
            {playersInfo
              .filter((player) => player.position == "goalkeeper")
              .map((player) => (
                <Player
                  key={player.number}
                  number={player.number}
                  firstName={player.firstName}
                  LasttName={player.LasttName}
                  playerImg={player.playerImg}
                />
              ))}
          </ul>
          <h2>Defenders</h2>
          <ul>
            {playersInfo
              .filter((player) => player.position == "defender")
              .map((player) => (
                <Player
                  key={player.number}
                  number={player.number}
                  firstName={player.firstName}
                  LasttName={player.LasttName}
                  playerImg={player.playerImg}
                />
              ))}
          </ul>
          <h2>Midfielder</h2>
          <ul>
            {playersInfo
              .filter((player) => player.position == "midfielder")
              .map((player) => (
                <Player
                  key={player.number}
                  number={player.number}
                  firstName={player.firstName}
                  LasttName={player.LasttName}
                  playerImg={player.playerImg}
                />
              ))}
          </ul>
          <h2>Forwards</h2>
          <ul>
            {playersInfo
              .filter((player) => player.position == "forward")
              .map((player) => (
                <Player
                  key={player.number}
                  number={player.number}
                  firstName={player.firstName}
                  LasttName={player.LasttName}
                  playerImg={player.playerImg}
                />
              ))}
          </ul>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Squad;
