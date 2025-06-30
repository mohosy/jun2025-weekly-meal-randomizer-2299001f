var days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
var mealsInput = document.getElementById('meals');
var weekEl = document.getElementById('week');
var generateBtn = document.getElementById('generate');
var rerollBtn = document.getElementById('reroll');
var saveBtn = document.getElementById('save');
var statusEl = document.getElementById('status');

var key = 'weekly-meal-randomizer-v1';
var plan = [];

load();
render();

generateBtn.onclick = function () {
  var pool = getMeals();
  if (pool.length === 0) {
    statusEl.textContent = 'Add at least one meal.';
    return;
  }

  plan = [];
  for (var i = 0; i < days.length; i++) {
    plan.push({ day: days[i], meal: randomPick(pool), locked: false });
  }
  render();
  statusEl.textContent = 'Week generated.';
};

rerollBtn.onclick = function () {
  var pool = getMeals();
  if (pool.length === 0 || plan.length === 0) return;

  for (var i = 0; i < plan.length; i++) {
    if (!plan[i].locked) {
      plan[i].meal = randomPick(pool);
    }
  }
  render();
  statusEl.textContent = 'Unlocked days rerolled.';
};

saveBtn.onclick = function () {
  localStorage.setItem(key, JSON.stringify({ meals: mealsInput.value, plan: plan }));
  statusEl.textContent = 'Saved in browser.';
};

function getMeals() {
  return mealsInput.value
    .split('\n')
    .map(function (m) { return m.trim(); })
    .filter(function (m) { return m.length > 0; });
}

function randomPick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function render() {
  weekEl.innerHTML = '';

  if (plan.length === 0) {
    var li = document.createElement('li');
    li.textContent = 'No week yet. Click generate week.';
    weekEl.appendChild(li);
    return;
  }

  for (var i = 0; i < plan.length; i++) {
    (function (index) {
      var item = plan[index];
      var li = document.createElement('li');

      var text = document.createElement('div');
      text.textContent = item.day + ': ' + item.meal;

      var label = document.createElement('label');
      var lock = document.createElement('input');
      lock.type = 'checkbox';
      lock.checked = item.locked;
      lock.onchange = function () {
        plan[index].locked = lock.checked;
      };

      label.appendChild(lock);
      label.appendChild(document.createTextNode('lock'));

      li.appendChild(text);
      li.appendChild(label);
      weekEl.appendChild(li);
    })(i);
  }
}

function load() {
  try {
    var raw = localStorage.getItem(key);
    if (!raw) return;
    var data = JSON.parse(raw);
    if (data.meals) mealsInput.value = data.meals;
    if (Array.isArray(data.plan) && data.plan.length === 7) plan = data.plan;
  } catch (e) {}
}
