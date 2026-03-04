import './App.css'

const bandNames = [
  {
    name: 'The Beatles',
    members: ['John Lennon', 'Paul McCartney', 'George Harrison', 'Ringo Starr'],
    formed: 1960
  },
  {
    name: 'Led Zeppelin',
    members: ['Robert Plant', 'Jimmy Page', 'John Paul Jones', 'John Bonham'],
    formed: 1968
  },
  {
    name: 'Pink Floyd',
    members: ['Syd Barrett', 'David Gilmour', 'Roger Waters', 'Richard Wright', 'Nick Mason'],
    formed: 1965
  },
  {
    name: 'Queen', 
    members: ['Freddie Mercury', 'Brian May', 'Roger Taylor', 'John Deacon'],
    formed: 1970
  }
];

function Welcome() {
  return <h1>Welcome to the Band List App</h1>;
}

function Band({name, members, formed}: {name: string, members: string[], formed: number}) {

  return (
    <>
      <h2>Name: {name}</h2>
      <h3>Members: {members.join(', ')}</h3>
      <h3>Formed: {formed}</h3>
    </>
  );
}

function BandList() {
  return (
    <>
      {
        bandNames.map((singleBand) => (
          <Band {...singleBand} />
        ))
      }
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

export default App
