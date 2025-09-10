
export function aboutPage() {

    // Create container
    const aboutSection = document.createElement('div');
    aboutSection.classList.add('about');

    // Heading
    const heading = document.createElement('h1');
    heading.textContent = "About Us";

    // Paragraphs
    const para1 = document.createElement('p');
    para1.textContent = "Founded in 1995, Flavor Haven has been a family-owned restaurant bringing people together with food made from the heart.";

    const para2 = document.createElement('p');
    para2.textContent = "We believe in fresh ingredients, warm hospitality, and creating unforgettable dining experiences.";

    // Append content
    aboutSection.appendChild(heading);
    aboutSection.appendChild(para1);
    aboutSection.appendChild(para2);

    // Append to #content
    return aboutSection;

}