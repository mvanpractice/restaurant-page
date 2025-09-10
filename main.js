/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/aboutPage.js":
/*!**************************!*\
  !*** ./src/aboutPage.js ***!
  \**************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   aboutPage: () => (/* binding */ aboutPage)\n/* harmony export */ });\n\r\nfunction aboutPage() {\r\n\r\n    // Create container\r\n    const aboutSection = document.createElement('div');\r\n    aboutSection.classList.add('about');\r\n\r\n    // Heading\r\n    const heading = document.createElement('h1');\r\n    heading.textContent = \"About Us\";\r\n\r\n    // Paragraphs\r\n    const para1 = document.createElement('p');\r\n    para1.textContent = \"Founded in 1995, Flavor Haven has been a family-owned restaurant bringing people together with food made from the heart.\";\r\n\r\n    const para2 = document.createElement('p');\r\n    para2.textContent = \"We believe in fresh ingredients, warm hospitality, and creating unforgettable dining experiences.\";\r\n\r\n    // Append content\r\n    aboutSection.appendChild(heading);\r\n    aboutSection.appendChild(para1);\r\n    aboutSection.appendChild(para2);\r\n\r\n    // Append to #content\r\n    return aboutSection;\r\n\r\n}\n\n//# sourceURL=webpack://restaurant-page/./src/aboutPage.js?\n}");

/***/ }),

/***/ "./src/homePage.js":
/*!*************************!*\
  !*** ./src/homePage.js ***!
  \*************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   homePage: () => (/* binding */ homePage)\n/* harmony export */ });\n\r\nfunction homePage() {\r\n\r\n    // Create container\r\n    const welcomeSection = document.createElement('div');\r\n    welcomeSection.classList.add('welcome');\r\n\r\n    // Heading\r\n    const heading = document.createElement('h1');\r\n    heading.textContent = \"Welcome to Flavor Haven!\";\r\n\r\n    // Short intro\r\n    const intro = document.createElement('p');\r\n    intro.textContent = \"Experience the best dishes crafted with love and fresh ingredients. Come hungry, leave happy!\";\r\n\r\n    // Append to section\r\n    welcomeSection.appendChild(heading);\r\n    welcomeSection.appendChild(intro);\r\n\r\n    // Append to #content\r\n    return welcomeSection;\r\n}\n\n//# sourceURL=webpack://restaurant-page/./src/homePage.js?\n}");

/***/ }),

/***/ "./src/index.js":
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _homePage__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./homePage */ \"./src/homePage.js\");\n/* harmony import */ var _aboutPage__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./aboutPage */ \"./src/aboutPage.js\");\n/* harmony import */ var _menuPage__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./menuPage */ \"./src/menuPage.js\");\n\r\n\r\n\r\n\r\n\r\nconst content = document.getElementById('content');\r\nconst navigation = document.getElementById('navigation');\r\n\r\nconst navButtons = navigation.querySelectorAll('button');\r\n\r\nnavButtons.forEach((btn) => {\r\n    btn.addEventListener('click', (e) => {\r\n        e.stopPropagation();\r\n\r\n        if (e.target.id === 'home') {\r\n            content.innerHTML = '';\r\n            content.appendChild((0,_homePage__WEBPACK_IMPORTED_MODULE_0__.homePage)());\r\n\r\n        } else if (e.target.id === 'about') {\r\n            content.innerHTML = '';\r\n            content.appendChild((0,_aboutPage__WEBPACK_IMPORTED_MODULE_1__.aboutPage)());\r\n\r\n        } else if (e.target.id === 'menu') {\r\n            content.innerHTML = '';\r\n            content.appendChild((0,_menuPage__WEBPACK_IMPORTED_MODULE_2__.menuPage)());\r\n        }\r\n    });\r\n});\n\n//# sourceURL=webpack://restaurant-page/./src/index.js?\n}");

/***/ }),

/***/ "./src/menuPage.js":
/*!*************************!*\
  !*** ./src/menuPage.js ***!
  \*************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   menuPage: () => (/* binding */ menuPage)\n/* harmony export */ });\n\r\nfunction menuPage() {\r\n\r\n    // Create container\r\n    const menuSection = document.createElement('div');\r\n    menuSection.classList.add('menu');\r\n\r\n    // Heading\r\n    const heading = document.createElement('h1');\r\n    heading.textContent = \"Our Menu\";\r\n\r\n    // Sample menu items\r\n    const menuList = document.createElement('ul');\r\n\r\n    const items = [\r\n    { name: \"Margherita Pizza\", desc: \"Classic with fresh mozzarella, basil, and tomato sauce.\" },\r\n    { name: \"Spaghetti Carbonara\", desc: \"Creamy pasta with pancetta, egg, and parmesan.\" },\r\n    { name: \"Caesar Salad\", desc: \"Crisp romaine, parmesan, croutons, and Caesar dressing.\" },\r\n    { name: \"Tiramisu\", desc: \"Traditional Italian dessert with coffee and mascarpone.\" }\r\n    ];\r\n\r\n    items.forEach(item => {\r\n    const li = document.createElement('li');\r\n    \r\n    const dishName = document.createElement('h3');\r\n    dishName.textContent = item.name;\r\n    \r\n    const dishDesc = document.createElement('p');\r\n    dishDesc.textContent = item.desc;\r\n    \r\n    li.appendChild(dishName);\r\n    li.appendChild(dishDesc);\r\n    menuList.appendChild(li);\r\n    });\r\n\r\n    // Append to section\r\n    menuSection.appendChild(heading);\r\n    menuSection.appendChild(menuList);\r\n\r\n    // Append to #content\r\n    return menuSection;\r\n\r\n}\n\n//# sourceURL=webpack://restaurant-page/./src/menuPage.js?\n}");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;