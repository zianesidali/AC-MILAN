import milanLogo from "../assets/8564.png";

// date={game.date}
//                 time={game.time}
//                 oppLogo={game.oppLogo}
//                 home_away={

function TeamContainer({ date, time, oppLogo, home_away, compLogo }) {
  const dateObj = new Date(date);

  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const dayOfWeek = weekdays[dateObj.getDay()];
  const month = months[dateObj.getMonth()];
  const day = dateObj.getDate();

  const formattedDate = `${dayOfWeek}. ${month} ${day}`;
  console.log(formattedDate); // "Sun. April | 20"

  return (
    <>
      <div className="game">
        <div className="game-heading">
          <img src={compLogo} alt="" />
          <span>{formattedDate}</span>
        </div>
        {home_away == "home" && (
          <div className="game-info">
            <div>
              <img src={milanLogo} alt="" />
            </div>
            <div>
              <span className="time">{time}</span>
            </div>
            <div>
              <img src={oppLogo} alt="" />
            </div>
          </div>
        )}
        {home_away == "away" && (
          <div className="game-info">
            <div>
              <img src={oppLogo} alt="" />
            </div>
            <div>
              <span className="time">{time}</span>
            </div>
            <div>
              <img src={milanLogo} alt="" />
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default TeamContainer;
