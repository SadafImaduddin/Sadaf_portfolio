

const projects = [

    {
        img: 'b.JPG',
        link: 'https://quizcapital.netlify.app/'
    },
    
    {
        img: 'a.JPG',
        link: 'https://weather9api.netlify.app/'
    },
    {
        img: 'c.JPG',
        link: 'https://project2slides.netlify.app/'
    },

    {
        img: 'd.JPG',
        link: 'https://bookly1.netlify.app/'
    }
];
const next = document.querySelector('.btn_right');
const back = document.querySelector('.btn_left');

const img = document.querySelector('.pic_web2');
const link = document.querySelector('.overlay-link');

let i = 0;

next.addEventListener('click', function(){
    i++;
    if(i > projects.length - 1){
        i = 0;
    }
    link.innerText = projects[i].link;
    img.src = projects[i].img;
    link.href = projects[i].link;
});

back.addEventListener('click', function(){
    i--;
    if(i < 0){
        i = projects.length - 1;
    }
    link.innerText = projects[i].link;
    img.src = projects[i].img;
    link.href = projects[i].link;
})