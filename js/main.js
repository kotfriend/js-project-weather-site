import { checkingCity, weatherShow } from "./machine.js";
import { input, form } from "./dom.js";

input.addEventListener('input', checkingCity);


form.addEventListener('submit', weatherShow);