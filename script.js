const roomsContainer = document.querySelector('#rooms');
const tileTemplate = document.querySelector('#tile-template');

const createTile = (light) => {
  const tile = tileTemplate.content.firstElementChild.cloneNode(true);
  const toggle = tile.querySelector('.tile-toggle');
  const state = tile.querySelector('.tile-state');
  const value = tile.querySelector('.tile-value');
  const slider = tile.querySelector('.tile-slider');

  const update = () => {
    tile.classList.toggle('is-on', light.on);
    toggle.setAttribute('aria-pressed', light.on);
    state.textContent = light.on ? 'An' : 'Aus';
    value.textContent = `${light.brightness} %`;
    slider.value = light.brightness;
  };

  tile.querySelector('.tile-name').textContent = light.name;
  slider.setAttribute('aria-label', `Helligkeit ${light.name}`);

  toggle.addEventListener('click', () => {
    light.on = !light.on;
    if (light.on && light.brightness === 0) {
      light.brightness = 100;
    }
    update();
  });

  slider.addEventListener('input', () => {
    light.brightness = Number(slider.value);
    light.on = light.brightness > 0;
    update();
  });

  update();
  return tile;
};

const createRoom = (room) => {
  const section = document.createElement('section');
  section.className = 'room';

  const heading = document.createElement('h2');
  heading.textContent = room.name;

  const grid = document.createElement('div');
  grid.className = 'tile-grid';
  grid.append(...room.lights.map(createTile));

  section.append(heading, grid);
  return section;
};

const loadRooms = async () => {
  try {
    const response = await fetch('lights.json');
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const { rooms } = await response.json();
    roomsContainer.append(...rooms.map(createRoom));
  } catch (error) {
    roomsContainer.textContent = 'lights.json konnte nicht geladen werden. Starte die Seite über einen lokalen Server.';
    console.error(error);
  }
};

loadRooms();
