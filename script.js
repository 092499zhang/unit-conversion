// 获取输入框和按钮
const input = document.querySelector('.num');
const btn = document.querySelector('.btn');

// 单位换算系数
const feet = 3.281;
const gallon = 0.264;
const pound = 2.204;

// 获取每个 details 区块
const lengthDetails = document.querySelectorAll('.details')[0];
const volumeDetails = document.querySelectorAll('.details')[1];
const massDetails = document.querySelectorAll('.details')[2];

// 绑定按钮点击事件
btn.addEventListener('click', function () {
  const value = parseFloat(input.value);

  // 判空或非数字
  if (isNaN(value)) {
    alert('Please enter a valid number');
    return;
  }

  // 计算结果
  const metersToFeet = (value * feet).toFixed(3);
  const feetToMeters = (value / feet).toFixed(3);
  const litersToGallons = (value * gallon).toFixed(3);
  const gallonsToLiters = (value / gallon).toFixed(3);
  const kilosToPounds = (value * pound).toFixed(3);
  const poundsToKilos = (value / pound).toFixed(3);

  // 更新 Length 部分
  updateResult(lengthDetails, `${value} meters = ${metersToFeet} feet | ${value} feet = ${feetToMeters} meters`);

  // 更新 Volume 部分
  updateResult(volumeDetails, `${value} liters = ${litersToGallons} gallons | ${value} gallons = ${gallonsToLiters} liters`);

  // 更新 Mass 部分
  updateResult(massDetails, `${value} kilos = ${kilosToPounds} pounds | ${value} pounds = ${poundsToKilos} kilos`);

  // 清空输入框
  input.value = '';
});

// 封装一个更新函数，替换旧的 <p> 内容
function updateResult(parentElement, text) {
  const oldP = parentElement.querySelector('p');
  if (oldP) {
    oldP.remove();
  }
  const newP = document.createElement('p');
  newP.textContent = text;
  parentElement.appendChild(newP);
}
