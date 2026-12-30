spots.push(
  {x:.18,y:.7,icon:'💘',name:'Catch hearts'},
  {x:.82,y:.71,icon:'🎁',name:'Gifts'},
  {x:.5,y:.53,icon:'💍',name:'A question'}
);
const oldVisit = visit;
const q = s => card.querySelector(s);

function catchHearts(){
  show('<h2>Catch 10 hearts</h2><p id="score">0 / 10</p><div id="area" style="position:relative;height:260px"><button id="h" style="position:absolute;left:40%;top:40%;margin:0">❤️</button></div>', 'Back');
  let n = 0;
  q('#h').onclick = () => {
    n++;
    q('#score').textContent = n + ' / 10';
    if (n < 10) {
      q('#h').style.left = Math.random()*75 + '%';
      q('#h').style.top = Math.random()*80 + '%';
    } else {
      q('#area').innerHTML = '<p>You caught all my hearts.\nThey were always yours 💝</p>';
    }
  };
}

function coupons(){
  const gifts = ['One long, tight hug 🤗','A movie date, you pick 🍿','Your favourite food, my treat 🍕','A perfect makeout session 😁'];
  show('<h2>Pick your gifts</h2>' + gifts.map((x,i) => '<button class="gift">🎁 Gift ' + (i+1) + '</button>').join('') + '<p>Take a screenshot and claim them.</p>', 'Back');
  card.querySelectorAll('.gift').forEach((b,i) => b.onclick = () => b.textContent = gifts[i]);
}

function question(){
  show('<h2>Will you be mine in 2027 too?</h2><div id="ans" style="position:relative;height:170px"><button id="yes">Yes 💖</button><button id="no" style="position:absolute;left:60%;top:8px;margin:0">No</button></div>', 'Back');
  const run = e => {
    e.preventDefault();
    q('#no').style.left = Math.random()*75 + '%';
    q('#no').style.top = 60 + Math.random()*90 + 'px';
  };
  q('#no').onpointerdown = run;
  q('#no').onclick = run;
  q('#yes').onclick = () => q('#ans').innerHTML = '<p>I knew it! 🥹\nHappy New Year, my love.</p>';
}

visit = i => {
  if (i < 3) return oldVisit(i);
  [catchHearts, coupons, question][i-3]();
  spots[i].seen = true;
};
