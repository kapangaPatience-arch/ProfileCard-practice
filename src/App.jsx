import ProfileCard from "./components/ProfileCard";
import "./index.css";

function App() {
  return (
    <div
      className="container"
      style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}
    >
      <ProfileCard
        name="Brian Otieno"
        role="Frontend Developer"
        location="Nairobi"
        bio="Passionate about React development."
      />

      <ProfileCard
        name="Grace Wanjiku"
        role="UI Designer"
        location="Mombasa"
        bio="Creating beautiful user experiences."
      />

      <ProfileCard
        name="John Kamau"
        role="Backend Developer"
        location="Kisumu"
        bio="Building secure APIs."
      />

      <ProfileCard
        name="Mary Achieng"
        role="Cybersecurity Analyst"
        location="Nakuru"
        bio="Protecting organizations from cyber threats."
      />

      <ProfileCard
        name="David Mwangi"
        role="Mobile Developer"
        location="Eldoret"
        bio="Building Android and iOS apps."
      />
    </div>
  );
}

export default App;
