function Player({ number, firstName, LasttName, playerImg }) {
  return (
    <li className="player">
      <div className="player-img">
        <img src={playerImg} alt="" />
      </div>
      <div className="player-info">
        <h3>
          <span>{number}</span>
          <span>{firstName}</span>
          <span>{LasttName}</span>
        </h3>
      </div>
    </li>
  );
}

export default Player;
