'use strict';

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

    clicks = 0;

    constructor(coords, distance, duration) {
        this.coords = coords;
        this.distance = distance;  // in km
        this.duration = duration; // in min
    }

    _setDescription = () => {
        const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

        this.description = `${this.type[0].toUpperCase()}${this.type.slice(1)} on ${months[this.date.getMonth()]}
            ${this.date.getDate()} `
    }

    click() {
        this.clicks++;
    }
}

// RUNNING WORKOUT
class Running extends Workout {
    type = 'running';

    constructor(coords, distance, duration, cadence) {
        super(coords, distance, duration);
        this.cadence = cadence;

        this.calcPace();

        this._setDescription();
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

        this._setDescription();
    }

    calcSpeed() {
        this.speed = this.distance / (this.duration / 60);
        return this.speed;
    }
}

// APPLICATION
class App {
    #map;
    #mapZoomLevel = 15;
    #mapEvent;

    #workouts = [];

    constructor() {
        // GET USERS POSITION
        this._getPosition();

        // GET DATA FROM LOCAL STORAGE
        this._getLocalStorage();

        // SUBMITTING THE FORM
        form.addEventListener('submit', this._newWorkout.bind(this));

        // CHANGING THE INPUT TYPE
        inputType.addEventListener('change', this._toggleElevationField);

        containerWorkouts.addEventListener('click', this._moveToPopup.bind(this));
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
        this.#map = L.map('map').setView(coords, this.#mapZoomLevel);

        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution:
                '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        }).addTo(this.#map);

        // HANDLING CLICKS ON MAP
        this.#map.on('click', this._showForm.bind(this));

        // RENDER MARKERS
        this.#workouts.forEach((work) => {
            this._renderWorkoutMarker(work);
        })
    }

    _showForm(mapE) {
        this.#mapEvent = mapE;
        form.classList.remove('hidden');
        inputDistance.focus();
    }

    _hideForm() {
        // EMPTY INPUTS
        inputDistance.value = inputDuration.value = inputCadence.value = inputElevation.value = '';

        form.style.display = 'none';
        form.classList.add('hidden');
        setTimeout(() => {
            form.style.display = 'grid';
        }, 1000);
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

        // GET MARKER
        this._renderWorkoutMarker(workout);

        // RENDER WORKOUT ON LIST
        this._renderWorkout(workout)

        // HIDE FORM + CLEAR INPUT FIELDS
        this._hideForm();

        // SET LOCAL STORAGE TO ALL WORKOUTS
        this._setLocalStorage();
    }

    // RENDER WORKOUT ON MAP AS MARKER
    _renderWorkoutMarker = (workout) => {
        L.marker(workout.coords)
            .addTo(this.#map)
            .bindPopup(L.popup({
                maxwidth: 250,
                minwidth: 100,
                autoClose: false,
                closeOnClick: false,
                className: `${workout.type}-popup`
            }))
            .setPopupContent(`${workout.type === 'running' ? '🏃‍♂️' : '🚴‍♀️'} ${workout.description}`)
            .openPopup();
    }

    _renderWorkout = (workout) => {
        let html = `
            <li class="workout workout--${workout.type}" data-id="${workout.id}">
            <h2 class="workout__title">${workout.description}</h2>
            <div class="workout__details">
                <span class="workout__icon">${workout.type === 'running' ? '🏃‍♂️' : '🚴‍♀️'}</span>
                <span class="workout__value">${workout.distance}</span>
                <span class="workout__unit">km</span>
            </div>
            <div class="workout__details">
                <span class="workout__icon">⏱</span>
                <span class="workout__value">${workout.duration}</span>
                <span class="workout__unit">min</span>
            </div>
        `

        // ONLY RUUNING WORKOUT HTML
        if (workout.type === 'running') {
            html += `
                <div class="workout__details">
                    <span class="workout__icon">⚡️</span>
                    <span class="workout__value">${workout.pace.toFixed(1)}</span>
                    <span class="workout__unit">min/km</span>
                </div>
                <div class="workout__details">
                    <span class="workout__icon">🦶🏼</span>
                    <span class="workout__value">${workout.cadence}</span>
                    <span class="workout__unit">spm</span>
                </div>
            </li>`
        }

        // ONLYCYCLING WORKOUT HTML
        if (workout.type === 'cycling') {
            html += `
                <div class="workout__details">
                    <span class="workout__icon">⚡️</span>
                    <span class="workout__value">${workout.speed.toFixed(1)}</span>
                    <span class="workout__unit">km/h</span>
                </div>
                <div class="workout__details">
                    <span class="workout__icon">⛰</span>
                    <span class="workout__value">${workout.elevationGain}</span>
                    <span class="workout__unit">m</span>
                </div>
            </li>`
        }

        form.insertAdjacentHTML('afterend', html);
    }

    // MOVE TO MARKER ON CLICK
    _moveToPopup(e) {
        const workoutEl = e.target.closest('.workout');

        if (!workoutEl) return;

        const workout = this.#workouts.find((work) => work.id === workoutEl.dataset.id);
        this.#map.setView(workout.coords, this.#mapZoomLevel, {
            animate: true,
            pan: {
                duration: 1
            }
        })

        // USING THE PUBLIC INTERFACE
        // workout.click();
    }

    // USING LOCAL STORAGE
    _setLocalStorage() {
        localStorage.setItem('workouts', JSON.stringify(this.#workouts))
    }

    _getLocalStorage() {
        const data = JSON.parse(localStorage.getItem('workouts'));

        // IF THERE IS NO DATA
        if (!data) return;

        this.#workouts = data;

        // RENDER WORKOUTS
        this.#workouts.forEach((work) => {
            this._renderWorkout(work);
        })
    }

    // RESET THE WORKOUTS
    reset() {
        localStorage.removeItem('workouts');

        location.reload();
    }
}

const app = new App();