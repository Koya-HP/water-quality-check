// まだ日が来ていないコラムは、一覧に出さない（日本時間）
{
const today = new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);
for (const li of document.querySelectorAll('[data-day]')) li.hidden = li.dataset.day > today;
for (const box of document.querySelectorAll('.near')) box.hidden = !box.querySelector('li:not([hidden])');
}
