let menu = document.querySelector('#menu-btn');
let header = document.querySelector('.header');

menu.onclick = () => {
    console.log("Clic détecté !"); // Vérifie dans la console
    
    // On force le changement de classe pour l'icône
    if(menu.classList.contains('fa-bars')){
        menu.classList.replace('fa-bars', 'fa-times');
    } else {
        menu.classList.replace('fa-times', 'fa-bars');
    }

    header.classList.toggle('active');
    document.body.classList.toggle('active');
}

window.onscroll = () =>{
    if(window.innerWidth < 991){
        menu.classList.remove('fa-times');
         header.classList.remove('active');
        document.body.classList.remove('active');

    }
    document.querySelectorAll('section').forEach(sec => {

        let top = window.scrollY;
        let offset = sec.offsetTop -150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');


        if(top >= offset && top < offset + height){
            document.querySelectorAll(' .header .navbar a').forEach(links => {
                links.classList.remove('active');
                document.querySelector(' .header .navbar a[href*='+ id +']').classList.add
                ('active')
            })
        }


    })



}

