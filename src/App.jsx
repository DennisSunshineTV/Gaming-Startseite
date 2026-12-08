import './App.css'

// Neue Tabs hier ergänzen
const tabs = [
  {
    name: 'ABYSSAL',
    description: 'The Lost Signal · 3D-Action-Adventure',
    details: [
      'Nordatlantik, 2041: Die Tiefseestation Nereid-9 schweigt seit neunzehn Tagen. Als Expeditionstechnikerin Dr. Sera Voss tauchst du hinab, um herauszufinden, was geschehen ist.',
      'Ein rätselhaftes Signal pulsiert aus der Tiefe, ein leuchtender Biofilm wuchert durch die Station, und die verschwundene Besatzung folgt seinem Ruf nach unten.',
      'Erkunde dunkle Gänge mit Taschenlampe und Scanner, löse Rätsel an Terminals und decke in zwölf Kapiteln die Wahrheit über das Signal und über deine eigene Mutter auf.',
    ],
    url: 'http://abyssal.dennissunshinetv.de',
  },
  {
    name: 'Aevorin',
    description: 'Jenseits von Erinnerungen',
    details: [
      'Ein 2D-Action-Adventure im Retro-Stil über verlorene und gestohlene Erinnerungen.',
      'Deine Reise führt durch rätselhafte Wälder, ein verlassenes Dorf und hoch ins Gebirge bis zu einem vergessenen Archiv.',
      'Löse Rätsel, kämpfe mit dem Schwert gegen Schattenwesen und finde mit Luma heraus, was dein Anhänger mit deiner Vergangenheit zu tun hat.',
    ],
    url: 'https://aevorin.dennissunshinetv.de',
  },
  {
    name: "Mallorca's Street Life",
    description: 'Open-World · Einzel- & Mehrspieler',
    details: [
      'Wähle deine Spielfigur: Beide erleben dieselbe Geschichte, der andere steht dir als Partner zur Seite.',
      'Mann: Ehemaliger Automechaniker mit ruhiger Hand am Steuer. Schnell im Kopf, schneller auf der Straße.',
      'Frau: Kühl, gewitzt und unberechenbar. Sie plant jeden Coup und improvisiert, wenn alles schiefgeht.',
    ],
    url: 'http://mallorcasstreetlife.dennissunshinetv.de',
  },
  {
    name: 'Sternenfahrer',
    description: 'Von der Erde zum Mond · 3D-Weltraumsimulation',
    details: [
      'Eine Weltraumsimulation in echtem 3D, ganz ohne Ladebildschirme: Starte am Raumhafen und fliege von der Erde bis zum Mond und weiter.',
      'Steuere dein Raumschiff mit Schub, Reiseantrieb und Navigationszielen, docke an der ISS an und lande auf Mond, Mars und anderen Planeten.',
      'Steig aus und erkunde die Welten zu Fuß. Spielbar mit Tastatur und Maus oder mit dem Xbox-Controller.',
    ],
    url: 'http://sternenfahrer.dennissunshinetv.de/',
  },
].sort((a, b) => a.name.localeCompare(b.name, 'de'))

function App() {
  return (
    <>
      <h1>Gaming-Startseite</h1>

      <div className="subtitles">
        <a href="http://spielewiese.dennissunshinetv.de">
          DennisSunshine's Spielewiese
        </a>
        <a href="http://dennissunshinetv.de">DennisSunshineTV's Homepage</a>
      </div>

      <nav className="tabs">
        {tabs.map((tab) => (
          <a key={tab.name} href={tab.url}>
            <span className="title">{tab.name}</span>
            <span className="description">{tab.description}</span>
            {tab.details?.map((text) => (
              <span key={text} className="details">
                {text}
              </span>
            ))}
          </a>
        ))}
      </nav>
    </>
  )
}

export default App
