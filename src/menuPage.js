
export function menuPage() {

    // Create container
    const menuSection = document.createElement('div');
    menuSection.classList.add('menu');

    // Heading
    const heading = document.createElement('h1');
    heading.textContent = "Our Menu";

    // Sample menu items
    const menuList = document.createElement('ul');

    const items = [
    { name: "Margherita Pizza", desc: "Classic with fresh mozzarella, basil, and tomato sauce." },
    { name: "Spaghetti Carbonara", desc: "Creamy pasta with pancetta, egg, and parmesan." },
    { name: "Caesar Salad", desc: "Crisp romaine, parmesan, croutons, and Caesar dressing." },
    { name: "Tiramisu", desc: "Traditional Italian dessert with coffee and mascarpone." }
    ];

    items.forEach(item => {
    const li = document.createElement('li');
    
    const dishName = document.createElement('h3');
    dishName.textContent = item.name;
    
    const dishDesc = document.createElement('p');
    dishDesc.textContent = item.desc;
    
    li.appendChild(dishName);
    li.appendChild(dishDesc);
    menuList.appendChild(li);
    });

    // Append to section
    menuSection.appendChild(heading);
    menuSection.appendChild(menuList);

    // Append to #content
    return menuSection;

}