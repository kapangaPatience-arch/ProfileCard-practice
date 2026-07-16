import Card from "./Card";
import Button from "./Button";
import "./ProfileCard.css";

function ProfileCard({ name, role, location, bio }) {
  return (
    <Card>
      <h2>{name}</h2>
      <p>{role}</p>
      <p>{location}</p>
      <p>{bio}</p>

      <div className="buttons">
        <Button label="Follow" />
        <Button label="Message" color="black" />
      </div>
    </Card>
  );
}

export default ProfileCard;
