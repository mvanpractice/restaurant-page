
export function homePage() {

    // Create container
    const welcomeSection = document.createElement('div');
    welcomeSection.classList.add('welcome');

    // Heading
    const heading = document.createElement('h1');
    heading.textContent = "Welcome to Flavor Haven!";

    // Short intro
    const intro = document.createElement('p');
    intro.textContent = "Experience the best dishes crafted with love and fresh ingredients. Come hungry, leave happy!";

    // Append to section
    welcomeSection.appendChild(heading);
    welcomeSection.appendChild(intro);

    // Append to #content
    return welcomeSection;
}