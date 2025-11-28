// poem
var words=['树洞委员，生日快乐！',
    '农历新历，双倍欢喜',
    '愿你被世界温柔以待',
    '每颗星星都为你闪耀',
    '新的一岁，平安喜乐',
    '树洞委员辛苦啦，要开心',
    '生日快乐！不止今天',
    '农历生日快乐，福气满满',
    '新历生日快乐，好运连连',
    '生日快乐，心想事成',
    '愿你永远被爱包围',
    '生日快乐，笑容常在',
    '祝你年年有今日',
    '岁岁有今朝',
    '生日快乐，幸福安康',
    '愿你前程似锦',
    '生日快乐，万事如意',
    '祝你身体健康',
    '生日快乐，工作顺利',
    '愿你天天开心',
    '生日快乐，阖家欢乐',
    '祝你财源滚滚',
    '生日快乐，学业进步',
    '愿你梦想成真',
    '生日快乐，友谊长存',
    '祝你爱情甜蜜',
    '生日快乐，事业有成',
    '愿你永远年轻',
    '生日快乐，生活美满',
    '祝你天天向上',
    '生日快乐，青春永驻',
    '愿你笑口常开',
    '生日快乐，家庭和睦',
    '祝你一帆风顺',
    '生日快乐，龙马精神',
    '愿你心想事成',
    '生日快乐，吉星高照',
    '祝你百事可乐',
    '生日快乐，好事成双',
    '愿你三阳开泰',
    '生日快乐，四季平安',
    '祝你五福临门',
    '生日快乐，六六大顺',
    '愿你七星高照',
    '生日快乐，八面来风',
    '祝你九九同心',
    '生日快乐，十全十美'
    ];

function randomNum(min,max){
    var num = (Math.random()*(max-min+1)+min).toFixed(2);
    return num;
}
function init(){
    let container = document.querySelector('.container');
    let f = document.createDocumentFragment();
    words.forEach(w=>{
    let word_box = document.createElement('div');
    let word = document.createElement('div');
        word.innerText = w;
        word.classList.add('word');
        word.style.color = '#BAABDA';
        word.style.fontFamily = '楷体';
        word.style.fontSize = '20px'
        word_box.classList.add('word-box');
        word_box.style.setProperty("--margin-top",randomNum(-40,20)+'vh');
        word_box.style.setProperty("--margin-left",randomNum(6,35)+'vw');
        word_box.style.setProperty("--animation-duration",randomNum(8,20)+'s');
        word_box.style.setProperty("--animation-delay",randomNum(-20,0)+'s');
        
        word_box.appendChild(word);
        f.appendChild(word_box);


    })
    container.appendChild(f);
}
window.addEventListener('load',init);
let textone = document.querySelector('.textone').querySelector('h1');
      let text = document.querySelector('.text').querySelector('h1');
      setTimeout(function(){
        textone.innerHTML = '双历快乐，星空为你闪耀！';
          textone.style.color = '#E8F9FD';
          textone.style.fontFamily = '楷体'
          text.innerHTML = '';
      },28000)