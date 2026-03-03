import "./App.css";
const bandNames = [
  {
    name: "Dire Straits",
    members: "Mark Knopfler, David Knopfler, John Illsley, Pick Withers",
    formed: 1977,
  },
  {
    name: "RME",
    members: "Michael Stipe, Peter Buck, Mike Mills, Pick Withers",
    formed: 1980,
  },
  {
    name: "Collective Soul",
    members: "Ed Roland, Dean Roland, David Neal, Ross Childress, Shane Evans",
    formed: 1992,
  },
];

function Welcome() {
  return <h1>Criminally Underrated Bands</h1>;
}

function Band({
  name,
  members,
  formed,
}: {
  name: string;
  members: string;
  formed: number;
}) {
  return (
    <>
      <h2>{name}</h2>
      <h2>Original Members: {members}</h2>
      <h2>Formed: {formed}</h2>
    </>
  );
}
function BandList() {
  return (
    <>
      {bandNames.map((singleBand) => (
        <Band {...singleBand} />
      ))}
    </>
  );
}

function App() {
  return (
    <>
      <Welcome />
      <BandList />
    </>
  );
}

export default App;
