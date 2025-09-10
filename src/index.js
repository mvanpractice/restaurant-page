
import { homePage } from "./homePage";
import { aboutPage } from "./aboutPage";
import { menuPage } from "./menuPage";

const content = document.getElementById('content');
const navigation = document.getElementById('navigation');

const navButtons = navigation.querySelectorAll('button');

navButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();

        if (e.target.id === 'home') {
            content.innerHTML = '';
            content.appendChild(homePage());

        } else if (e.target.id === 'about') {
            content.innerHTML = '';
            content.appendChild(aboutPage());

        } else if (e.target.id === 'menu') {
            content.innerHTML = '';
            content.appendChild(menuPage());
        }
    });
});