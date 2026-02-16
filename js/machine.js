import { result, cityList, API_KEY, input, state } from "./dom.js";

export const checkingCity = async () => {

            if (state.isSelectingCity) {
                state.isSelectingCity = false;
                return;
            }

            state.selectedCoords = null;

            const query = input.value.trim();

            if (query.length < 2) {
                cityList.innerHTML = "";
                return;
            }

            try {
                const response = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=5&appid=${API_KEY}`
                );

                if (!response.ok) {
                    throw new Error("Помилка геокодінгу");
                }

                const cities = await response.json();
                cityList.innerHTML = "";

                cities.forEach(city => {
                    const li = document.createElement('li');
                    li.textContent = `${city.name}, ${city.country}`;

                    li.addEventListener('click', () => {
                        state.isSelectingCity = true;

                        input.value = `${city.name}, ${city.country}`;

                        state.selectedCoords = {
                            lat: city.lat,
                            lon: city.lon,
                        };

                        cityList.innerHTML = "";
                    });

                    cityList.appendChild(li);
                });

            } catch (error) {
                console.error(error.message);
            }
        };

export const weatherShow = async (event) => {
            event.preventDefault();

            const city = input.value.trim();

            if (!city) {
                result.textContent = 'Ви не ввели місто';
                return;
            }

            try {
                result.textContent = "Завантаження...";

                let url;
                if (state.selectedCoords) {
                    url = `https://api.openweathermap.org/data/2.5/weather?lat=${state.selectedCoords.lat}&lon=${state.selectedCoords.lon}&appid=${API_KEY}&units=metric&lang=uk`;
                } else {
                    url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=uk`;
                };

                const response = await fetch(url);

                if (!response.ok) {
                    throw new Error("Місто не знайдено");
                }

                const data = await response.json();
                result.innerHTML = `
                <h3>${data.name}</h3>
                <p>Температура: ${data.main.temp}°C</p>
                <p>Відчувається як: ${data.main.feels_like}°C</p>
                <p>${data.weather[0].description}</p>
                `;
            } catch (error) {
                result.textContent= error.message;
            }
};
