'use strict';

// prettier-ignore
const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// SELECTING ELEMENTS
const form = document.querySelector('.form');
const containerWorkouts = document.querySelector('.workouts');
const inputType = document.querySelector('.form__input--type');
const inputDistance = document.querySelector('.form__input--distance');
const inputDuration = document.querySelector('.form__input--duration');
const inputCadence = document.querySelector('.form__input--cadence');
const inputElevation = document.querySelector('.form__input--elevation');

// MANAGING WORKOUT DATA
class Workout {
    // THE DATE WORKOUT CREATED
    date = new Date();
    // UNIQE ID
    id = (Date.now() + '').slice(-10);

    constructor(coords, distance, duration) {
        this.coords = coords;
        this.distance = distance;  // in km
        this.duration = duration; // in min
    }
}

// RUNNING WORKOUT
class Running extends Workout {
    type = 'running';

    constructor(coords, distance, duration, cadence) {
        super(coords, distance, duration);
        this.cadence = cadence;

        this.calcPace();
    }

    calcPace() {
        this.pace = this.duration / this.distance;
        return this.pace;
    }
}

// CYCLING WORKOUT
class Cycling extends Workout {
    type = 'cycling';

    constructor(coords, distance, duration, elevationGain) {
        super(coords, distance, duration);
        this.elevationGain = elevationGain;

        this.calcSpeed();
    }

    calcSpeed() {
        this.speed = this.distance / (this.duration / 60);
        return this.speed;
    }
}

// TESTING
// const run1 = new Running([39, -12], 5.2, 24, 178);
// const cycling = new Cycling([39, -12], 27, 95, 523);
// console.log(run1, cycling);

// APPLICATION
class App {
    #map;
    #mapEvent;

    #workouts = [];

    constructor() {
        // CALLING THE GETPOSITION
        this._getPosition();

        // SUBMITTING THE FORM
        form.addEventListener('submit', this._newWorkout.bind(this));

        // CHANGING THE INPUT TYPE
        inputType.addEventListener('change', this._toggleElevationField);
    }

    _getPosition() {
        // GETTING CURRENT POSITION USEING GEO LOCATION API
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(this._loadMap.bind(this), function () {
                alert('could not get your position');
            })
        }
    }

    _loadMap(position) {
        const { latitude, longitude } = position.coords;

        console.log(`https://www.google.com/maps/@${latitude},${longitude}`);
        const coords = [latitude, longitude];

        // DISPLAY MAP USING LEAFLET
        this.#map = L.map('map').setView(coords, 15);

        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution:
                '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        }).addTo(this.#map);

        // HANDLING CLICKS ON MAP
        this.#map.on('click', this._showForm.bind(this));
    }

    _showForm(mapE) {
        this.#mapEvent = mapE;
        form.classList.remove('hidden');
        inputDistance.focus();
    }

    _toggleElevationField() {
        inputElevation.closest('.form__row').classList.toggle('form__row--hidden');
        inputCadence.closest('.form__row').classList.toggle('form__row--hidden');
    }

    _newWorkout(e) {
        const validInputs = (...inputs) => inputs.every(inp => Number.isFinite(inp));

        const allPositive = (...inputs) => inputs.every(inp => inp > 0);

        e.preventDefault();

        // GET DATA FROM FORM
        const type = inputType.value;
        const distance = +inputDistance.value;
        const duration = +inputDuration.value;

        const { lat, lng } = this.#mapEvent.latlng;
        let workout;

        // IF WORKOUT RUNNING, CREATE RUNNING OBJECT
        if (type === 'running') {
            const cadence = +inputCadence.value;

            // CHECK IF DATA IS VALID
            if (!validInputs(distance, duration, cadence) || !allPositive(distance, duration, cadence)) {
                return alert('Inputs have to be positive numbers!');
            }

            workout = new Running([lat, lng], distance, duration, cadence);
        }

        // IF WORKOUT CYCLING, CREATE CYCLING OBJECT
        if (type === 'cycling') {
            const elevation = +inputElevation.value;

            // CHECK IF DATA IS VALID
            if (!validInputs(distance, duration, elevation) || !allPositive(distance, duration)) {
                return alert('Inputs have to be positive numbers!');
            }

            workout = new Cycling([lat, lng], distance, duration, elevation);
        }

        // ADD NEW OBJECT TO WORKOUT ARRAY
        this.#workouts.push(workout);
        console.log(workout);

        // GET MARKER
        this.renderWorkoutMarker(workout);

        // RENDER WORKOUT ON LIST

        // HIDE FORM + CLEAR INPUT FIELDS
        inputDistance.value = inputDuration.value = inputCadence.value = inputElevation.value = '';
    }

    // RENDER WORKOUT ON MAP AS MARKER
    renderWorkoutMarker = (workout) => {
        L.marker(workout.coords)
            .addTo(this.#map)
            .bindPopup(L.popup({
                maxwidth: 250,
                minwidth: 100,
                autoClose: false,
                closeOnClick: false,
                className: `${workout.type}-popup`
            }))
            .setPopupContent('workout')
            .openPopup();
    }
}

const app = new App();